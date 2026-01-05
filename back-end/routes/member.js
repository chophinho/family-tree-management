const router = require("express").Router();
const memberController = require("../controller/memberController");
const middlewareController = require("../controller/middlewareController");

router.post(
  "/:id/initializeFirstMember",
  memberController.initializeFirstMember
);

router.post("/:id/add/:memberId", memberController.addMember);

router.delete("/:id/delete/:memberId", memberController.deleteMember);

router.get("/:id/getAllMember", memberController.getAllMembers);
router.put("/:id/update/:memberId", memberController.updateMember);
router.get(
  "/relation/:userId/:memberId_1/:memberId_2",
  memberController.getRelationship
);

module.exports = router;
