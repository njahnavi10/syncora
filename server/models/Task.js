const mongoose =
require("mongoose");

const taskSchema =
new mongoose.Schema({

title:{

type:String,

required:true

},

event:{

type:
mongoose.Schema.Types.ObjectId,

ref:"Event",

required:true

},

volunteer:{

type:
mongoose.Schema.Types.ObjectId,

ref:"User"

},

status:{

type:String,

enum:[

"todo",
"inprogress",
"completed"

],

default:"todo"

}

},
{
timestamps:true
});

module.exports =
mongoose.model(

"Task",
taskSchema

);