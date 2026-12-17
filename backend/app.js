import express from "express";
import http from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import authRouter from "./routers/authRouter.js"
import dashboardRouter from "./routers/dashboardRouter.js"
import budgetRouter from "./routers/budgetRouter.js"
import expenseRouter from "./routers/expenseRouter.js"
import transactionRouter from "./routers/transactionRouter.js"
import savingsRouter from "./routers/savingsRouter.js"
import cors from "cors";
import "dotenv/config"


const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173"
    }
});

app.locals.io = io

app.use(cors({
    origin: "http://localhost:5173"
}))

app.use(express.json())

app.use(authRouter)

app.use(dashboardRouter)

app.use(budgetRouter)

app.use(expenseRouter)

app.use(transactionRouter)

app.use(savingsRouter)

io.use((socket, next) => {
    const token = socket.handshake.auth.token

    if (!token) {
        return next(new Error("Du skal være logget ind"))
    }

    try {
        const verifiedPayload = jwt.verify(token, process.env.JWT_SECRET)

        if (typeof verifiedPayload.userId !== "string" || !verifiedPayload.userId) {
            return next(new Error("Ugyldigt token"))
        }

        socket.data.userId = verifiedPayload.userId
    } catch (error) {
        return next(new Error("Ugyldigt token"))
    }

    next()
})

io.on("connection", (socket) => {
    const userId = socket.data.userId
    socket.join(userId)

    console.log("En socket forbindelse blev oprettet med id'et:", socket.id);

    socket.on("disconnect", () => {
        console.log("Socket forbindelsen blev afbrudt med id'et:", socket.id);
    });
});

const PORT = 8080;
server.listen(PORT, () => {
    console.log(`Serveren kører på`, PORT);
});
