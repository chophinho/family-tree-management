const jwt = require("jsonwebtoken");
const middlewareController = {
  verifyToken: (req, res, next) => {
    const token = req.headers.token;
    if (token) {
      const accessToken = token.split(" ")[1];
      jwt.verify(accessToken, process.env.JWT_Key, (err, user) => {
        if (err) return res.status(403).json("Token is not valid");

        // Add the user object to req.user for use in addMember
        req.user = user;
        next();
      });
    } else {
      return res.status(401).json("You are not authenticated2!");
    }
  },
  verifyOwner: (req, res, next) => {
    middlewareController.verifyToken(req, res, () => {
      if (req.user.id == req.params.id) {
        next();
      } else {
        res.status(403).json("You are not allowed to delete");
      }
    });
  },
};

module.exports = middlewareController;
