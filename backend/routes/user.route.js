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
const { loginAttemps } = require("../middleware/loginAttemps.middleware");
const validate = require("../middleware/validate.middleware");
const { registerSchema } = require("../validator/auth.schema");

const userRoute = express.Router();

//Route d'authentification
userRoute.post(
  "/register",
  validate(registerSchema),
  passwordHashedMiddleware,
  RouteUser.Register
);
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
