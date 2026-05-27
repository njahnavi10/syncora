import { Link }
from "react-router-dom";

function Home(){

return(

<div className="min-h-screen flex flex-col justify-center items-center bg-slate-950 text-white">

<h1 className="text-5xl font-bold mb-10">

Syncora-The Unified Event Ecosystem

</h1>

<div className="flex gap-6">

<Link

to="/login"

className="bg-blue-600 text-white px-6 py-3 rounded"

>

Login

</Link>

<Link

to="/register"

className="bg-green-600 text-white px-6 py-3 rounded"

>

Register

</Link>

<Link

to="/events"

className="bg-purple-600 text-white px-6 py-3 rounded"

>

Browse Events

</Link>

</div>

</div>

);

}

export default Home;