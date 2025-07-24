import express from "express";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";
import validateRequest from "../../middlewares/validate-request";
import { PaymentValidation } from "./payments.validator";
import { PaymentController } from "./payments.controller";

const router = express.Router();

router
  .route("/")
  .post(
    auth(Role.admin, Role.user),
    validateRequest(PaymentValidation.createPaymentZodSchema),
    PaymentController.insertPayment
  )
  .get(auth(Role.admin), PaymentController.findPayments);

router
  .route("/:id")
  .get(auth(Role.admin, Role.user), PaymentController.findOnePayment)
  .patch(
    auth(Role.admin),
    validateRequest(PaymentValidation.updatePaymentZodSchema),
    PaymentController.updatePayment
  )
  .delete(auth(Role.admin), PaymentController.deletePayment);

export const PaymentRouter = router;
