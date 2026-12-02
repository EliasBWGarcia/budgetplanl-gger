import { Router} from "express"
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/notifications", authMiddleware, (req, res) => {
    res.json({message: "get /api/notifications virker"})
})

// ----------------------------POST---------------------------------

// ----------------------------PUT---------------------------------

// ----------------------------PATCH---------------------------------

router.patch("/api/notifications/:id/read", authMiddleware, (req, res) => {
    res.json({ message: "patch /api/notifications/:id/read virker" });
});

// ----------------------------DELETE--------------------------------


export default router