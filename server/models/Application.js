const mongoose = require("mongoose");

const applicationSchema =
new mongoose.Schema({

volunteer:{

type:mongoose.Schema.Types.ObjectId,
ref:"User",
required:true

},

event:{

type:mongoose.Schema.Types.ObjectId,
ref:"Event",
required:true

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
"Application",
applicationSchema
);