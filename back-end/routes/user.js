const router = require("express").Router();
const middlewareController = require("../controller/middlewareController");
const userController = require("../controller/userController");

router.get(
  "/getAllUser",
  middlewareController.verifyToken,
  userController.getAllUser
);
router.delete(
  "/:id",
  middlewareController.verifyOwner,
  userController.deleteUser
);

module.exports = router;
