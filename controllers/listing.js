const Listing = require("../models/listing")
const ExpressError = require("../utils/ExpressError.js");
const axios = require("axios");

// Escapes regex metacharacters so user input is treated as plain text.
const escapeRegex = (value = "") => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");



// module.exports.index = async (req,res) =>
// {
//     let allListing = await Listing.find({});
//     res.render("listings/index",{allListing});
// }
module.exports.index = async (req, res, next) => {
    try {
        console.log("[GET /listings] req.query:", req.query);

        // Read query params from /listings?search=...&category=...
        const { search = "", category = "" } = req.query;

        // Build dynamic MongoDB filter.
        const filter = {};

        // Apply category filter if present.
        if (category.trim()) {
            filter.category = category.trim();
        }

        // Apply case-insensitive regex search across title, location, country.
        if (search.trim()) {
            const safeSearchText = escapeRegex(search.trim());
            filter.$or = [
                { title: { $regex: safeSearchText, $options: "i" } },
                { location: { $regex: safeSearchText, $options: "i" } },
                { country: { $regex: safeSearchText, $options: "i" } },
            ];
        }

        console.log("[GET /listings] mongo filter:", filter);

        // Both filters apply together automatically when both are present.
        const allListing = await Listing.find(filter);
        const noResults = allListing.length === 0;

        if (noResults && (search.trim() || category.trim())) {
            req.flash("error", "No listings found for your search/filter.");
        }

        return res.render("listings/index", {
            allListing,
            noResults,
            searchQuery: search,
            selectedCategory: category,
        });
    } catch (err) {
        return next(err);
    }
};
module.exports.renderNewForm = (req,res) =>
{
    res.render("listings/new.ejs", { mapToken: process.env.MAP_TOKEN || "" });
}

module.exports.showListing=async (req,res) =>
{
    let {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({path : "reviews" , populate :
        {
            path : "author",
            
        }
    })
    .populate("owner");

    if(!listing){
        req.flash("error","Listing you requested does not exist");
        return res.redirect("/listings");
    }

    console.log("MAP_TOKEN:", process.env.MAP_TOKEN);

    res.render("listings/show", {
        listing,
        mapToken: process.env.MAP_TOKEN,
    });
}

module.exports.createListing = async (req, res) => {
    try {
        const listingData = req.body.listing;
        const locationText = `${listingData.location || ""}, ${listingData.country || ""}`.trim();

        if (!locationText || locationText === ",") {
            req.flash("error", "Invalid location");
            return res.redirect("/listings/new");
        }

        const mapToken = process.env.MAP_TOKEN;
        if (!mapToken) {
            req.flash("error", "Map service is not configured.");
            return res.redirect("/listings/new");
        }

        const geoUrl = `https://api.maptiler.com/geocoding/${encodeURIComponent(locationText)}.json?key=${mapToken}`;
        const response = await axios.get(geoUrl);
        console.log("[Geocoding API]", response.data);

        const coordinates = response.data?.features?.[0]?.geometry?.coordinates;
        if (!Array.isArray(coordinates) || coordinates.length < 2) {
            req.flash("error", "Invalid location");
            return res.redirect("/listings/new");
        }

        if (req.file) {
            let url = req.file.path;
            let filename = req.file.filename;
            listingData.image = {
                filename,
                url
            };
        }

        const newListing = new Listing(listingData);
        // GeoJSON coordinate order must be [lng, lat].
        newListing.geometry = {
            type: "Point",
            coordinates: [Number(coordinates[0]), Number(coordinates[1])],
        };
        newListing.owner = req.user._id;

        await newListing.save();
        req.flash("success", "new listing is created successfully");
        return res.redirect("/listings");
    } catch (err) {
        console.error("[createListing geocoding error]", err.message);
        req.flash("error", "Unable to fetch coordinates for the entered location.");
        return res.redirect("/listings/new");
    }
}

module.exports.renderEditForm = async (req,res) =>
{
    let {id} = req.params;
    let listing = await Listing.findById(id);

    if(!listing){
        throw new ExpressError(404,"Listing Not Found");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_100");    
    res.render("listings/edit.ejs",{listing , originalImageUrl});
}

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});
    if(typeof req.file !== "undefined")
    {
    let url = req.file.path;
    let filename =req.file. filename;
    listing.image = {
        filename,
        url
    };
    await listing.save();
    }
    req.flash("success" ,"listing is updated successfully");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req,res) =>
{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success" ,"listing is deleted successfully");
    res.redirect("/listings");
}