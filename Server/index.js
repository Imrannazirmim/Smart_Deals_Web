require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId, Db, ListIndexesCursor } = require("mongodb");
const app = express();
const port = process.env.PORT || 3000;

//initial express
app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
      res.send("this is mongodb running");
});

//authorization middleware

const logger = (req, res, next) => {
      console.log("logging information");
      next();
};
const verifyFireBaseToken = (req, res, next) => {
      console.log("in the verify middleware", req.headers.authorization);
      if (!req.headers.authorization) {
            //do not allow to go
            return res.status(401).send({ message: "unauthorized access" });
      }
      const token = req.headers.authorization.split("")[1];
      if (!token) {
            return res.status(401).send({ message: "unauthorized access" });
      }
      // verify id token

      next();
};

const url = process.env.MONGODB_URL;
const client = new MongoClient(url, {
      serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
      },
});

//server create

const run = async () => {
      try {
            await client.connect();
            const db = client.db(process.env.DB_NAME);
            const productCollection = db.collection("products");
            const bidsCollection = db.collection("bids");
            const usersCollection = db.collection("users");

            await client.db("admin").command({ ping: 1 });
      } catch (err) {
            throw new Error(err);
      }
};

run().catch((err) => {
      throw new Error(err);
});

app.listen(port, () => {
      console.log(`starting server ${port}`);
});
