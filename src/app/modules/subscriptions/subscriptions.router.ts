import express from "express";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";
import { SubscriptionController } from "./subscriptions.controller";
import validateRequest from "../../middlewares/validate-request";
import { SubscriptionValidation } from "./subscriptions.validator";

const router = express.Router();

router
  .route("/")
  .post(
    auth(Role.admin, Role.user),
    validateRequest(SubscriptionValidation.createSubscriptionZodSchema),
    SubscriptionController.insertSubscription
  )
  .get(auth(Role.admin), SubscriptionController.findSubscriptions);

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
