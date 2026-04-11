const Listing = require("../models/listing")
const ExpressError = require("../utils/ExpressError.js");



// module.exports.index = async (req,res) =>
// {
//     let allListing = await Listing.find({});
//     res.render("listings/index",{allListing});
// }
module.exports.index = async (req, res) => {
    let filter = {};

    if (req.query.category) {
        filter.category = req.query.category;
    }

    const allListing = await Listing.find(filter);

    res.render("listings/index.ejs", { 
        allListing,
        selectedCategory: req.query.category || ""
    });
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