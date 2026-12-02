import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/transactions", authMiddleware, (req, res) => {
    res.json({message: "get /api/transactions virker"})
})

// ----------------------------POST---------------------------------

router.post("/api/simulator/purchases", authMiddleware, (req, res) => {
    res.json({ message: "post /api/simulator/purchases virker" });
});

// ----------------------------PUT---------------------------------

// ----------------------------PATCH---------------------------------

// ----------------------------DELETE--------------------------------


export default router