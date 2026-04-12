require("dotenv").config();

const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("../models/listing");

const dbUrl = process.env.ATLASDB_URL || process.env.MONGO_URL || "mongodb://127.0.0.1:27017/wanderlust";
const mapToken = process.env.MAP_TOKEN;

async function geocodeLocation(locationText) {
  const url = `https://api.maptiler.com/geocoding/${encodeURIComponent(locationText)}.json?key=${mapToken}`;
  const response = await axios.get(url);
  console.log(`[Geocoding] ${locationText}`, response.data?.features?.[0]?.geometry?.coordinates || "NO_COORDS");
  return response.data?.features?.[0]?.geometry?.coordinates;
}

async function updateCoordinates() {
  if (!mapToken) {
    throw new Error("MAP_TOKEN is missing in environment variables.");
  }

  await mongoose.connect(dbUrl);
  console.log("Connected to DB");

  const listings = await Listing.find({});

  let updatedCount = 0;
  let skippedCount = 0;
  let failedCount = 0;

  for (const listing of listings) {
    try {
      const queryText = [listing.location, listing.country].filter(Boolean).join(", ").trim();

      if (!queryText) {
        console.log(`[SKIPPED] ${listing._id} - location missing`);
        skippedCount += 1;
        continue;
      }

      const coordinates = await geocodeLocation(queryText);

      if (!Array.isArray(coordinates) || coordinates.length < 2) {
        console.log(`[SKIPPED] ${listing._id} - no coordinates found for: ${queryText}`);
        skippedCount += 1;
        continue;
      }

      // GeoJSON order is [lng, lat]
      listing.geometry = {
        type: "Point",
        coordinates: [Number(coordinates[0]), Number(coordinates[1])],
      };

      await listing.save();
      updatedCount += 1;
      console.log(`[UPDATED] ${listing._id} -> ${listing.geometry.coordinates}`);
    } catch (error) {
      failedCount += 1;
      console.log(`[ERROR] ${listing._id} - ${error.message}`);
    }
  }

  console.log("--------------------------------");
  console.log(`Done. Updated: ${updatedCount}`);
  console.log(`Skipped: ${skippedCount}`);
  console.log(`Failed: ${failedCount}`);
  console.log("--------------------------------");

  await mongoose.connection.close();
  console.log("DB connection closed");
}

updateCoordinates().catch(async (error) => {
  console.error("Fatal error:", error.message);
  await mongoose.connection.close();
  process.exit(1);
});
