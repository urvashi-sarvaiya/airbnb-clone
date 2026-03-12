const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const wrapasync = require("./utils/wrapasync.js")
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema} = require("./schema.js");
app.set("view engine" , "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.urlencoded({extended : true}));
const methodOverride = require("method-override"); 
app.use(methodOverride("_method"));
const ejsMate = require("ejs-mate");
app.engine('ejs', ejsMate);

app.use(express.static(path.join(__dirname , "/public")));

async function main() 
{
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust") 
}


main()
.then(()=> {
    console.log("DB IS CONNECTED !")
})
.catch((err) => 
{
    console.log(err);
});

const validatelisting = (req, res, next) => {
    let result = listingSchema.validate(req.body);

    if (result.error) {
        throw new ExpressError(400, result.error.details[0].message);
    } else {
        next();
    }
};

app.listen(8080,() =>
{
    console.log("listening at port 8080");
})

app.get("/" ,(req,res) =>
{
    res.send("hello i am root !")
})

// app.get("/testListing" ,async (req,res) =>
// {
//     let sampleListing = new Listing({
//         title : "my new villa",
//         description : "by the beach",
//         price : 1200,
//         location : "calangute , goa",
//         country : "india",
//     })
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("working");
// })


//INDEX ROUTE

app.get("/listing" ,wrapasync(async (req,res) =>
{
    let allListing = await Listing.find({});
    res.render("listings/index",{allListing});
}) )



//NEW ROUTE

app.get("/listing/new" ,(req,res) =>
{
    res.render("listings/new.ejs");
})

//SHOW ROUTE

app.get("/listing/:id" ,wrapasync(async (req,res) =>
{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        throw new ExpressError(404,"Listing Not Found");
    }
    res.render("listings/show.ejs",{listing});
}) )

//CREATE ROUTE
app.post("/listing", validatelisting, wrapasync(async (req, res) => {

    let listingData = req.body.listing;

    listingData.image = {
        filename: "listingimage",
        url: listingData.image
    };

    const newListing = new Listing(listingData);

    await newListing.save();

    res.redirect("/listing");
}));




//EDIT ROUTE
app.get("/listing/:id/edit" , wrapasync(async (req,res) =>
{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
    if(!listing){
    throw new ExpressError(404,"Listing Not Found");
}
}))

//UPDATE ROUTE  
app.put("/listing/:id",validatelisting,wrapasync(async (req, res) => {
    let { id } = req.params;

    let updatedData = req.body.listing;

    // create correct image object
    updatedData.image = {
        filename: "listingimage",
        url: req.body.listing.image
    };

    await Listing.findByIdAndUpdate(id, updatedData);

    res.redirect(`/listing/${id}`);
}) );

//DELETE ROUTE
app.delete("/listing/:id" ,wrapasync(async (req,res) =>
{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listing");
}) )

app.all(/.*/, (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;

    res.status(statusCode).render("error.ejs", { message });
});