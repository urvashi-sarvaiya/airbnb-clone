const mongoose = require("mongoose");
const Review = require("./review.js");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title : 
    {
        type : String,
        required : true,
    },
    description : String,
    image: 
    {
        filename: String,
        url: String,
    },
    price : Number,
    location : String,
    country : String,
    reviews : [
        {
            type: Schema.Types.ObjectId,
            ref:"Review"
        }
    ],
    owner : {
        type: Schema.Types.ObjectId,
        ref:"User",
    },
    geometry: {
    type: {
        type: String,
        enum: ["Point"],
        default: "Point"
    },
    coordinates: {
        type: [Number], // [lng, lat]
        default: [77.209, 28.6139]
    }
},
    category : {
        type : String,
        enum : ["Trending" , "Rooms" , "Iconic Cities" , "Mountains" , "Castles" , "Amazing pools" , "Camping" , "Farms" , "Arctic"],
    },
});

listingSchema.post("findOneAndDelete" , async (listing) =>{
    if(listing)
    {
        await Review.deleteMany({ _id : listing.reviews});
    }
});

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;