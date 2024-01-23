const Service = require("./service")
const UserRepository = require("../repositories/user")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { EmailService } = require("./EmailService")
const { DataBaseError, EmailAlreadyTakenError, DataBaseValidationError, PasswordError, EmailNotFoundError, EmailVerificationError, EmailNotVerifiedError } = require("../helpers/errors")
//=================================================================================================================
class UserService extends Service {
  constructor() {
    super(new UserRepository());
    this.model = "User"
  }
  // Foncton service pour login **********************************************************************************************
  async login(mail, password) {
    try {
      const user = await this.repository.get_user_for_login(mail);
      const validate = await bcrypt.compare(password, user.password);

      if (!validate) {
        throw new PasswordError("Incorrect password");
      }

      if (!user.verified) {
        throw new EmailNotVerifiedError("Email not verified");
      } else {
        const jwt_token = jwt.sign({ id: user.id }, "password", {
          expiresIn: "1h"
        });
        return ({ validate: true, token: jwt_token });
      }
    } catch (error) {
      if (error instanceof EmailNotFoundError) {
        throw new EmailNotFoundError("Email not found");
      } else if (error instanceof EmailNotVerifiedError) {
        throw new EmailNotVerifiedError("Email not verified");
      } else if (error instanceof PasswordError) {
        throw new PasswordError("Incorrect password");
      }
      throw new DataBaseError(error.message);
    }
  }

  // Fonction inscription ==============================================================================
  async sign_up(body) {
    try {
        const user = await this.repository.find_by_email(body.email);
        if (user !== null) {
            throw new EmailAlreadyTakenError("EmailAlreadyTakenError");
        }

        const emailVerificationToken = crypto.randomBytes(20).toString('hex');
        body.emailVerificationToken = emailVerificationToken;

        const response = await this.repository.create(body);

        const verificationLink = `localhost:8081/api/user/verify/${emailVerificationToken}`;
        new EmailService().sendVerificationEmail(body.email, verificationLink, "Please click on the following link to verify your email", "Verification");

        return response;

    } catch (error) {
        if (error instanceof EmailAlreadyTakenError) {
            throw new EmailAlreadyTakenError("EmailAlreadyTakenError");
        }
        if (error instanceof DataBaseValidationError) {
            throw new DataBaseValidationError('Validation error. Please check the fields.');
        } else {
            throw new DataBaseError("Error occurred while adding to the database." + error.message);
        }
    }
}

  //******************************************************************************************************************** */
  async verify_user_service(token) {
    try {
      await this.repository.verify_user_by_token(token);
      return true;
    } catch (error) {
      throw new EmailVerificationError(error.message);
    }
  }
}

module.exports = UserService; 