import express from "express";
import session from "express-session";
import flash from "connect-flash";
// import ejs from "ejs";
import mongoose from "mongoose";

// path
import { dirname } from "path";
import { fileURLToPath } from "url";

import methodOverride from "method-override";
// Layout
import ejsMate from "ejs-mate";

// passport for authentication
import passport from "passport";
import LocalStrategy from "passport-local";
import User from "./models/User.js";

import placesRouter from "./routes/places.js";
import reviewsRouter from "./routes/reviews.js";
import authRouter from "./routes/auth.js";

import ExpressError from "./utils/ErrorHandler.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.use(express.static(__dirname + "/public"));

app.use(
  session({
    secret: "thisshouldbeabettersecret!",
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);

app.use(flash());
app.use(passport.initialize());
app.use(passport.session()); //harus dibawah session express
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.success_msg = req.flash("success_msg");
  res.locals.error_msg = req.flash("error_msg");
  next();
});

app.use("/", authRouter);
app.use("/places", placesRouter);
app.use("/places/:id/reviews", reviewsRouter);

mongoose.connect("mongodb://127.0.0.1:27017/bestpointsdb");
try {
  console.log("Database connected");
} catch (error) {
  console.log(error);
}

app.get("/", async (req, res) => {
  res.render("index");
});

// app.all("*", (req, res, next) => { // rute "*" tidak berfungsi untuk versi express ini
app.all(/.*/, (req, res, next) => {
  next(new ExpressError("Page Not Found", 404));
});

// render error di body
app.use((err, req, res, next) => {
  const { statusCode = 500 } = err;
  if (!err.message) err.message = "Something went wrong!";
  res.status(statusCode).render("error", { err });
});

app.listen(3000, () => {
  console.log("Server started on http://localhost:3000/");
});
