import { Router } from "express";

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/savings/goals", (req, res) => {
    res.json({ message: "get /api/savings/goals virker"})
})

router.get("/api/savings/transfers", (req, res) => {
    res.json({message: "get /api/savings/transfers virker"})
})

// ----------------------------POST---------------------------------

router.post("/api/savings/goals", (req, res) => {
    res.json({ message: "post /api/savings/goals virker" });
});

router.post("/api/savings/transfers", (req, res) => {
    res.json({ message: "post /api/savings/transfers virker" });
});

// ----------------------------PUT---------------------------------

// ----------------------------PATCH---------------------------------

router.patch("/api/savings/goals/:id", (req, res) => {
    res.json({ message: "patch /api/savings/goals/:id virker" });
});

// ----------------------------DELETE--------------------------------


export default router