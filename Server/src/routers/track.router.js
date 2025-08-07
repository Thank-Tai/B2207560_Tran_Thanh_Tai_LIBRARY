const express = require("express");
const TrackBookController = require("../controllers/track.controller");
const trackRouter = express.Router();
const { authenticate } = require("../midleware/authenticate");
const { authorize } = require("../midleware/authorize");

trackRouter.get("/",  TrackBookController.getRecords);
trackRouter.get(
  "/borrowed-book/:id",
  
  TrackBookController.getBorrowedRecord
);
trackRouter.get("/:id",  TrackBookController.getRecordByUserId);
trackRouter.post("/",  TrackBookController.postTrack);
trackRouter.put(
  "/confirm/:id",
  
  TrackBookController.confirmRecord
);
trackRouter.put(
  "/approved/:id",
  

  TrackBookController.approveRecord
);
trackRouter.put(
  "/returned/:id",
  

  TrackBookController.confirmReturn
);
// trackRouter.delete("/:id", TrackBookController.confirmReturn);
trackRouter.delete(
  "/cancel/:id",
  
  TrackBookController.cancelRecord
);

module.exports = trackRouter;
