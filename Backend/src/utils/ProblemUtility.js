const axios = require('axios');

const getLanguageById = (lang)=>{
    const language = {
        "c++":54,
        "java":62,
        "javascript":63
    }

    return language[lang.toLowerCase()];
}


const submitBatch = async (submission)=>{

const options = {
  method: 'POST',
  url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
  params: {
    base64_encoded: 'false'
  },
  headers: {
    'x-rapidapi-key': process.env.JUDGE0_KEY,
    'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    submissions:submission
  }
};

async function fetchData() {
  try {
        const response = await axios.request(options); // your API call
        // console.log("Judge0 response:", response.data);
        return response.data; // should be an array of objects with `token`
    } catch (err) {
        console.error("submitBatch error:", err.response?.data || err.message);
        throw err;
    }
}

return await  fetchData();
}

const waiting = async (timer)=>{
  setTimeout(()=>{
    return 1;
  },timer)
}

const submitToken = async (resultToken)=>{

const options = {
  method: 'GET',
  url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
  params: {
    tokens: resultToken.join(","),
    base64_encoded: 'false',
    fields: '*'
  },
  headers: {
    'x-rapidapi-key': process.env.JUDGE0_KEY,
    'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
		return response.data;
	} catch (error) {
		console.error(error);
	}
}

while(true){
const result = await fetchData();

const isResultObtained = result.submissions.every((r)=>r.status_id>2);
if(isResultObtained)
  return result.submissions;

await waiting(1000);
}
}
module.exports = {getLanguageById,submitBatch,submitToken};