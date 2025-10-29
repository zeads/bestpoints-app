import User from "../models/User.js";

export const registerForm = (req, res) => {
  res.render("auth/register");
};

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = new User({ username, email });
    const registeredUser = await User.register(user, password);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success_msg", "Successfully registered and logged in!");
      res.redirect("/places");
    });
  } catch (error) {
    req.flash("error_msg", error.message);
    res.redirect("/register");
  }
};

export const loginForm = (req, res) => {
  res.render("auth/login");
};
export const login = (req, res) => {
  req.flash("success_msg", "Successfully logged in!");
  res.redirect("/places");
};

export const logout = (req, res) => {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    req.flash("success_msg", "Successfully logged out!");
    res.redirect("/login");
  });
};
