const express =
require("express");

const router =
express.Router();

const {

registerForEvent,getMyRegistrations

}
=
require(
"../controllers/registrationController"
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
"participant"
),

registerForEvent

);

router.get(

"/my",

protect,

authorizeRoles(
"participant"
),

getMyRegistrations

);

module.exports = router;