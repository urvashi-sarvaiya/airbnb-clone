const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema , reviewSchema} = require("./schema.js");


module.exports.isLoggedIn = (req,res,next) =>
    {
        if (!req.isAuthenticated())
            {
                req.session.redirectUrl = req.originalUrl;
                req.flash("error" , "you have to logged in first !");
                return res.redirect("/login");
            }
        next();    
    } 

module.exports.saveRedirectUrl = (req,res,next) =>
{
    if(req.session.redirectUrl)
    {
        res.locals.redirectUrl =req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner = async(req,res,next) =>
{
    let { id } = req.params;
    let listing = await Listing.findById(id);
        if(! listing.owner.equals(res.locals.currUser._id))
        {
            req.flash("error" , "you are not owner of this listing");
            return res.redirect(`/listings/${id}`);
        }
        next();
}

module.exports.validatelisting = (req, res, next) => {
    let result = listingSchema.validate(req.body);

    if (result.error) {
        throw new ExpressError(400, result.error.details[0].message);
    } else {
        next();
    }
};

module.exports.validatereview = (req, res, next) => {
    let result = reviewSchema.validate(req.body);

    if (result.error) {
        throw new ExpressError(400, result.error.details[0].message);
    } else {
        next();
    }
};

module.exports.isReviewAuthor = async(req,res,next) =>
{
    let { id , reviewId } = req.params;
    let review = await Review.findById(reviewId);
        if(! review.author.equals(req.user._id))
        {
            req.flash("error" , "you are not author of this review");
            return res.redirect(`/listings/${id}`);
        }
        next();
}