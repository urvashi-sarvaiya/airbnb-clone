const express = require("express");
const router = express.Router();
const wrapasync = require("../utils/wrapasync.js");
const { isLoggedIn , isOwner ,validatelisting } = require("../middleware.js");


const listingController = require("../controllers/listing.js");
const multer  = require('multer')
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage })

router.route("/")
//INDEX ROUTE
.get(wrapasync(listingController.index) )
//CREATE ROUTE
.post(isLoggedIn,
     upload.single("listing[image]"),
     validatelisting,
      wrapasync(listingController.createListing));


router.route("/new")
//NEW ROUTE
.get(isLoggedIn , listingController.renderNewForm);


router.route("/:id")
//SHOW ROUTE
.get(wrapasync(listingController.showListing))
//UPDATE ROUTE 
.put(isLoggedIn,
      isOwner,
      upload.single("listing[image]"),
      validatelisting,
      wrapasync(listingController.updateListing) )
//DELETE ROUTE
.delete(isLoggedIn,
      isOwner ,
      wrapasync(listingController.destroyListing) );



//EDIT ROUTE
router.get("/:id/edit",
       isLoggedIn,isOwner ,
        wrapasync(listingController.renderEditForm))

module.exports= router;