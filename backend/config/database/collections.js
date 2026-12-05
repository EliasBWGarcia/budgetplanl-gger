import db from "./connection.js"

export default {
   users: db.collection("users")
}