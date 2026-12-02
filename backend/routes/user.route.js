const express = require("express");
const RouteUser = require("../controller/users.controller");
const {
  authentificationMiddleware,
} = require("../middleware/authentification.middleware");
const {
  passwordHashedMiddleware,
} = require("../middleware/passwordHashed.middleware");
const {
  ratelimiterMiddleware,
} = require("../middleware/ratelimiter.middleware");
const userRoute = express.Router();
const { loginAttemps } = require("../middleware/loginAttemps.middleware");

//Route d'authentification
userRoute.post("/register", passwordHashedMiddleware, RouteUser.Register);
userRoute.post("/login", ratelimiterMiddleware, loginAttemps, RouteUser.Login);

//Route des utilisateurs
// userRoute.get("/finduser");
userRoute.put(
  "/upgradeEmail",
  authentificationMiddleware,
  RouteUser.UpdateEmail
);
userRoute.put(
  "/upgradePassword",
  authentificationMiddleware,
  passwordHashedMiddleware,
  RouteUser.UpgradePassword_hashed
);
userRoute.delete("/delete", authentificationMiddleware, RouteUser.DeleteUser);

module.exports = { userRoute };
