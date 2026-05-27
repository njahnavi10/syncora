const Event = require("../models/Event");

const createEvent = async(req,res)=>{

try{

const {
title,
description,
date,
location
} = req.body;

const event =
await Event.create({

title,
description,
date,
location,
organizer:req.user.id

});

res.status(201).json(event);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

const getAllEvents = async(req,res)=>{

try{

const events =
await Event.find()
.populate(
"organizer",
"name email role"
);

res.status(200).json(events);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

const getMyEvents = async(req,res)=>{

try{

const events =
await Event.find({

organizer:req.user.id

});

res.status(200).json(events);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};
const deleteEvent = async(req,res)=>{

try{

const event =
await Event.findById(
req.params.id
);

if(!event){

return res.status(404).json({

message:"Event not found"

});

}

if(

event.organizer.toString()
!== req.user.id

){

return res.status(403).json({

message:"Unauthorized"

});

}

await Event.findByIdAndDelete(
req.params.id
);

res.status(200).json({

message:"Event Deleted"

});

}
catch(error){

res.status(500).json({

message:error.message

});

}

};
const updateEvent = async(req,res)=>{

try{

const event =
await Event.findById(
req.params.id
);

if(!event){

return res.status(404).json({

message:"Event not found"

});

}

if(

event.organizer.toString()
!== req.user.id

){

return res.status(403).json({

message:"Unauthorized"

});

}

const updatedEvent =
await Event.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);

res.status(200).json(
updatedEvent
);

}
catch(error){

res.status(500).json({

message:error.message

});

}

};
module.exports={

createEvent,
getAllEvents,
getMyEvents,
deleteEvent,updateEvent

};