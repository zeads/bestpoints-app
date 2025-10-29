// Untuk mengecek user itu author dari place, review atau bukan
import Place from "../models/Place.js";
import Review from "../models/Review.js";

export const isAuthorPlace = async (req, res, next) => {
  const { id } = req.params;
  let place = await Place.findById(id);

  if (!place.author.equals(req.user._id)) {
    req.flash("error_msg", "You are not allowed to do that!");
    return res.redirect(`/places/${id}`);
  }
  next();
};

export const isAuthorReview = async (req, res, next) => {
  const { id } = req.params;
  const { reviewId } = req.params;

  let review = await Review.findById(reviewId);

  if (!review.author.equals(req.user._id)) {
    req.flash("error_msg", "You are not allowed to do that!");
    return res.redirect(`/places/${id}`);
  }
  next();
};
