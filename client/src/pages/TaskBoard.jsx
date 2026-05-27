import {useEffect,useState}
from "react";

import API from "../services/api";
import Navbar from "../components/Navbar";


function TaskBoard(){

const [tasks,setTasks]
=
useState([]);

const [events,setEvents]
=
useState([]);

const [formData,setFormData]
=
useState({

title:"",
event:""

});
useEffect(()=>{

fetchTasks();
fetchEvents();

},[]);

const fetchTasks=
async()=>{

try{

const response=
await API.get(
"/tasks"
);

setTasks(
response.data
);

}
catch(error){

console.log(error);

}

};

const fetchEvents=
async()=>{

try{

const response=
await API.get(
"/events/my"
);

setEvents(
response.data
);

}
catch(error){

console.log(error);

}

};
const handleChange=
(e)=>{

setFormData({

...formData,

[e.target.name]:
e.target.value

});

};

const handleSubmit=
async(e)=>{

e.preventDefault();

try{

await API.post(

"/tasks",

formData

);

setFormData({

title:"",
event:""

});

fetchTasks();

}
catch(error){

console.log(error);

}

};

const updateStatus=
async(id,status)=>{

try{

await API.put(

`/tasks/${id}`,

{status}

);

fetchTasks();

}
catch(error){

console.log(error);

}

};

const todo=
tasks.filter(
task=>
task.status==="todo"
);

const inprogress=
tasks.filter(
task=>
task.status==="inprogress"
);

const completed=
tasks.filter(
task=>
task.status==="completed"
);

return(

<div className="min-h-screen bg-slate-800 border border-slate-700 text-white">

<Navbar/>

<div className="max-w-7xl mx-auto p-8">

<h1 className="text-5xl font-bold mb-10">

Volunteer Kanban Board

</h1>

<form
onSubmit={handleSubmit}
className="bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-lg mb-10"
>

<input

type="text"

name="title"

placeholder="Task Title"

value={formData.title}

onChange={handleChange}

className="w-full border p-4 rounded-xl mb-4"

/>

<select

name="event"

value={formData.event}

onChange={handleChange}


className="w-full bg-slate-800 border border-slate-700 text-white p-4 rounded-xl mb-4"
>

<option value="">

Select Event

</option>

{

events.map(
(event)=>(

<option

key={event._id}

value={event._id}

>

{event.title}

</option>

))

}

</select>

<button

className="bg-blue-600 text-white px-6 py-3 rounded-xl"

>

Create Task

</button>

</form>

<div className="grid md:grid-cols-3 gap-8">

{/* TODO */}

<div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg">

<h2 className="text-2xl font-bold mb-6">

TO DO

</h2>

{

todo.map(
(task)=>(

<div

key={task._id}

className="border rounded-xl p-4 mb-4"

>

<h3 className="font-bold">

{task.title}

</h3>

<p>

{task.event?.title}

</p>

<button

onClick={()=>

updateStatus(

task._id,

"inprogress"

)

}

className="bg-yellow-500 text-white px-4 py-2 rounded mt-4"

>

Move →

</button>

</div>

))

}

</div>

{/* IN PROGRESS */}

<div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg">

<h2 className="text-2xl font-bold mb-6">

IN PROGRESS

</h2>

{

inprogress.map(
(task)=>(

<div

key={task._id}

className="border rounded-xl p-4 mb-4"

>

<h3 className="font-bold">

{task.title}

</h3>

<p>

{task.event?.title}

</p>

<button

onClick={()=>

updateStatus(

task._id,

"completed"

)

}

className="bg-green-600 text-white px-4 py-2 rounded mt-4"

>

Complete

</button>

</div>

))

}

</div>

{/* COMPLETED */}

<div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg">

<h2 className="text-2xl font-bold mb-6">

COMPLETED

</h2>

{

completed.map(
(task)=>(

<div

key={task._id}

className="border rounded-xl p-4 mb-4"

>

<h3 className="font-bold">

{task.title}

</h3>

<p>

{task.event?.title}

</p>

</div>

))

}

</div>

</div>

</div>

</div>

);

}

export default TaskBoard;