import {useEffect,useState}
from "react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function SponsorEvents(){

const [events,setEvents]=
useState([]);

useEffect(()=>{

fetchEvents();

},[]);

const fetchEvents=
async()=>{

try{

const response=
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

const handleRequest=
async(eventId)=>{

try{

await API.post(

`/sponsorships/${eventId}`,

{

message:
"Interested in sponsoring this event."

}

);

alert(
"Sponsorship Request Sent"
);

}
catch(error){

alert(

error.response?.data?.message

);

}

};

return(

<div className="min-h-screen bg-slate-800 border border-slate-700">

<Navbar/>

<div className="max-w-7xl mx-auto p-8">

<h1 className="text-4xl font-bold mb-8">

Sponsor Events

</h1>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{

events.map((event)=>(

<div

key={event._id}

className="bg-slate-900 border border-slate-700 rounded-2xl shadow-lg p-6"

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

onClick={()=>handleRequest(
event._id
)}

className="bg-gradient-to-r from-purple-600 to-blue-600
hover:scale-105
transition
duration-300 text-white px-5 py-3 rounded-xl mt-5 hover:bg-purple-700"

>

Request Sponsorship

</button>

</div>

))

}

</div>

</div>

</div>

);

}

export default SponsorEvents;