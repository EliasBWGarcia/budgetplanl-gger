import { Router } from "express"
import authMiddleware from "../middleware/authMiddleware.js"

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/dashboard", authMiddleware, (req, res) => {
    res.json({message: "get /api/dashboard virker", userId: req.userId})
})

// ----------------------------POST---------------------------------

// ----------------------------PUT----------------------------------

// ----------------------------PATCH---------------------------------

// ----------------------------DELETE---------------------------------

export default router
