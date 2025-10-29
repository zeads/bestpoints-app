import Place from "../models/Place.js";
import fs from "fs";
import ExpressError from "../utils/ErrorHandler.js";
import { geometry } from "../utils/hereMaps.js";
import dotenv from "dotenv";

dotenv.config();

export const index = async (req, res) => {
  const places = await Place.find();
  const clusteringPlace = places.map((place) => {
    return {
      latitude: place.geometry.coordinates[1],
      longitude: place.geometry.coordinates[0],
    };
  });
  const clusteredPlace = JSON.stringify(clusteringPlace);
  res.render("places", { places, clusteredPlace });
};

export const create = (req, res) => {
  res.render("places/create");
};

export const store = async (req, res) => {
  const images = req.files.map((file) => ({
    url: file.path,
    filename: file.filename,
  }));

  const geoData = await geometry(req.body.location);

  const place = new Place(req.body);
  place.author = req.user._id;
  place.images = images;
  place.geometry = geoData;

  await place.save();

  req.flash("success_msg", "Successfully made a new place!");
  res.redirect(`/places`);
};

export const show = async (req, res) => {
  const apiKey = process.env.API_KEY;

  const place = await Place.findById(req.params.id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("author");
  res.render("places/show", { place, apiKey });
};

export const edit = async (req, res) => {
  const place = await Place.findById(req.params.id);
  res.render("places/edit", { place });
};

export const update = async (req, res) => {
  const geoData = await geometry(req.body.location);

  const place = await Place.findByIdAndUpdate(req.params.id, {
    ...req.body,
    geometry: geoData,
  });

  if (req.files && req.files.length > 0) {
    place.images.forEach((image) => {
      fs.unlink(image.url, (err) => new ExpressError(err));
    });

    const imgs = req.files.map((file) => ({
      url: file.path,
      filename: file.filename,
    }));
    place.images = imgs;
    await place.save();
  }

  req.flash("success_msg", "Successfully updated a new place!");
  res.redirect(`/places/${req.params.id}`);
};

export const destroy = async (req, res) => {
  const { id } = req.params;
  const place = await Place.findById(id);

  if (place.images.length > 0) {
    place.images.forEach((image) => {
      fs.unlink(image.url, (err) => new ExpressError(err));
    });
  }

  await Place.findByIdAndDelete(id);

  req.flash("success_msg", "Successfully deleted a new place!");
  res.redirect("/places");
};

export const destroyImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { images } = req.body;

    if (!images || images.length === 0) {
      req.flash("error_msg", "No image selected!");
      return res.redirect(`/places/${id}/edit`);
    }

    images.forEach((image) => {
      fs.unlinkSync(image);
    });

    await Place.findByIdAndUpdate(id, {
      $pull: { images: { url: { $in: images } } },
    });

    req.flash("success_msg", "Successfully deleted an image!");
    res.redirect(`/places/${id}/edit`);
  } catch (error) {
    req.flash("error_msg", "Failed to delete images");
    return res.redirect(`/places/${id}/edit`);
  }
};
