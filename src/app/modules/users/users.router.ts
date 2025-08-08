import express from "express";
import { UserController } from "./users.controller";
import { Role } from "@prisma/client";
import auth from "../../middlewares/auth";

const router = express.Router();

router.route("/").get(auth(Role.admin), UserController.findUsers);

router
  .route("/profile")
  .get(auth(Role.admin, Role.user), UserController.getMyProfile);

router
  .route("/:id")
  .get(auth(Role.admin), UserController.findOneUser)
  .patch(auth(Role.admin), UserController.updateUser)
  .delete(auth(Role.admin), UserController.deleteUser);

export const UserRouter = router;
