const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => console.log("connected to DB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

// 🔥 RANDOM COORDINATES FUNCTION (better than same location)
function getRandomCoordinates() {
  const coords = [
    [77.2090, 28.6139], // Delhi
    [72.8777, 19.0760], // Mumbai
    [78.4867, 17.3850], // Hyderabad
    [88.3639, 22.5726], // Kolkata
    [-74.0060, 40.7128], // NYC
    [-118.2437, 34.0522], // LA
    [2.3522, 48.8566], // Paris
    [139.6917, 35.6895], // Tokyo
  ];

  return coords[Math.floor(Math.random() * coords.length)];
}

const initDB = async () => {
  await Listing.deleteMany({});

  initData.data = initData.data.map((obj) => ({
    ...obj,

    // ✅ OWNER FIX
    owner: new mongoose.Types.ObjectId("69b7e1b91617ebb350946bdb"),

    // ✅ GEOMETRY FIX (IMPORTANT)
    geometry: {
      type: "Point",
      coordinates: getRandomCoordinates()
    }
  }));

  await Listing.insertMany(initData.data);

  console.log("data initialized with map support 🔥");
};

initDB();