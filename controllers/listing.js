const Listing = require("../models/listing")
const ExpressError = require("../utils/ExpressError.js");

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
    res.render("listings/new.ejs");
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

    res.render("listings/show.ejs",{listing});
}

module.exports.createListing = async (req, res) => {
    let listingData = req.body.listing;

    if (req.file) {
        let url = req.file.path;
        let filename = req.file.filename;
        listingData.image = {
            filename,
            url
        };
    }
    const newListing = new Listing(listingData);
    newListing.owner=req.user._id;
    await newListing.save();
    req.flash("success" ,"new listing is created successfully");
    res.redirect("/listings");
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