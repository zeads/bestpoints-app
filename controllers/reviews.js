import Review from "../models/Review.js";
import Place from "../models/Place.js";

export const store = async (req, res) => {
  const review = new Review(req.body);
  review.author = req.user._id;
  await review.save();

  const place = await Place.findById(req.params.id);

  place.reviews.push(review);
  await place.save();

  req.flash("success_msg", "Successfully made a new post!");
  res.redirect(`/places/${place._id}`);
};

export const destroy = async (req, res) => {
  const { id, reviewId } = req.params;
  await Place.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success_msg", "Successfully deleted a post!");
  res.redirect(`/places/${id}`);
};
