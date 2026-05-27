import { useEffect,useState }
from "react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function BrowseEvents(){

const [events,setEvents]=
useState([]);

useEffect(()=>{

fetchEvents();

},[]);

const fetchEvents =
async()=>{

try{

const response =
await API.get(
"/events/all"
);

setEvents(
response.data
);

}
catch(error){

console.log(error);

}

};

const handleApply =
async(eventId)=>{

try{

const response =
await API.post(

`/applications/apply/${eventId}`

);

alert(
"Applied Successfully"
);

console.log(
response.data
);

}
catch(error){

console.log("FULL ERROR:",error);

console.log(
error.response?.data
);

alert(

JSON.stringify(
error.response?.data
)

);

}

};

return(

<div className="min-h-screen bg-slate-800 border border-slate-700 text-white">

<Navbar/>

<div className="max-w-7xl mx-auto p-8">

<h1 className="text-4xl font-bold mb-8">

Browse Events

</h1>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{

events.map((event)=>(

<div

key={event._id}

className="bg-slate-900 border border-slate-700 rounded-xl shadow-lg p-6"

>

<h2 className="text-2xl font-bold">

{event.title}

</h2>

<p className="mt-3">

{event.description}

</p>

<p className="mt-2">

📍 {event.location}

</p>

<button

onClick={()=>handleApply(
event._id
)}

className="bg-blue-600 text-white px-4 py-2 rounded mt-5"

>

Apply

</button>

</div>

))

}

</div>

</div>

</div>

);

}

export default BrowseEvents;