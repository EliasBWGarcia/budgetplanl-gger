import { Router } from "express";

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/expenses", (req, res) => {
    res.json({message: "get /api/expenses virker"})
})

// ----------------------------POST---------------------------------

router.post("/api/expenses", (req, res) => {
    res.json({ message: "post /api/expenses virker" });
});

// ----------------------------PUT----------------------------------

router.put("/api/expenses/:id", (req, res) => {
    res.json({ message: "put /api/expenses/:id virker" });
});

// ----------------------------PATCH---------------------------------

// ----------------------------DELETE---------------------------------

router.delete("/api/expenses/:id", (req, res) => {
    res.json({ message: "delete /api/expenses/:id virker" });
});

export default router