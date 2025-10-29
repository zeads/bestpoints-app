// Untuk mengecek apakah user sudah login
export const isAuth = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.flash("error_msg", "Please login first!");
    return res.redirect("/login");
  }
  next();
};
