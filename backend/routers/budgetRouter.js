import { Router } from "express"

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/budgets/current", (req, res) => {
    res.json({message: "get /api/budgets/current virker"})
})

// ----------------------------POST----------------------------------

// ----------------------------PUT---------------------------------

router.put("/api/budgets/settings", (req, res) => {
    res.json({ message: "put /api/budgets/settings virker" });
});

// ----------------------------PATCH---------------------------------

// ----------------------------DELETE--------------------------------


export default router
