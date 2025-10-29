import express from "express";
import * as AuthController from "../controllers/auth.js";
import { wrapAsync } from "../utils/wrapAsync.js";
import passport from "passport";

const router = express.Router();

// =============================================================
// router.get("/register", AuthController.registerForm);
// router.post("/register", wrapAsync(AuthController.register));
// ## diringkas ##
router
  .route("/register")
  .get(AuthController.registerForm)
  .post(wrapAsync(AuthController.register));

// =============================================================

// =============================================================
// router.get("/login", AuthController.loginForm);
// router.post(
//   "/login",
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: {
//       type: "error_msg",
//       message: "Invalid username or password",
//     },
//   }),
//   AuthController.login
// );
// ## diringkas ##
router
  .route("/login")
  .get(AuthController.loginForm)
  .post(
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: {
        type: "error_msg",
        message: "Invalid username or password",
      },
    }),
    AuthController.login
  );

// =============================================================

router.post("/logout", AuthController.logout);

export default router;
