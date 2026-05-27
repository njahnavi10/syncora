import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import BrowseEvents from "./pages/BrowseEvents";
import Applications from "./pages/Applications";
import ParticipantEvents from "./pages/ParticipantEvents";
import MyRegistrations from "./pages/MyRegistrations";
import SponsorEvents from "./pages/SponsorEvents";
import ProtectedRoute from "./components/ProtectedRoute";
import SponsorRequests from "./pages/SponsorRequests";
import MySponsorships from "./pages/MySponsorships";
import TaskBoard from "./pages/TaskBoard";

function App(){

return(

<BrowserRouter>

<Routes>

<Route
path="/"
element={<Home/>}
/>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="/register"
element={<Register/>}
/>

<Route

path="/dashboard"

element={

<ProtectedRoute
allowedRole="organizer"
>

<Dashboard/>

</ProtectedRoute>

}

/>

<Route

path="/applications"

element={

<ProtectedRoute
allowedRole="organizer"
>

<Applications/>

</ProtectedRoute>

}

/>

<Route

path="/events"

element={

<ProtectedRoute
allowedRole="volunteer"
>

<BrowseEvents/>

</ProtectedRoute>

}

/>

<Route

path="/participant-events"

element={

<ProtectedRoute
allowedRole="participant"
>

<ParticipantEvents/>

</ProtectedRoute>

}

/>

<Route

path="/my-registrations"

element={

<ProtectedRoute
allowedRole="participant"
>

<MyRegistrations/>

</ProtectedRoute>

}

/>
<Route

path="/sponsor-events"

element={

<ProtectedRoute
allowedRole="sponsor"
>

<SponsorEvents/>

</ProtectedRoute>

}

/>
<Route

path="/sponsor-requests"

element={

<ProtectedRoute
allowedRole="organizer"
>

<SponsorRequests/>

</ProtectedRoute>

}

/>
<Route

path="/my-sponsorships"

element={

<ProtectedRoute
allowedRole="sponsor"
>

<MySponsorships/>

</ProtectedRoute>

}

/>

<Route

path="/tasks"

element={

<ProtectedRoute
allowedRole="organizer"
>

<TaskBoard/>

</ProtectedRoute>

}

/>

</Routes>

</BrowserRouter>

);

}

export default App;