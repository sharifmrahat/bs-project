import express from "express";
import { AuthRouter } from "../app/modules/auth/auth.router";
import { UserRouter } from "../app/modules/users/users.router";
import { PlanRouter } from "../app/modules/plans/plans.router";
import { SubscriptionRouter } from "../app/modules/subscriptions/subscriptions.router";
import { PaymentRouter } from "../app/modules/payments/payments.router";

const router = express.Router();

const routes = [
  { path: "/auth", module: AuthRouter },
  { path: "/users", module: UserRouter },
  { path: "/plans", module: PlanRouter },
  { path: "/subscriptions", module: SubscriptionRouter },
  { path: "/payments", module: PaymentRouter },
];

routes.forEach((route) => {
  router.use(route.path, route.module);
});

export const AppRouter = router;
