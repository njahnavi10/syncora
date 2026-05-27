import {useEffect,useState}
from "react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function SponsorRequests(){

const [requests,setRequests]
=
useState([]);

useEffect(()=>{

fetchRequests();

},[]);

const fetchRequests=
async()=>{

try{

const response=
await API.get(

"/sponsorships/organizer"

);

setRequests(
response.data
);

}
catch(error){

console.log(error);

}

};

const handleStatus=
async(id,status)=>{

try{

await API.put(

`/sponsorships/${id}`,

{status}

);

fetchRequests();

}
catch(error){

console.log(error);

}

};

return(

<div className="min-h-screen bg-slate-800 border border-slate-700 text-white p-4 rounded-xl">

<Navbar/>

<div className="max-w-7xl mx-auto p-8">

<h1 className="text-4xl font-bold mb-8">

Sponsor Requests

</h1>

<div className="grid gap-6">

{

requests.map(
(req)=>(

<div

key={req._id}

className="bg-slate-900 border border-slate-700 shadow-lg rounded-xl p-6"

>

<h2 className="text-2xl font-bold">

{req.event.title}

</h2>

<p className="mt-3">

Sponsor:

<strong>

{req.sponsor.name}

</strong>

</p>

<p>

Email:
{req.sponsor.email}

</p>

<p>

Message:
{req.message}

</p>

<p className="mt-4">

Status:

<span className="font-bold">

{req.status}

</span>

</p>

<div className="flex gap-4 mt-5">

<button

onClick={()=>handleStatus(
req._id,
"accepted"
)}

className="bg-green-600 text-white px-4 py-2 rounded"

>

Accept

</button>

<button

onClick={()=>handleStatus(
req._id,
"rejected"
)}

className="bg-red-600 text-white px-4 py-2 rounded"

>

Reject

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

export default SponsorRequests;