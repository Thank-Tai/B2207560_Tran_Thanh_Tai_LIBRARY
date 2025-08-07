const express = require("express");
const PublisherController = require("../controllers/publisher.controller");
const publisherRouter = express.Router();
const { uploadImage } = require("../midleware/uploadImage");
const { authenticate } = require("../midleware/authenticate");
const { authorize } = require("../midleware/authorize");

publisherRouter.post(
  "/",

  uploadImage("publisher"),
  PublisherController.createPublisher
);
publisherRouter.get(
  "/",

  PublisherController.getAllPublisher
);
publisherRouter.delete(
  "/:id",

  PublisherController.deletePublisher
);
publisherRouter.put(
  "/:id",

  PublisherController.putPublisher
);

module.exports = publisherRouter;
