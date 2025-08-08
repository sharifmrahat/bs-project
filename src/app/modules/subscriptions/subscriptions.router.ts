import express from "express";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";
import { SubscriptionController } from "./subscriptions.controller";
import validateRequest from "../../middlewares/validate-request";
import { SubscriptionValidation } from "./subscriptions.validator";

const router = express.Router();

router
  .route("/")
  .get(auth(Role.admin), SubscriptionController.findSubscriptions);

router
  .route("/subscribe/:id")
  .post(auth(Role.user), SubscriptionController.insertSubscription);

router
  .route("/:id")
  .get(auth(Role.admin), SubscriptionController.findOneSubscription)
  .patch(
    auth(Role.admin),
    validateRequest(SubscriptionValidation.updateSubscriptionZodSchema),
    SubscriptionController.updateSubscription
  )
  .delete(auth(Role.admin), SubscriptionController.deleteSubscription);

export const SubscriptionRouter = router;
