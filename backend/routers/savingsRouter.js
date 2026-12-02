import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/savings/goals", authMiddleware, (req, res) => {
    res.json({ message: "get /api/savings/goals virker"})
})

router.get("/api/savings/transfers", authMiddleware, (req, res) => {
    res.json({message: "get /api/savings/transfers virker"})
})

// ----------------------------POST---------------------------------

router.post("/api/savings/goals", authMiddleware, (req, res) => {
    res.json({ message: "post /api/savings/goals virker" });
});

router.post("/api/savings/transfers", authMiddleware, (req, res) => {
    res.json({ message: "post /api/savings/transfers virker" });
});

// ----------------------------PUT---------------------------------

// ----------------------------PATCH---------------------------------

router.patch("/api/savings/goals/:id", authMiddleware, (req, res) => {
    res.json({ message: "patch /api/savings/goals/:id virker" });
});

// ----------------------------DELETE--------------------------------


export default router