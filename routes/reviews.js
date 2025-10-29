import express from "express";
import * as ReviewController from "../controllers/reviews.js";
import { wrapAsync } from "../utils/wrapAsync.js";
import { isValidObjectId } from "../middlewares/isValidObjectId.js";
import { isAuth } from "../middlewares/isAuth.js";
import { isAuthorReview } from "../middlewares/isAuthor.js";
import { validateReview } from "../middlewares/validator.js";

const router = express.Router({ mergeParams: true });

router.post(
  "/",
  isAuth,
  isValidObjectId("/places"),
  validateReview,
  wrapAsync(ReviewController.store)
);

router.delete(
  "/:reviewId",
  isAuth,
  isAuthorReview,
  isValidObjectId("/places"),
  wrapAsync(ReviewController.destroy)
);

export default router;
