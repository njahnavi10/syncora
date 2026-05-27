import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Register(){

const navigate =
useNavigate();

const [formData,setFormData] =
useState({

name:"",
email:"",
password:"",
role:"participant"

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

await API.post(

"/auth/register",

formData

);

alert(
"Registration Successful"
);

navigate("/login");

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

<div className="hidden lg:flex w-1/2 bg-gradient-to-br from-purple-700 via-blue-700 to-pink-600 text-white flex-col justify-center px-16">

<h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">

Syncora

</h1>

<p className="mt-4 text-2xl">

The Unified Event Ecosystem

</p>

<p className="mt-8 text-lg text-gray-200 leading-8">

Join a platform built for
event organizers, volunteers,
participants and sponsors.

</p>

<div className="mt-12 space-y-8">

<div>

<h3 className="text-2xl font-semibold">

📅 Organizers

</h3>

<p className="mt-2 text-gray-200">

Create, manage and track
events effortlessly.

</p>

</div>

<div>

<h3 className="text-2xl font-semibold">

🤝 Volunteers

</h3>

<p className="mt-2 text-gray-200">

Discover opportunities,
collaborate and build
your experience.

</p>

</div>

<div>

<h3 className="text-2xl font-semibold">

🎟 Participants

</h3>

<p className="mt-2 text-gray-200">

Register, network and
engage in exciting events.

</p>

</div>

<div>

<h3 className="text-2xl font-semibold">

💼 Sponsors

</h3>

<p className="mt-2 text-gray-200">

Connect with events and
build valuable partnerships.

</p>

</div>

</div>

</div>

{/* RIGHT SIDE */}

<div className="w-full lg:w-1/2 flex justify-center items-center bg-slate-950">

<div className="bg-slate-900 border border-slate-700 text-whiteshadow-2xl rounded-3xl p-10 w-[460px]">

<h2 className="text-5xl font-bold text-center">

Create Account

</h2>

<p className="text-center text-gray-500 mt-4">

Join 

<span className="font-bold text-purple-600">

 Syncora

</span>

 today

</p>

<form
onSubmit={handleSubmit}
className="space-y-6 mt-10"
>

<input

type="text"
name="name"
placeholder="Full Name"

value={formData.name}

onChange={handleChange}

className="w-full border p-4 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"

/>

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

<select

name="role"

value={formData.role}

onChange={handleChange}

className="
w-full
bg-slate-800
text-white
border
border-slate-300
p-4
rounded-xl
focus:outline-none
focus:ring-2
focus:ring-purple-500
"

>

<option value="organizer">

Organizer

</option>

<option value="volunteer">

Volunteer

</option>

<option value="participant">

Participant

</option>

<option value="sponsor">

Sponsor

</option>

</select>

<button

className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl hover:opacity-90 transition"

>

Create Account

</button>

</form>

<p className="text-center mt-8">

Already have an account?

<Link

to="/login"

className="text-purple-600 font-bold ml-2"

>

Login

</Link>

</p>

</div>

</div>

</div>

);

}

export default Register;