import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import db from "../config/database/collections.js"
import { ObjectId } from "mongodb";

const router = Router()

// ----------------------------GET---------------------------------

router.get("/api/transactions", authMiddleware, (req, res) => {
    res.json({message: "get /api/transactions virker"})
})

router.get("/api/simulator/products", authMiddleware, async (req, res) => {
    try {
        const products = await db.products.find().toArray()

        res.status(200).json({products})

    } catch (error) {
        res.status(500).json({
            message: "Database fejl"
        })
    }
})

// ----------------------------POST---------------------------------

router.post("/api/simulator/purchases", authMiddleware, async (req, res) => {
    const { productId } = req.body || {}

    if (typeof productId !== "string" || !ObjectId.isValid(productId)) {
        return res.status(400).json({
            message: "Ugyldigt produkt id"
        })
    }

    try {
        const product = await db.products.findOne(
            { _id: new ObjectId(productId) }
        )

        if (product === null) {
            return res.status(404).json({
                message: "Produktet kunne ikke findes"
            })
        }

        const transaction = {
            productName: product.name,
            amount: product.price,
            createdAt: new Date()
        }

        const purchaseFilter = {
            _id: new ObjectId(req.userId),
            "budget.balance": { $gte: product.price }
        }

        const purchaseUpdate = {
            $inc: { "budget.balance": -product.price },
            $push: { transactions: transaction }
        }

        const result = await db.users.updateOne(purchaseFilter, purchaseUpdate)

        if (result.matchedCount === 0) {
            return res.status(400).json({
                message: "Købet blev afvist. Du er fattig :("
            })
        }

        const io = req.app.locals.io
        io.to(req.userId).emit("budget-updated")

        res.json({
            message: "Købet blev gennemført"
        })
    } catch (error) {
        res.status(500).json({
            message: "Købet kunne ikke gennemføres"
        })
    }
});

// ----------------------------PUT---------------------------------

// ----------------------------PATCH---------------------------------

// ----------------------------DELETE--------------------------------


export default router
