const express =
require("express");

const router =
express.Router();

const {

createTask,
getTasks,
updateTask

}
=
require(
"../controllers/taskController"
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

createTask

);

router.get(

"/",

protect,

getTasks

);

router.put(

"/:id",

protect,

authorizeRoles(
"organizer"
),

updateTask

);

module.exports =
router;