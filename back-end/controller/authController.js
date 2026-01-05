const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

let aray = [];
const authController = {
  registerUser: async (req, res) => {
    try {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(req.body.password, salt);

      const newUser = await new User({
        username: req.body.username,
        email: req.body.email,
        password: hash,
      });

      const user = await newUser.save();
      res.status(200).json(user);
    } catch (err) {
      res.status(500).json(err);
    }
  },

  loginUser: async (req, res) => {
    try {
      const user = await User.findOne({ username: req.body.username });
      if (!user) {
        res.status(404).json("Wrong username");
      }
      const validPassword = await bcrypt.compare(
        req.body.password,
        user.password
      );
      if (!validPassword) {
        res.status(404).json("Wrong Password");
      }
      if (user && validPassword) {
        const accessToken = jwt.sign(
          {
            id: user.id,
          },
          process.env.JWT_Key,
          { expiresIn: "365d" }
        );
        const refreshToken = jwt.sign(
          {
            id: user.id,
          },
          process.env.JWT_Refresh_Key,
          { expiresIn: "365d" }
        );
        res.cookie("refreshToken", refreshToken, {
          httpOnly: true,
          path: "/",
        });
        const { password, ...others } = user._doc;
        res.status(200).json({ ...others, accessToken });
      }
    } catch (err) {
      res.status(500).json(err);
    }
  },

  logoutUser: async (req, res) => {
    res.clearCookie("refreshToken");
    aray = aray.filter((token) => token !== req.cookies.refreshToken);
    res.status(200).json("logout");
  },
  requestRefreshToken: async (req, res) => {
    try {
      const refreshToken = req.cookies.refreshToken;
      if (!refreshToken) {
        return res.status(401).json("You're not authenticatedblablabla");
      }
      if (!aray.includes(refreshToken)) {
        return res.status(404).json("lỗi");
      }

      jwt.verify(refreshToken, process.env.JWT_REFRESH_Key, (err, user) => {
        if (err) {
          console.log(err);
          return res.status(403).json("Refresh token is not valid");
        }
        aray = aray.filter((token) => token !== refreshToken);

        const newaccessToken = jwt.sign(
          {
            id: user.id,
          },
          process.env.JWT_Key,
          { expiresIn: "365d" }
        );
        const newRefreshToken = jwt.sign(
          {
            id: user.id,
          },
          process.env.JWT_Refresh_Key,
          { expiresIn: "365d" }
        );
        aray.push(newRefreshToken);

        res.cookie("refreshToken", newRefreshToken, {
          httpOnly: true,
          secure: false,
          path: "/",
          sameSite: "strict",
        });

        res.status(200).json({ accessToken: newaccessToken });
      });
    } catch (error) {
      res.status(500).json(error.message);
    }
  },
};
module.exports = authController;
