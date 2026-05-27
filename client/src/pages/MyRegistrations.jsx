import {useEffect,useState}
from "react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function MyRegistrations(){

const [registrations,
setRegistrations]
=
useState([]);

useEffect(()=>{

fetchRegistrations();

},[]);

const fetchRegistrations=
async()=>{

try{

const response=
await API.get(
"/registrations/my"
);

setRegistrations(
response.data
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

<h1 className="text-4xl font-bold mb-8">

My Registrations

</h1>

<div className="grid gap-6">

{

registrations.map(
(reg)=>(

<div

key={reg._id}

className="bg-slate-900 border border-slate-700 shadow-lg rounded-2xl p-6"

>

<h2 className="text-2xl font-bold">

{reg.event.title}

</h2>

<p className="mt-3">

{reg.event.description}

</p>

<p className="mt-2">

📍 {reg.event.location}

</p>

<p className="mt-4 font-semibold">

Ticket ID:

{reg.ticketId}

</p>

<img

src={reg.qrCode}

alt="QR Code"

className="w-44 mt-5"

/>

</div>

))

}

</div>

</div>

</div>

);

}

export default MyRegistrations;