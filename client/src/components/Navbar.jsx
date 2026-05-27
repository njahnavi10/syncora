import {Link,useNavigate}
from "react-router-dom";

function Navbar(){

const navigate =
useNavigate();

const role =
localStorage.getItem(
"role"
);

const handleLogout=()=>{

localStorage.clear();

navigate("/login");

};

return(

<nav className="bg-slate-950 border-b border-slate-800 text-white px-8 py-4 flex justify-between">

<h1 className="text-2xl font-bold">

Syncora

</h1>

<div className="flex gap-6 items-center">

{
role==="organizer" && (

<>

<Link to="/dashboard">

Dashboard

</Link>

<Link to="/applications">

Applications

</Link>

<Link to="/tasks">

Kanban Board

</Link>
<Link to="/sponsor-requests">

Sponsor Requests

</Link>

</>

)
}

{
role==="volunteer" && (

<>

<Link to="/events">

Browse Events

</Link>

</>

)
}

{
role==="participant" && (

<>

<Link to="/participant-events">

Browse Events

</Link>

<Link to="/my-registrations">

My Registrations

</Link>

</>

)
}
{
role==="sponsor" && (

<>

<Link to="/sponsor-events">

Browse Events

</Link>

<Link to="/my-sponsorships">

My Requests

</Link>

</>

)
}

<button

onClick={handleLogout}

className="bg-red-500 px-4 py-2 rounded"

>

Logout

</button>

</div>

</nav>

);

}

export default Navbar;