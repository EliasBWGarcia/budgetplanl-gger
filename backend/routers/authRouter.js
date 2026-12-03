import { Router } from "express"
import db from "../config/firebase.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import sendWelcomeEmail from "../util/email.js"

const router = Router()

// ----------------------------GET-----------------------------------


// ----------------------------POST----------------------------------

router.post("/api/auth/register", async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            message: "Du skal indtaste både email og password"
        })
    }

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({
            message: "Email og password skal være tekst"
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: "Dit kodeord skal være mindst 8 tegn"
        })
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
        const snapshot = await db.collection("users")
        .where("email", "==", normalizedEmail)
        .limit(1)
        .get()

        if (snapshot.size > 0) {
            return res.status(409).json({
                message: "Emailen eksisterer allerede"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = {
        email: normalizedEmail,
        passwordHash: hashedPassword,
        createdAt: new Date()
        };      

        const documentRef = await db.collection("users").add(user);

        try {
            await sendWelcomeEmail(normalizedEmail);
        } catch (error) {
            console.error("Velkomstmail kunne ikke sendes:", error);
        }

        res.status(200).json({
            message: "Brugeren blev oprettet",
            userId: documentRef.id
        });
        

    } catch (error) {
        console.error("Der var en fejl ved registering:", error)

        return res.status(500).json({
            message: "Der opstod en serverfejl"
        })
    }
})

router.post("/api/auth/login", async (req, res) => {
    const {email, password} = req.body

    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
        return res.status(400).json({
            message: "Du skal indtaste både email og password"
        })
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
    const snapshot = await db.collection("users")
        .where("email", "==", normalizedEmail)
        .limit(1)
        .get()

    if (snapshot.size === 0) {
        return res.status(401).json({
            message: "Forkert email eller password"
        })
    }

    const userDoc = snapshot.docs[0];
    const user = userDoc.data();

    const isPasswordAMatch = await bcrypt.compare(password, user.passwordHash)

    if (!isPasswordAMatch) {
        return res.status(401).json({
            message: "Forkert email eller password"
        })
    }

    const token = jwt.sign(
        { userId: userDoc.id },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
    );

    return res.status(200).json({
        message: "Login virkede",
        token: token
    });


    } catch (error) {
        console.error("Fejl ved login:", error);

        return res.status(500).json({
            message: "Der opstod en serverfejl"
        });
    }
})
// ----------------------------PUT-----------------------------------

// ----------------------------PATCH---------------------------------

// ----------------------------DELETE--------------------------------

export default router
