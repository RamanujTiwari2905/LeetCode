const express = require('express');
const AdminMiddleware = require('../middleware/AdminMiddleware');
const videoRouter =  express.Router();
const {generateUploadSignature,saveVideoMetadata,deleteVideo} = require("../controllers/videoSection")

videoRouter.get("/create/:problemId",AdminMiddleware,generateUploadSignature);
videoRouter.post("/save",AdminMiddleware,saveVideoMetadata);
videoRouter.delete("/delete/:problemId",AdminMiddleware,deleteVideo);


module.exports = videoRouter;