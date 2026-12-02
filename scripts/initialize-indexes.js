process.env.HOMEFIX_INDEX_SETUP = "1";

const { client, connectToMongoDB, initializeIndexes } = await import("../index.js");

try {
  await connectToMongoDB();
  await initializeIndexes();
  console.log("MongoDB indexes are ready.");
} finally {
  await client.close();
}
