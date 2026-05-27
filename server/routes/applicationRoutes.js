const express =
require("express");

const router =
express.Router();

const {

applyForEvent,getOrganizerApplications,updateApplicationStatus

}
=
require("../controllers/applicationController");

const {

protect,
authorizeRoles

}
=
require("../middleware/authMiddleware");


router.post(

"/apply/:eventId",

protect,

authorizeRoles(
"volunteer"
),

applyForEvent

);
router.get(

"/organizer",

protect,

authorizeRoles(
"organizer"
),

getOrganizerApplications

);

router.put(

"/:id",

protect,

authorizeRoles(
"organizer"
),

updateApplicationStatus

);
module.exports = router;