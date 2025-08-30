const express = require("express");
const { ObjectId } = require("mongodb");
const bodyParser = require("body-parser");
require("dotenv").config();
const { MongoClient } = require("mongodb");
var cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());
const port = 3000;

const url = "mongodb://admin:qwerty@localhost:27017/";
const client = new MongoClient(url);
// Connect to MongoDB
client.connect();
// Database Name

//get all passwords
app.delete("/all", async (req, res) => {
  const db = client.db("Passwords");
  const collection = db.collection("documents");
  const result = await collection.deleteMany({});
  res.send(result);
});
app.get("/", async (req, res) => {
  const db = client.db("Passwords");
  const collection = db.collection("documents");
  const findResult = await collection.find({}).toArray();
  res.json(findResult);
});
//save all passwords
app.post("/", async (req, res) => {
  const password = req.body;
  const db = client.db("Passwords");
  const collection = db.collection("documents");
  const result = await collection.insertOne(password);
  res.send(result);
});
//delete
app.delete("/", async (req, res) => {
  const db = client.db("Passwords");
  const collection = db.collection("documents");
  const { id } = req.body;
  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
