const Event =
require("../models/Event");

const Application =
require("../models/Application");

const Registration =
require("../models/Registration");

const Sponsorship =
require("../models/Sponsorship");

const getDashboardStats =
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

const totalEvents =
events.length;

const volunteerApplications =
await Application.countDocuments({

event:{
$in:eventIds
}

});

const acceptedVolunteers =
await Application.countDocuments({

event:{
$in:eventIds
},

status:"accepted"

});

const participants =
await Registration.countDocuments({

event:{
$in:eventIds
}

});

const sponsorRequests =
await Sponsorship.countDocuments({

event:{
$in:eventIds
}

});

const acceptedSponsors =
await Sponsorship.countDocuments({

event:{
$in:eventIds
},

status:"accepted"

});

res.status(200).json({

totalEvents,
volunteerApplications,
acceptedVolunteers,
participants,
sponsorRequests,
acceptedSponsors

});

}
catch(error){

res.status(500).json({

message:error.message

});

}

};

module.exports={

getDashboardStats

};