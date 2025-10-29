import express from "express";
import * as PlaceController from "../controllers/places.js";
import { wrapAsync } from "../utils/wrapAsync.js";
import { isValidObjectId } from "../middlewares/isValidObjectId.js";
import { isAuth } from "../middlewares/isAuth.js";
import { isAuthorPlace } from "../middlewares/isAuthor.js";
import { validatePlace } from "../middlewares/validator.js";
import upload from "../config/multer.js";

const router = express.Router();

// =============================================================
// router.get("/", wrapAsync(PlaceController.index));
// router.post("/", isAuth, validatePlace, wrapAsync(PlaceController.store));
// ## diringkas ##
router
  .route("/")
  .get(wrapAsync(PlaceController.index))
  .post(
    isAuth,
    upload.array("image", 5),
    validatePlace,
    wrapAsync(PlaceController.store)
  );

router.get("/create", isAuth, PlaceController.create);

// =============================================================

// =============================================================
// router.get("/:id", isValidObjectId("/places"), wrapAsync(PlaceController.show));
// router.put(
//   "/:id",
//   isAuth,
//   isAuthorPlace,
//   isValidObjectId("/places"),
//   wrapAsync(PlaceController.update)
// );
// router.delete(
//   "/:id",
//   isAuth,
//   isAuthorPlace,
//   isValidObjectId("/places"),
//   wrapAsync(PlaceController.destroy)
// );
// ## diringkas ##
router
  .route("/:id")
  .get(isValidObjectId("/places"), wrapAsync(PlaceController.show))
  .put(
    isAuth,
    isAuthorPlace,
    isValidObjectId("/places"),
    upload.array("image", 5),
    validatePlace,
    wrapAsync(PlaceController.update)
  )
  .delete(
    isAuth,
    isAuthorPlace,
    isValidObjectId("/places"),
    wrapAsync(PlaceController.destroy)
  );

// =============================================================

router.get(
  "/:id/edit",
  isAuth,
  isAuthorPlace,
  isValidObjectId("/places"),
  wrapAsync(PlaceController.edit)
);

router.delete(
  "/:id/images",
  isAuth,
  isAuthorPlace,
  isValidObjectId("/places"),
  wrapAsync(PlaceController.destroyImage)
);

export default router;
