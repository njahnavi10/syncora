const Application =
require("../models/Application");

const Event =
require("../models/Event");

const applyForEvent =
async(req,res)=>{

try{

const eventId =
req.params.eventId;

const volunteerId =
req.user.id;

const existingApplication =
await Application.findOne({

event:eventId,
volunteer:volunteerId

});

if(existingApplication){

return res.status(400).json({

message:"Already Applied"

});

}

const application =
await Application.create({

event:eventId,
volunteer:volunteerId

});

res.status(201).json(
application
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

const getOrganizerApplications =
async(req,res)=>{

try{

const organizerId =
req.user.id;

const events =
await Event.find({

organizer:organizerId

});

const eventIds =
events.map(
event=>event._id
);

const applications =
await Application.find({

event:{
$in:eventIds
}

})

.populate(
"volunteer",
"name email"
)

.populate(
"event",
"title"
);

res.status(200).json(
applications
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};
const updateApplicationStatus =
async(req,res)=>{

try{

const {status} =
req.body;

const application =
await Application.findByIdAndUpdate(

req.params.id,

{status},

{
new:true
}

)

.populate(
"volunteer",
"name email"
)

.populate(
"event",
"title"
);

res.status(200).json(
application
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

module.exports = {

applyForEvent,
getOrganizerApplications,
updateApplicationStatus

};