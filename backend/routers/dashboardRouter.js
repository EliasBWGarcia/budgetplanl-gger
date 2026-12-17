import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

// ----------------------------GET---------------------------------

router.get("/api/dashboard", authMiddleware, (req, res) => {
    res.json({
        message: "Token er gyldigt",
        userId: req.userId,
    });
});

export default router;
