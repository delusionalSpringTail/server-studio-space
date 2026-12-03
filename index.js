import express from "express";
import "dotenv/config";
import { MongoClient, ObjectId } from "mongodb";
import cors from "cors";
import { createRemoteJWKSet, jwtVerify } from "jose";

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGODB_URI);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

const mongoClient = await connectToMongoDB();
const db = mongoClient.db("studio-space");
const studioCollection = db.collection("studios");
const bookingsCollection = db.collection("bookings");

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).send({ msg: "Unauthorizad!" });
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).send({ msg: "Unauthorizad!" });
  }

  const JWKS = createRemoteJWKSet(
    new URL(`${process.env.CLIENT_URL}/api/auth/jwks`),
  );

  try {
    const { payload } = await jwtVerify(token, JWKS);
    next();
  } catch (error) {
    return res.status(500).send({ msg: "Server Error!" });
  }
};

// http://localhost:8000/add-studio

// getting the data from frontend
app.post("/add-studio", verifyToken, async (req, res) => {
  const data = req.body;
  const result = await studioCollection.insertOne(data);
  res.send(result);
});

// store all the data from mongodb
app.get("/studios", async (req, res) => {
  const result = await studioCollection.find().toArray();
  res.send(result);
});

// getting booking data from frontend
app.post("/booking", verifyToken, async (req, res) => {
  const data = req.body;
  const result = await bookingsCollection.insertOne(data);
  res.send(result);
});

// mongodb to server
app.get("/booking", async (req, res) => {
  const result = await bookingsCollection.find().toArray();
  res.send(result);
});

// filter booking data by email
app.get("/booking/:email", async (req, res) => {
  const { email } = req.params;
  const query = { guestEmail: email };
  const result = await bookingsCollection.find(query).toArray();
  res.send(result);
});

// find single data based on id
app.get("/studio/id/:id", async (req, res) => {
  const { id } = req.params;
  const result = await studioCollection.findOne({ _id: new ObjectId(id) });
  res.send(result);
});

// find data based on email
app.get("/studio/email/:email", async (req, res) => {
  const { email } = req.params;
  const query = { hostEmail: email };
  const result = await studioCollection.find(query).toArray();
  res.send(result);
});

// update a single data in database
app.patch("/studio/:id", async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  const result = await studioCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: updatedData },
  );
  res.send(result);
});

// delete single data from database
app.delete("/studio/:id", verifyToken, async (req, res) => {
  const { id } = req.params;
  const result = await studioCollection.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});

app.delete("/booking/:id", async (req, res) => {
  const { id } = req.params;
  const result = await bookingsCollection.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});

app.get("/", (req, res) => {
  res.send("Hello backend!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

export default app;
