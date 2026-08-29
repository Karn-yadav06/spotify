const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model")
const jwt = require("jsonwebtoken");
const { uplodeFile } = require("../services/storage.service.js");

async function createmusic(req, res) {

    const { title } = req.body;
    const file = req.file;

    const result = await uplodeFile(file.buffer.toString("base64"));

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id,
    });

    res.status(201).json({
        message: "created successfully",
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist,
        },
    });
    
}

async function createAlbum(req, res) {
   

        const { title, musics } = req.body;

        const album = await albumModel.create({
            title,
            artist:  req.user.id,
            musics,
        });

        res.status(201).json({
            message: "album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics,
            }
        });

    
}

async function  getAllMusics(req,res) {
    const music = await musicModel
    .find()
    .limit(2)
    .populate("artist","username email")

    res.status(200)
    .json({
        message: "Mmusic created successfully",
        music:music,
    })
    
}

async function getAllAlbums(req, res) {
    const albums = await albumModel
        .find()
        .select("title artist")
        .populate("artist", "username email");

    res.status(200).json({
        message: "Music fetched successfully",
        albums
    });
}

async function getAllAlbumById(req, res) {
    const albumid = req.params.albumid;

    const Album = await albumModel
        .findById(albumid)
        .populate("artist", "username email")
        .populate("musics");

    return res.status(200).json({
        message: "Album fetched successfully",
        Album: Album,
    });
}

module.exports = { createmusic, createAlbum,getAllMusics,getAllAlbums,getAllAlbumById };