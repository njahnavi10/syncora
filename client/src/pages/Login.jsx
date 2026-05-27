import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Login(){

const navigate =
useNavigate();

const [formData,setFormData]=
useState({

email:"",
password:""

});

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

const response =
await API.post(

"/auth/login",

formData

);

localStorage.setItem(

"token",

response.data.token

);

localStorage.setItem(

"role",

response.data.user.role

);

const role =
response.data.user.role;

if(role==="organizer"){

navigate("/dashboard");

}

else if(role==="volunteer"){

navigate("/events");

}

else if(role==="participant"){

navigate(
"/participant-events"
);

}
else if(role==="sponsor"){

navigate(
"/sponsor-events"
);

}

}
catch(error){

alert(

error.response?.data?.message

);

}

};

return(

<div className="min-h-screen flex">

{/* LEFT SIDE */}

<div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 via-purple-700 to-pink-600 text-white flex-col justify-center px-16">

<h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">

Syncora

</h1>
<p className="mt-4 text-2xl">

The Unified Event Ecosystem

</p>

<p className="mt-8 text-lg text-gray-200 leading-8">

Connecting organizers,
volunteers, participants
and sponsors on one
intelligent platform.

</p>

<div className="mt-12 space-y-8">

<div>

<h3 className="text-2xl font-semibold">

📅 Create & Manage Events

</h3>

<p className="mt-2 text-gray-200">

Organizers can create,
manage and track events
efficiently.

</p>

</div>

<div>

<h3 className="text-2xl font-semibold">

🤝 Volunteer & Collaborate

</h3>

<p className="mt-2 text-gray-200">

Volunteers can discover
opportunities and apply
to meaningful events.

</p>

</div>

<div>

<h3 className="text-2xl font-semibold">

🎟 Participate & Grow

</h3>

<p className="mt-2 text-gray-200">

Participants can browse,
register and engage
seamlessly.

</p>

</div>

<div>

<h3 className="text-2xl font-semibold">

💼 Sponsors & Partnerships

</h3>

<p className="mt-2 text-gray-200">

Sponsors can discover
events, build partnerships
and maximize visibility.

</p>

</div>

</div>

</div>

{/* RIGHT SIDE */}

<div className="w-full lg:w-1/2 flex justify-center items-center bg-slate-950">

<div className="bg-slate-900 border border-slate-700 text-white shadow-2xl rounded-3xl p-10 w-[450px]">

<h2 className="text-5xl font-bold text-center">

Welcome Back

</h2>

<p className="text-center text-gray-500 mt-4">

Login to 

<span className="font-bold text-purple-600">

 Syncora

</span>

</p>

<form
onSubmit={handleSubmit}
className="space-y-6 mt-10"
>

<input

type="email"
name="email"
placeholder="Email"

value={formData.email}

onChange={handleChange}

className="w-full border p-4 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"

/>

<input

type="password"
name="password"
placeholder="Password"

value={formData.password}

onChange={handleChange}

className="w-full border p-4 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"

/>

<button

className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl hover:opacity-90 transition"

>

Login

</button>

</form>

<p className="text-center mt-8">

Don't have an account?

<Link

to="/register"

className="text-purple-600 font-bold ml-2"

>

Register

</Link>

</p>

</div>

</div>

</div>

);

}

export default Login;