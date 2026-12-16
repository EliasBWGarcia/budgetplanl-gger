import { Router } from "express"
import authMiddleware from "../middleware/authMiddleware.js";
import db from "../config/database/collections.js";
import { ObjectId } from "mongodb";

const router = Router()

// ----------------------------GET---------------------------------

function getPaydayForMonth(year, month, profile) {
    const lastDayOfMonth = new Date(year, month + 1, 0)
    const amountOfDaysInMonth = lastDayOfMonth.getDate()

    if (profile.paydayType === "fixedDate") {
        const payday = Math.min(profile.payday, amountOfDaysInMonth)
        return new Date(year, month, payday)
    }

    const dayOfWeek = lastDayOfMonth.getDay()

    if (dayOfWeek === 6) {
        lastDayOfMonth.setDate(amountOfDaysInMonth - 1)
    } else if (dayOfWeek === 0) {
        lastDayOfMonth.setDate(amountOfDaysInMonth - 2)
    }

    return lastDayOfMonth
}

router.get("/api/budgets/current", authMiddleware, async (req, res) => {
    try {
        const user = await db.users.findOne(
            { _id: new ObjectId(req.userId) },
            { projection: { profile: 1, "budget.balance": 1, _id: 0 } }
        )

        if (user === null) {
            return res.status(404).json({
                message: "Brugeren blev ikke fundet"
            })
        }

        let balance = null
        if (user.budget && user.budget.balance != null) {
            balance = user.budget.balance
        }
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        if (!user.profile) {
            return res.json({
                today: today.toLocaleDateString("da-DK"),
                nextPayday: null,
                daysUntilPayday: null,
                balance,
                dailyBudget: null,
                message: "Udfyld din profil"
            })
        }

        const currentYear = today.getFullYear()
        const currentMonth = today.getMonth()

        let nextPayday = getPaydayForMonth(currentYear, currentMonth, user.profile)

        if (nextPayday <= today) {
            const nextMonth = currentMonth + 1
            nextPayday = getPaydayForMonth(currentYear, nextMonth, user.profile)
        }

        const millisecondsPerDay = 24 * 60 * 60 * 1000
        const millisecondsUntilPayday = nextPayday.getTime() - today.getTime()
        const daysUntilPayday = millisecondsUntilPayday / millisecondsPerDay

        let dailyBudget = null

        if (balance != null) {
            dailyBudget = Math.floor(balance / daysUntilPayday)
        }

        return res.json({
            today: today.toLocaleDateString("da-DK"),
            nextPayday: nextPayday.toLocaleDateString("da-DK"),
            daysUntilPayday,
            balance,
            dailyBudget
        })
    } catch (error) {
        return res.status(500).json({
            message: "Budgettet kunne ikke hentes"
        })
    }
})

router.get("/api/budgets/settings", authMiddleware, async (req, res) => {

    try {
        const user = await db.users.findOne(
            {_id: new ObjectId(req.userId)},
            {projection: {profile: 1, budget: 1, _id: 0}}
        )

        if (user === null) {
            return res.status(404).json({
                message: "Brugeren blev ikke fundet"
            })
        }

        return res.status(200).json({
            profile: user.profile || null,
            budget: user.budget || null
        })
            
        } catch (error) {
            res.status(500).json({
                message: "Der skete en databasefejl"
            })
        }    
    })


// ----------------------------POST----------------------------------

// ----------------------------PUT---------------------------------

router.put("/api/budgets/settings", authMiddleware, async (req, res) => { 
    const {
        monthlyIncome,
        monthlyRent,
        monthlyInsurance,
        monthlyInternet,
        monthlySubscriptions,
        paydayType,
        payday,
        balance
    } = req.body || {}

    if (typeof monthlyIncome !== "number" || monthlyIncome <=0) {
        return res.status(400).json({
            message: "Indkomst skal være et tal og være større end 0"
        })
    }

    const isExpenseInvalid =
        typeof monthlyRent !== "number" ||
        typeof monthlyInsurance !== "number" ||
        typeof monthlyInternet !== "number" ||
        typeof monthlySubscriptions !== "number"

    if (isExpenseInvalid) {
        return res.status(400).json({
            message: "Alle faste udgifter skal være tal. Skriv 0, hvis du ikke har udgiften."
        })
    }

    const isExpenseNegative =
        monthlyRent < 0 ||
        monthlyInsurance < 0 ||
        monthlyInternet < 0 ||
        monthlySubscriptions < 0

    if (isExpenseNegative) {
        return res.status(400).json({
            message: "Faste udgifter må ikke være negative"
        })
    }

    const isPaydayInvalid = 
        typeof payday !== "number" ||
        payday < 1 ||
        payday > 31

    const isPaydayTypeInvalid =
        paydayType !== "fixedDate" &&
        paydayType !== "lastWeekDay"

    if (paydayType === "fixedDate" && isPaydayInvalid) {
        return res.status(400).json({
            message: "Vælg en dag mellem 1 og 31. Det skal være et tal"
        })
    }

    if (isPaydayTypeInvalid) {
        return res.status(400).json({
            message: "vælg enten fixedDate eller lastWeekDay"
        })
    }

    const hasBalance = balance != null

    if (hasBalance && typeof balance !== "number") {
        return res.status(400).json({
            message: "Saldo skal være et tal"
        })
    }

    if (hasBalance && balance < 0) {
        return res.status(400).json({
            message: "Saldoen må ikke være negativ"
        })
    }

    const profile = {
        monthlyIncome,
        monthlyRent,
        monthlyInsurance,
        monthlyInternet,
        monthlySubscriptions,
        paydayType,
        payday
    }

    if (paydayType === "lastWeekDay") {
        profile.payday = null
    }

    const fieldsToUpdate = {profile}

    try {
        if (hasBalance) {
            fieldsToUpdate["budget.balance"] = balance
        } 

        const result = await db.users.updateOne(
            { _id: new ObjectId(req.userId) },
            { $set: fieldsToUpdate }
        )

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "brugeren blev ikke fundet"
            })
        }

        res.json({ message: "Profilen blev gemt" });

    } catch (error) {
        return res.status(500).json({
            message: "Der skete en database fejl"
        })
    }
})


// ----------------------------PATCH---------------------------------

// ----------------------------DELETE--------------------------------


export default router
