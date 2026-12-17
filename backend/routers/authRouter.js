import { Router } from "express";
import db from "../config/database/collections.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

// ----------------------------POST---------------------------------

router.post("/api/auth/register", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Du skal indtaste både email og password",
        });
    }

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({
            message: "Email og password skal være tekst",
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: "Dit kodeord skal være mindst 8 tegn",
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
        const findUser = await db.users.findOne({ email: normalizedEmail });

        if (findUser) {
            return res.status(409).json({
                message: "Email eksisterer allerede",
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = {
            email: normalizedEmail,
            passwordHash: hashedPassword,
            createdAt: new Date(),
        };

        const addUserToDB = await db.users.insertOne(user);

        res.status(200).json({
            message: "Brugeren blev oprettet",
            userId: addUserToDB.insertedId,
        });
    } catch (error) {
        console.error("Der var en fejl ved registering:", error);

        return res.status(500).json({
            message: "Der skete en serverfejl",
        });
    }
});

router.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;

    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: "Du skal indtaste både email og password",
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
        const findUser = await db.users.findOne({ email: normalizedEmail });

        if (findUser === null) {
            return res.status(401).json({
                message: "Forkert email eller password",
            });
        }

        const isPasswordAMatch = await bcrypt.compare(
            password,
            findUser.passwordHash,
        );

        if (!isPasswordAMatch) {
            return res.status(401).json({
                message: "Forkert email eller password",
            });
        }

        const token = jwt.sign(
            { userId: findUser._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: "2h" },
        );

        return res.status(200).json({
            message: `Logget ind som ${email}`,
            token: token,
        });
    } catch (error) {
        console.error("Fejl ved login:", error);

        return res.status(500).json({
            message: "Der opstod en serverfejl",
        });
    }
});

// ----------------------------DELETE---------------------------------

router.delete("/api/users/delete", authMiddleware, async (req, res) => {
    try {
        const result = await db.users.deleteOne({
            _id: new ObjectId(req.userId),
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Brugeren blev ikke fundet",
            });
        }

        return res.status(200).json({
            message: "Din bruger er nu slettet",
        });
    } catch (error) {
        return res.status(500).json({
            message: "Din bruger kunne ikke slettes",
        });
    }
});

export default router;
