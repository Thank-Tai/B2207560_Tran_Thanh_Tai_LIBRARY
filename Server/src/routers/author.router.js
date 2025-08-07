const express = require("express");
const { uploadImage } = require("../midleware/uploadImage");
const { authenticate } = require("../midleware/authenticate");
const { authorize } = require("../midleware/authorize");
const AuthorController = require("../controllers/author.controller");
const authorRouter = express.Router();

authorRouter.post(
  "/",



  AuthorController.createAuthor
);
authorRouter.get(
  "/",


  AuthorController.getAuthors
);
authorRouter.delete(
  "/:id",


  AuthorController.deleteAuthor
);
authorRouter.put(
  "/:id",


  AuthorController.putAuthor
);

module.exports = authorRouter;
