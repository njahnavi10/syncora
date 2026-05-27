import {useEffect,useState}
from "react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function MySponsorships(){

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
"/sponsorships/my"
);


console.log(
response.data
);

setRequests(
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

My Sponsorship Requests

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

{req.event.description}

</p>

<p>

📍 {req.event.location}

</p>

<p className="mt-4">

Status:

<span className="font-bold">

{req.status}

</span>

</p>

</div>

))

}

</div>

</div>

</div>

);

}

export default MySponsorships;