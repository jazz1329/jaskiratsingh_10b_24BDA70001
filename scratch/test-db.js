const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

async function testConn() {
  const uri = process.env.MONGO_URI;
  console.log("Testing connection to:", uri?.split('@')[1] || "No URI");
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log("SUCCESS: Connected to MongoDB");
    process.exit(0);
  } catch (err) {
    console.error("FAILURE: Could not connect to MongoDB");
    console.error(err.message);
    process.exit(1);
  }
}

testConn();
