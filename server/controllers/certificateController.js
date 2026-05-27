const PDFDocument =
require("pdfkit");

const User =
require("../models/User");

const Event =
require("../models/Event");

const generateCertificate =
async(req,res)=>{

try{

const user =
await User.findById(
req.user.id
);

const event =
await Event.findById(
req.params.eventId
);

const doc =
new PDFDocument();

res.setHeader(

"Content-Type",

"application/pdf"

);

res.setHeader(

"Content-Disposition",

`attachment;
filename=certificate.pdf`

);

doc.pipe(res);

doc.fontSize(28)
.text(

"Certificate of Participation",

{
align:"center"
}

);

doc.moveDown();

doc.fontSize(18)
.text(

"This certifies that",

{
align:"center"
}

);

doc.moveDown();

doc.fontSize(26)
.text(

user.name,

{
align:"center"
}

);

doc.moveDown();

doc.fontSize(18)
.text(

"successfully participated in",

{
align:"center"
}

);

doc.moveDown();

doc.fontSize(24)
.text(

event.title,

{
align:"center"
}

);

doc.moveDown(2);

doc.fontSize(16)
.text(

"Powered by Syncora",

{
align:"center"
}

);

doc.end();

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

module.exports={

generateCertificate

};