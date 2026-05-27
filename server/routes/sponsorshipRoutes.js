const express =
require("express");

const router =
express.Router();

const {

requestSponsorship,
getOrganizerRequests,
updateSponsorStatus,
getMyRequests

}
=
require(
"../controllers/sponsorshipController"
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

"/:eventId",

protect,

authorizeRoles(
"sponsor"
),

requestSponsorship

);

router.get(

"/my",

protect,

authorizeRoles(
"sponsor"
),

getMyRequests

);

router.get(

"/organizer",

protect,

authorizeRoles(
"organizer"
),

getOrganizerRequests

);

router.put(

"/:id",

protect,

authorizeRoles(
"organizer"
),

updateSponsorStatus

);

module.exports =
router;