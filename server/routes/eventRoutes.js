const express =
require("express");

const router =
express.Router();

const {

createEvent,
getAllEvents,
getMyEvents,
updateEvent,
deleteEvent

}
=
require(
"../controllers/eventController"
);

const {

protect,
authorizeRoles

}
=
require(
"../middleware/authMiddleware"
);

router.post(

"/",

protect,

authorizeRoles(
"organizer"
),

createEvent

);

router.get(

"/all",

getAllEvents

);

router.get(

"/my",

protect,

authorizeRoles(
"organizer"
),

getMyEvents

);

router.put(

"/:id",

protect,

authorizeRoles(
"organizer"
),

updateEvent

);

router.delete(

"/:id",

protect,

authorizeRoles(
"organizer"
),

deleteEvent

);

module.exports =
router;