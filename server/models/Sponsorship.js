const mongoose =
require("mongoose");

const sponsorshipSchema =
new mongoose.Schema({

sponsor:{

type:
mongoose.Schema.Types.ObjectId,

ref:"User",

required:true

},

event:{

type:
mongoose.Schema.Types.ObjectId,

ref:"Event",

required:true

},

message:{

type:String

},

status:{

type:String,

enum:[

"pending",
"accepted",
"rejected"

],

default:"pending"

}

},
{
timestamps:true
});

module.exports =
mongoose.model(

"Sponsorship",

sponsorshipSchema

);