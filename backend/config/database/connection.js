import { MongoClient } from "mongodb";

const url = "mongodb://localhost:27017";

const client = new MongoClient(url);

await client.connect();

const db = client.db("budgetapp");

export default db;
