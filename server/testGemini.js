require("dotenv").config();

const {
GoogleGenerativeAI
}
=
require(
"@google/generative-ai"
);

async function test(){

try{

console.log(
"KEY:",
process.env.GEMINI_API_KEY
?.substring(0,12)
);

const genAI =
new GoogleGenerativeAI(

process.env.GEMINI_API_KEY

);

const model =
genAI.getGenerativeModel({

model:
"gemini-1.5-flash"

});

const result =
await model.generateContent(

"Say hello"

);

console.log(

result.response.text()

);

}
catch(error){

console.log(
"ERROR:",
error
);

}

}

test();