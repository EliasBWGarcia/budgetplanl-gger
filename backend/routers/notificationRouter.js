import { json, Router} from "express"

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/notifications", (req, res) => {
    res.json({message: "get /api/notifications virker"})
})

// ----------------------------POST---------------------------------

// ----------------------------PUT---------------------------------

// ----------------------------PATCH---------------------------------

router.patch("/api/notifications/:id/read", (req, res) => {
    res.json({ message: "patch /api/notifications/:id/read virker" });
});

// ----------------------------DELETE--------------------------------


export default router