const Registration =
require("../models/Registration");
const QRCode =
require("qrcode");
const registerForEvent =
async(req,res)=>{

try{

const participantId =
req.user.id;

const eventId =
req.params.eventId;

const existingRegistration =
await Registration.findOne({

participant:participantId,
event:eventId

});

if(existingRegistration){

return res.status(400).json({

message:
"Already Registered"

});

}

const ticketId =

`SYNC-${Date.now()}`;

const qrData =

`Ticket:${ticketId}
Participant:${participantId}
Event:${eventId}`;

const qrCode =

await QRCode.toDataURL(
qrData
);

const registration =
await Registration.create({

participant:
participantId,

event:
eventId,

ticketId,

qrCode

});

res.status(201).json(
registration
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

const getMyRegistrations =
async(req,res)=>{

try{

const registrations =
await Registration.find({

participant:req.user.id

})

.populate(

"event",

"title description location"

);

res.status(200).json(
registrations
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

module.exports = {

registerForEvent,
getMyRegistrations

};