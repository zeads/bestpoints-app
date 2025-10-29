// untuk cek format ID apakah telah sesuai dengan format ID yang ada di mongoDB
import mongoose from "mongoose";

export const isValidObjectId = (redirectUrl = "/") => {
  return async (req, res, next) => {
    const paramId = ["id", "placeId", "reviewId"].find(
      (param) => req.params[param]
    );

    if (!paramId) return next();

    const id = req.params[paramId];
    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error_msg", "Invalid ID / Data tidak ditemukan");
      return res.redirect(redirectUrl);
    }

    next();
  };
};
