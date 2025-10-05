const express = require('express')
const authRouter = express.Router();
const {register, login, logout, AdminRegister, DeleteProfile} = require('../controllers/UserAuth');
const userMiddleware = require('../middleware/UserMiddleware');
const AdminMiddleware = require('../middleware/AdminMiddleware');

authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout', userMiddleware, logout);
authRouter.post('/admin/register',AdminMiddleware,AdminRegister);
authRouter.delete('/profile',userMiddleware,DeleteProfile);
authRouter.get('/check',userMiddleware,(req,res)=>{

    const reply = {
        firstName: req.result.firstName,
        emailId: req.result.emailId,
        _id: req.result._id,
        role:req.result.role
    }

    res.status(200).json({
        user:reply,
        message:'Valid User'
    })
})
// authRouter.get('/getProfile',getProfile);

module.exports = authRouter;