import express from "express";
import validateRequest from "../../middlewares/validate-request";
import { PlanValidation } from "./plans.validator";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";
import { PlanController } from "./plans.controller";

const router = express.Router();

router
  .route("/")
  .post(
    auth(Role.admin),
    validateRequest(PlanValidation.createPlanZodSchema),
    PlanController.insertPlan
  )
  .get(PlanController.findPlans);

router
  .route("/:id")
  .get(PlanController.findOnePlan)
  .patch(
    auth(Role.admin),
    validateRequest(PlanValidation.updatePlanZodSchema),
    PlanController.updatePlan
  )
  .delete(auth(Role.admin), PlanController.deletePlan);

export const PlanRouter = router;
