import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/qurbanihat";
const dbName = process.env.MONGODB_DB || "qurbanihat";

let client;

if (process.env.NODE_ENV === "development") {
  if (!globalThis._qurbanihatMongoClient) {
    globalThis._qurbanihatMongoClient = new MongoClient(uri);
  }

  client = globalThis._qurbanihatMongoClient;
} else {
  client = new MongoClient(uri);
}

export const mongoClient = client;
export const mongoDb = client.db(dbName);
