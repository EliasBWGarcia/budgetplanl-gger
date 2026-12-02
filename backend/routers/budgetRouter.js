import { Router } from "express"
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/budgets/current",authMiddleware, (req, res) => {
    res.json({message: "get /api/budgets/current virker"})
})

// ----------------------------POST----------------------------------

// ----------------------------PUT---------------------------------

router.put("/api/budgets/settings", authMiddleware, (req, res) => {
    res.json({ message: "put /api/budgets/settings virker" });
});

// ----------------------------PATCH---------------------------------

// ----------------------------DELETE--------------------------------


export default router
