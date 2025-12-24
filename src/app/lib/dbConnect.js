import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.URI;
const dbName = process.env.DB_NAME;

if (!uri || !dbName) {
  throw new Error("MongoDB URI or DB_NAME missing in env variables");
}

let cachedClient = global.mongoClient;

if (!cachedClient) {
  cachedClient = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });
  global.mongoClient = cachedClient;
}

export async function connect(collectionName) {
  if (!cachedClient.isConnected?.()) {
    await cachedClient.connect();
  }
  return cachedClient.db(dbName).collection(collectionName);
}
