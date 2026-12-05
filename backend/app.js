import express from "express";
import authRouter from "./routers/authRouter.js"
import dashboardRouter from "./routers/dashboardRouter.js"
import budgetRouter from "./routers/budgetRouter.js"
import expenseRouter from "./routers/expenseRouter.js"
import transactionRouter from "./routers/transactionRouter.js"
import savingsRouter from "./routers/savingsRouter.js"
import notificationRouter from "./routers/notificationRouter.js"
import cors from "cors";
import "dotenv/config"


const app = express();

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

app.use(notificationRouter)

const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Serveren kører på`, PORT);
});
