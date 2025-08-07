const express = require("express");
const { authenticate } = require("../midleware/authenticate");
const { authorize } = require("../midleware/authorize");
const ReviewController = require("../controllers/review.controller");
const reviewRouter = express.Router();

reviewRouter.get("/user/:id", ReviewController.getReviewsByUser);
reviewRouter.get("/book/:id", ReviewController.getReviewsByBook);
reviewRouter.get("/", ReviewController.getReviews);
reviewRouter.post("/", ReviewController.createReview);
reviewRouter.delete("/:id", ReviewController.deleteReviewService);

module.exports = reviewRouter;
