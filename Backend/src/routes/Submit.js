const express = require('express');
const userMiddleware = require('../middleware/UserMiddleware');
const {SubmitCode,RunCode} = require('../controllers/userSubmission');
const SubmitRouter = express.Router();


SubmitRouter.post("/submit/:id",userMiddleware,SubmitCode);
SubmitRouter.post("/run/:id",userMiddleware,RunCode);

module.exports = SubmitRouter;