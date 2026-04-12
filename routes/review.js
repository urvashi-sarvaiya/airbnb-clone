const express = require("express");
const router = express.Router({mergeParams:true});
const wrapasync = require("../utils/wrapasync.js")
const { validatereview, isLoggedIn , isReviewAuthor } = require("../middleware.js")
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");

const reviewController = require("../controllers/review.js")


//POST REVIEW ROUTE
router.post("/",
    isLoggedIn,
    validatereview,
    wrapasync(reviewController.createReview));

//DELETE REVIEW ROUTE
router.delete(("/:reviewId"),
    isLoggedIn,
    isReviewAuthor,
    wrapasync(reviewController.destroyReview));

module.exports= router;