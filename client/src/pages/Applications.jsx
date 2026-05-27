import {useEffect,useState}
from "react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function Applications(){

const [applications,
setApplications]
=
useState([]);

useEffect(()=>{

fetchApplications();

},[]);

// const fetchApplications =
// async()=>{

// try{

// const response =
// await API.get(

// "/applications/organizer"

// );

// setApplications(
// response.data
// );

// }
// catch(error){

// console.log(error);

// }

// };
const fetchApplications = async()=>{

try{

const response =
await API.get(
"/applications/organizer"
);

console.log(
response.data
);

setApplications(
response.data
);

}
catch(error){

console.log(error);

}

};
const handleStatusUpdate =
async(id,status)=>{

try{

await API.put(

`/applications/${id}`,

{status}

);

fetchApplications();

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

Volunteer Applications

</h1>

<div className="grid gap-6">

{

applications.map(
(app)=>(

<div

key={app._id}

className="bg-slate-900 border border-slate-700 shadow-lg rounded-xl p-6"

>

<h2 className="text-2xl font-bold">

{app.event.title}

</h2>

<p className="mt-3">

Volunteer:

<strong>

{app.volunteer.name}

</strong>

</p>

<p>

Email:

{app.volunteer.email}

</p>

<p className="mt-3">

Status:

<span className="font-bold">

{app.status}

</span>

</p>

<div className="flex gap-4 mt-5">

<button

onClick={()=>

handleStatusUpdate(
app._id,
"accepted"
)

}

className="bg-green-600 text-white px-4 py-2 rounded"

>

Accept

</button>

<button

onClick={()=>

handleStatusUpdate(
app._id,
"rejected"
)

}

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

export default Applications;