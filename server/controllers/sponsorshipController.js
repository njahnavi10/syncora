const Sponsorship =
require("../models/Sponsorship");

const Event =
require("../models/Event");

const requestSponsorship =
async(req,res)=>{

try{

const sponsorId =
req.user.id;

const eventId =
req.params.eventId;

const {message} =
req.body;

const existing =
await Sponsorship.findOne({

sponsor:sponsorId,
event:eventId

});

if(existing){

return res.status(400).json({

message:
"Already Requested"

});

}

const request =
await Sponsorship.create({

sponsor:sponsorId,
event:eventId,
message

});

res.status(201).json(
request
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

const getOrganizerRequests =
async(req,res)=>{

try{

const events =
await Event.find({

organizer:req.user.id

});

const eventIds =
events.map(
event=>event._id
);

const requests =
await Sponsorship.find({

event:{
$in:eventIds
}

})

.populate(
"sponsor",
"name email"
)

.populate(
"event",
"title"
);

res.status(200).json(
requests
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

const updateSponsorStatus =
async(req,res)=>{

try{

const {status} =
req.body;

const updated =
await Sponsorship.findByIdAndUpdate(

req.params.id,

{status},

{
new:true
}

)

.populate(
"sponsor",
"name email"
)

.populate(
"event",
"title"
);

res.status(200).json(
updated
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

const getMyRequests =
async(req,res)=>{

try{

const requests =
await Sponsorship.find({

sponsor:req.user.id

})

.populate(

"event",

"title description location"

);

res.status(200).json(
requests
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

module.exports={

requestSponsorship,
getOrganizerRequests,
updateSponsorStatus,
getMyRequests

};