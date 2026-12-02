import { Router } from "express"

const router = Router()

// ----------------------------GET-----------------------------------

router.get("/api/auth/test", (req, res) => {
    res.json({ message: "get /api/auth/test virker"})
})

// ----------------------------POST----------------------------------

router.post("/api/auth/register", (req, res) => {
    const { email, password } = req.body

    res.json({
        message: "post /api/auth/register virker",
        email: email
    })
})

// ----------------------------PUT-----------------------------------

// ----------------------------PATCH---------------------------------

// ----------------------------DELETE--------------------------------

export default router
