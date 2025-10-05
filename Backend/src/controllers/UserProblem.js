const {getLanguageById,submitBatch,submitToken} = require('../utils/ProblemUtility')
const Problem = require('../models/problem')
const User = require('../models/user')
const Submission = require('../models/submission')
const SolutionVideo = require('../models/solutionVideo')


const CreateProblem = async (req,res)=>{

    const {title,description,difficulty,tags,visibleTestCases,hiddenTestCases,StartCode,ReferenceSolution,ProblemCreator} = req.body;

    try{
        for(const {language, completeCode} of ReferenceSolution){
            const languageId = getLanguageById(language);

            const submissions = visibleTestCases.map((testcases)=>({
                source_code:completeCode,
                language_id:languageId,
                stdin:testcases.input,
                expected_output:testcases.output
            }));


            const submitResult = await submitBatch(submissions);
            const resultToken = submitResult.map((value) => value.token);


            const testResult = await submitToken(resultToken);
            for(const test of testResult){
                if(test.status_id!=3){
                    return res.status(400).send("Error occured");
                }
            }
        }

        const UserProblem = await Problem.create({
            ...req.body,
            ProblemCreator:req.result._id
        });

        res.status(201).send("Problem Saved Successfully");
    }
    catch (err) {
  console.error("Internal Error:", err);
  res.status(400).json({ error: err.message || err.toString(), stack: err.stack });
}

}

const UpdateProblem = async (req,res)=>{
    const {id} = req.params;
    const {title,description,difficulty,tags,visibleTestCases,hiddenTestCases,StartCode,ReferenceSolution,ProblemCreator} = req.body;
    try{
        if(!id){
            return res.status(400).send("Missing Id Field")
        }
        const DsaProblem = await Problem.findById(id);
        if(!DsaProblem){
            return res.status(404).send("Id is not present in sever")
        }

        for(const {language, completeCode} of ReferenceSolution){
            const languageId = getLanguageById(language);

            const submissions = visibleTestCases.map((testcases)=>({
                source_code:completeCode,
                language_id:languageId,
                stdin:testcases.input,
                expected_output:testcases.output
            }));


            const submitResult = await submitBatch(submissions);
            const resultToken = submitResult.map((value) => value.token);


            const testResult = await submitToken(resultToken);
            for(const test of testResult){
                if(test.status_id!=3){
                    return res.status(400).send("Error occured");
                }
            }
        }
        
        const newProblem = await Problem.findByIdAndUpdate(id,{...req.body},{runValidators:true,new:true})
        res.status(200).send(newProblem);
    }
    catch(err){
        res.status(400).send("Error "+err);
    }
}

const DeleteProblem = async (req,res)=>{
    const {id} = req.params;
    try{
        if(!id){
            res.status(400).send("ID is Missing");
        }

        const DeleteProblem = await Problem.findByIdAndDelete(id);
        if(!DeleteProblem)
            return res.status(404).send("Problem is Missing");

        res.status(200).send("Successfully Deleted");

    }
    catch(err){
        res.status(400).send("Error "+err);
    }
}

const getProblemById = async (req,res)=>{
     const {id} = req.params;
    try{
        if(!id){
            res.status(400).send("ID is Missing");
        }

        const getProblem = await Problem.findById(id).select('_id title description difficulty tags visibleTestCases StartCode ReferenceSolution');
        if(!getProblem)
            return res.status(404).send("Problem is Missing");

        const videos = await SolutionVideo.findOne({problemId:id});
        if(videos){    
            const responseData = {
                ...getProblem.toObject(),
                secureUrl :videos.secureUrl,
                thumbnailUrl : videos.thumbnailUrl,
                duration : videos.duration,
            }
            secureUrl = videos.secureUrl;
            thumbnailUrl = videos.thumbnailUrl;
            duration = videos.duration;

        return res.status(200).send(responseData);
    }
    res.status(200).send(getProblem);
    }
    catch(err){
        res.status(400).send("Error "+err);
    }   
}

const getAllProblem = async (req,res)=>{
    try{

        const getProblem = await Problem.find({}).select('_id title difficulty tags');
        if(getProblem.length==0)
            return res.status(404).send("Problem is Missing");

        res.status(200).send(getProblem);

    }
    catch(err){
        res.status(400).send("Error "+err);
    }
}

const solvedAllProblembyUser = async (req,res)=>{
    try{
        const userId = req.result._id;
        const user = await User.findById(userId).populate({
            path: "problemSolved",
            select: "_id title difficulty tags"
        });
        res.status(200).send(user.problemSolved);
    }
    catch(err){
        res.status(500).send("Server Error "+err);
    }
}

const submittedProblem = async (req,res)=>{
    try{
        const userId = req.result._id;
        const problemId = req.params.pid;

        const ans = await Submission.find({userId,problemId});
        if(ans.length==0)
            res.status(200).send("No submission is present");
        res.status(200).send(ans);
    }
    catch(err){
        res.status(500).send("Internal Server Error");
    }
}

module.exports = {CreateProblem,UpdateProblem,DeleteProblem,getProblemById,getAllProblem,solvedAllProblembyUser,submittedProblem};