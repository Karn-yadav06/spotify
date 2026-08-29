
const express = require("express");
const musicController = require("../controller/music.controller.js");
const authMiddleware= require("../middlewares/auth.middlewares.js") 
const multer = require("multer");

const upload = multer({
    storage:multer.memoryStorage()
})



const router = express.Router();

router.post("/upload",authMiddleware.authArtist ,upload.single("music"), musicController.createmusic);
router.post("/album",authMiddleware.authArtist,musicController.createAlbum)


router.get("/",authMiddleware.authUser,musicController.getAllMusics)
router.get("/albums",authMiddleware.authUser,musicController.getAllAlbums)

router.get("/albums/:albumid",authMiddleware.authUser,musicController.getAllAlbumById)

module.exports = router;