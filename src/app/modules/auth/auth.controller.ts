import catchAsync from "../../../shared/catch-async";
import responseData from "../../../shared/response";
import { AuthService } from "./auth.service";

const signup = catchAsync(async (req, res) => {
  const user = req.body;

  const result = await AuthService.signUp(user);

  return responseData(
    {
      result,
      message: "User singed up successfully!",
    },
    res
  );
});

const login = catchAsync(async (req, res) => {
  const userCredential = req.body;

  const result = await AuthService.login(userCredential);

  return responseData(
    {
      message: "User logged in successfully!",
      token: result,
    },
    res
  );
});

export const AuthController = {
  signup,
  login,
};
