const {
GoogleGenerativeAI
}
=
require(
"@google/generative-ai"
);

const genAI =
new GoogleGenerativeAI(
process.env.GEMINI_API_KEY
);

const generateDescription =
async(req,res)=>{

try{

const {
title,
category
}
=
req.body;

console.log(
"REQUEST:",
title,
category
);

const model =
genAI.getGenerativeModel({

model:
"gemini-2.0-flash"

});

const prompt =

`Generate a professional event description.

Title:
${title}

Category:
${category}

Keep it concise and engaging.`;

const result =
await model.generateContent(
prompt
);

const response =
await result.response;

const text =
response.text();

console.log(
"AI RESPONSE:",
text
);

res.status(200).json({

description:text

});

}
catch(error){

console.log(
"FULL ERROR:",
error
);

if(error.status===429){

return res.status(200).json({

description:

`${req.body.title} is an engaging ${req.body.category} event focused on learning, innovation, collaboration and meaningful participant experiences.`

});

}

res.status(500).json({

message:
error.message

});

}

};

module.exports={

generateDescription

};