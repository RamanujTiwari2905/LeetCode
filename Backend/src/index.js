const express = require("express")
const app = express();
require('dotenv').config();
const main = require('./config/db')
const cookieparser = require('cookie-parser');
const authRouter = require('./routes/userAuthentication')
const redisClient = require('./config/redis');
const ProblemRouter = require('./routes/ProblemCreator');
const SubmitRouter = require('./routes/Submit');
const aiRouter = require('./routes/aiChatting');
const videoRouter = require('./routes/videoCreator');
const cors = require('cors')

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true 
}))


app.use(express.json());
app.use(cookieparser());
app.use('/user',authRouter);
app.use('/problem',ProblemRouter);
app.use('/submission',SubmitRouter);
app.use('/ai',aiRouter);
app.use('/video',videoRouter);

const InitalizeConnection = async ()=>{
    try{
        await Promise.all([main(),redisClient.connect()])
        console.log("DB Connected");
        app.listen(process.env.PORT, ()=>{
            console.log("Server listening at port number :"+ process.env.PORT)
        })
    }
    catch(err){
        console.log("Error "+err);
    }
}

InitalizeConnection();