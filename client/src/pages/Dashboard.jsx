import {useEffect,useState}
from "react";
import {
PieChart,
Pie,
Cell,
Tooltip,
Legend,
BarChart,
Bar,
XAxis,
YAxis
}
from "recharts";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard(){

const [stats,setStats]
=
useState({});

const [events,setEvents]
=
useState([]);

const [formData,setFormData]
=
useState({

title:"",
description:"",
category:"",
date:"",
location:"",


})

const [editingId,
setEditingId]
=
useState(null);

useEffect(()=>{

fetchStats();
fetchEvents();

},[]);
const [budgetEventId,
setBudgetEventId]
=
useState(null);

const [budgetData,
setBudgetData]
=
useState({

budget:"",
expenses:"",
sponsorFunding:""

});

const fetchStats=
async()=>{

try{

const response=
await API.get(
"/dashboard"
);

setStats(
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

const handleChange=(e)=>{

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

if(editingId){

await API.put(

`/events/${editingId}`,

formData

);

setEditingId(null);

}

else{

await API.post(

"/events",

formData

);

}

setFormData({

title:"",
description:"",
category:"",
location:"",
date:""

});

fetchEvents();
fetchStats();

}
catch(error){

console.log(error);

}

};

const handleEdit=
(event)=>{

setEditingId(
event._id
);

setFormData({

title:event.title,

description:event.description,

date:
event.date
?.split("T")[0]||"",

location:event.location,



});

};

const handleDelete=
async(id)=>{

try{

await API.delete(

`/events/${id}`

);

fetchEvents();
fetchStats();

}
catch(error){

console.log(error);

}

};
const handleBudget=
(event)=>{

setBudgetEventId(
event._id
);

setBudgetData({

budget:
event.budget||"",

expenses:
event.expenses||"",

sponsorFunding:
event.sponsorFunding||""

});

};

const saveBudget=
async()=>{

try{

await API.put(

`/events/${budgetEventId}`,

budgetData

);

fetchEvents();

setBudgetEventId(
null
);

}
catch(error){

console.log(error);

}

};

return(

<div className="min-h-screen bg-slate-800 border border-slate-700 text-white">

<Navbar/>

<div className="max-w-7xl mx-auto p-8">

<h1 className="text-5xl font-bold mb-10">

Syncora Dashboard

</h1>

{/* Analytics */}

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">

<div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-lg">

<h2 className="text-xl font-semibold">

Total Events

</h2>

<p className="text-5xl font-bold mt-4 text-blue-600">

{stats.totalEvents||0}

</p>

</div>

<div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-lg">

<h2 className="text-xl font-semibold">

Volunteer Applications

</h2>

<p className="text-5xl font-bold mt-4 text-purple-600">

{stats.volunteerApplications||0}

</p>

</div>

<div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-lg">

<h2 className="text-xl font-semibold">

Participants

</h2>

<p className="text-5xl font-bold mt-4 text-pink-600">

{stats.participants||0}

</p>

</div>

</div>

{/* Create Event */}

<div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-lg mb-12">

<h2 className="text-3xl font-bold mb-6">

{

editingId

?

"Edit Event"

:

"Create Event"

}

</h2>

<form
onSubmit={handleSubmit}
className="space-y-5"
>

<input

type="text"
name="title"
placeholder="Event Title"

value={formData.title}

onChange={handleChange}

className="w-full border p-4 rounded-xl"

/>
<select

name="category"

value={formData.category}

onChange={handleChange}

className="w-full bg-slate-800 border border-slate-700 text-white p-4 rounded-xl"

>

<option value="">
Select Category
</option>

<option value="Technology">
Technology
</option>

<option value="Startup">
Startup
</option>

<option value="Education">
Education
</option>

<option value="Networking">
Networking
</option>

<option value="Sustainability">
Sustainability
</option>

</select>


<textarea

name="description"
placeholder="Description"

value={formData.description}

onChange={handleChange}

className="w-full border p-4 rounded-xl"

/>

<input

type="date"

name="date"

value={formData.date}

onChange={handleChange}

className="w-full border p-4 rounded-xl"

/>

<input

type="text"
name="location"
placeholder="Location"

value={formData.location}

onChange={handleChange}

className="w-full border p-4 rounded-xl"

/>


<button

className="bg-gradient-to-r from-purple-600 to-blue-600
hover:scale-105
transition
duration-300 text-white px-8 py-4 rounded-xl"

>

{

editingId

?

"Update Event"

:

"Create Event"

}

</button>

</form>

</div>

{/* Events */}

<h2 className="text-4xl font-bold mb-8">

Your Events

</h2>
{

budgetEventId && (

<div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-xl shadow-purple-500/100 mb-10">

<h2 className="text-3xl font-bold mb-6">

Manage Budget

</h2>

<input

type="number"

placeholder="Budget"

value={budgetData.budget}

onChange={(e)=>

setBudgetData({

...budgetData,

budget:e.target.value

})

}

className="w-full border p-4 rounded-xl mb-4"

/>

<input

type="number"

placeholder="Expenses"

value={budgetData.expenses}

onChange={(e)=>

setBudgetData({

...budgetData,

expenses:e.target.value

})

}

className="w-full border p-4 rounded-xl mb-4"

/>

<input

type="number"

placeholder="Sponsor Funding"

value={budgetData.sponsorFunding}

onChange={(e)=>

setBudgetData({

...budgetData,

sponsorFunding:
e.target.value

})

}

className="w-full border p-4 rounded-xl mb-6"

/>

<button

onClick={saveBudget}

className="bg-green-600 bg-gradient-to-r from-purple-600 to-blue-600
hover:scale-105
transition
duration-300 text-white px-8 py-3 rounded-xl"

>

Save Budget

</button>

</div>

)

}
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

{

events.map(
(event)=>(

<div

key={event._id}

className="bg-slate-900 border border-slate-700 shadow-lg rounded-2xl p-6"

>

<h3 className="text-2xl font-bold">

{event.title}

</h3>

<p className="mt-4">

{event.description}

</p>

<p className="mt-3">

📍 {event.location}

</p>
<div className="mt-5">

<PieChart
width={340}
height={280}
>

<Pie

data={[

{
name:"Budget",
value:event.budget
},

{
name:"Expenses",
value:event.expenses
},

{
name:"Sponsor Funding",
value:event.sponsorFunding
}

]}

dataKey="value"

outerRadius={70}

label

>

<Cell fill="#3B82F6"/>

<Cell fill="#EF4444"/>

<Cell fill="#10B981"/>

</Pie>

<Tooltip/>

<Legend/>

</PieChart>

</div>
<div className="flex gap-4 mt-6">

<button

onClick={()=>handleEdit(
event
)}

className="bg-yellow-500 text-white px-5 py-2 rounded-lg"

>

Edit

</button>

<button

onClick={()=>handleDelete(
event._id
)}

className="bg-red-600 text-white px-5 py-2 rounded-lg"

>

Delete

</button>

<button

onClick={()=>
handleBudget(
event)
}

className="bg-blue-600 text-white px-5 py-2 rounded-lg"

>

Manage Budget

</button>
</div>

</div>

))

}

</div>

</div>

</div>

);

}

export default Dashboard;