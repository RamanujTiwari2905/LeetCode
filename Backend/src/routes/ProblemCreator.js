const express = require('express');
const ProblemRouter = express.Router();
const AdminMiddleware = require('../middleware/AdminMiddleware');
const {CreateProblem,UpdateProblem,DeleteProblem,getProblemById,getAllProblem,solvedAllProblembyUser,submittedProblem} = require('../controllers/UserProblem');
const UserMiddleware = require('../middleware/UserMiddleware');

ProblemRouter.post("/create",AdminMiddleware,CreateProblem);
ProblemRouter.put("/update/:id",AdminMiddleware,UpdateProblem);
ProblemRouter.delete("/delete/:id",AdminMiddleware,DeleteProblem);

ProblemRouter.get("/ProblemById/:id",UserMiddleware,getProblemById);
ProblemRouter.get("/getAllProblem",UserMiddleware,getAllProblem);
ProblemRouter.get("/problemSolvedByUser",UserMiddleware,solvedAllProblembyUser);
ProblemRouter.get("/submittedProblem/:pid",UserMiddleware,submittedProblem)

module.exports = ProblemRouter;