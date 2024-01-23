const UserService = require('../services/UserService');
const { DataBaseError, EmailAlreadyTakenError, DataBaseValidationError, PasswordError, EmailNotFoundError, EmailVerificationError, EmailNotVerifiedError } = require("../helpers/errors")
const http = require("../helpers/http")
const {
  OK,
  CREATED,
  INTERNAL_SERVER_ERROR,
  NOT_FOUND,
  NO_CONTENT,
  BAD_REQUEST,
  UNAUTHORIZED,
  CONFLICT
} = require('../helpers/constants');

const UserController = module.exports;
// ***************************************************** Find all ****************************************************************
UserController.findAll = async (req, res) => {
  try {
    const users = await new UserService().findAll();
    return res.status(OK).json(http.response(users, OK, "Users found successfully"));
  } catch (error) {
    return res.status(NOT_FOUND).json(http.response("Failed to retrieve users", NOT_FOUND, "Users not found"));
  }
}
// ***************************************************** create route ****************************************************************
UserController.create = async (req, res) => {
  try {
    await new UserService().create(req.body);
    return res.status(CREATED).json(http.response("User created successfully"), CREATED, "Created");
  } catch (error) {
    if (error instanceof DataBaseValidationError) {
      return res.status(BAD_REQUEST).json(http.response("Invalid user data", BAD_REQUEST, 'User validation error'));
    } else {
      return res.status(BAD_REQUEST).json(http.response("Failed to create user", BAD_REQUEST, 'User not created'));
    }
  }
}
// ***************************************************** login ****************************************************************
UserController.login = async (req, res) => {
  try {
    const validation_response = await new UserService().login(req.body.email, req.body.password);

    if (validation_response.validate) {
      res.cookie("jwt", validation_response.token, {
        maxAge: 1 * 24 * 60 * 60,
        secure: process.env.NODE_ENV !== "development",
        httpOnly: true,
      })

      return res.status(OK).json(http.response(validation_response.token, OK, "Login accepted"))
    }
  } catch (error) {
    if (error instanceof EmailNotVerifiedError) {
      return res.status(UNAUTHORIZED).json(http.response("Unverified Email", UNAUTHORIZED, 'User not authorized to access'));
    }
    return res.status(UNAUTHORIZED).json(http.response("Incorrect Email or Password", UNAUTHORIZED, "Invalid Email or Password"));
  }
}
//** Sign up ****************************************************************************************************** */
UserController.sign_up = async (req, res) => {
  try {
    await new UserService().sign_up(req.body);
    return res.status(CREATED).json(http.response("User created with success"), CREATED, "Created");
  } catch (error) {
    console.log(error);
    if (error instanceof EmailAlreadyTakenError) {
      return res.status(CONFLICT).json(http.response(error.message, CONFLICT, 'User not created'));
    }
    if (error instanceof DataBaseValidationError) {
      return res.status(BAD_REQUEST).json(http.response(error.message, BAD_REQUEST, 'User not created'));
    }
    return res.status(BAD_REQUEST).json(http.response(error.message, BAD_REQUEST, 'User not created'));
  }
}
//******************************************************************************************** */
UserController.verify_user = async (req, res) => {
  try {
    const response = await new UserService().verify_user_service(req.params.token);

    if (response) {
      return res.status(OK).json(http.response("User verified", OK, "User verified"));
    } else {
      throw new EmailVerificationError("Verification error");
    }
  } catch (error) {
    if (error instanceof EmailVerificationError) {
      return res.status(BAD_REQUEST).json(http.response(error.message, BAD_REQUEST, 'User verification error'));
    }
    return res.status(BAD_REQUEST).json(http.response(error.message, BAD_REQUEST, 'User not verified'));
  }
}
