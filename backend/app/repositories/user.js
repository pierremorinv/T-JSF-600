const Repository = require('./repository');
const { DataBaseError, EmailAlreadyTakenError, DataBaseValidationError, PasswordError, EmailNotFoundError, EmailVerificationError } = require("../helpers/errors")


const User = require("../database/models").User

class UserRepository extends Repository {
    constructor() {
        super(User);
    }
    //***************************************** login ************************************************** */
    // @fonction qui permet de trouver un user dans base de donné quand on veut se connecter il utuliser find by mail de repo
    async get_user_for_login(mail) {
        try {
            const user = await this.find_by_email(mail);

            if (!user) {
                throw new EmailNotFoundError('Email not found.');
            } else {
                return user.toJSON();
            }
        } catch (error) {
            if (error instanceof EmailNotFoundError) {
                throw new EmailNotFoundError('Email not found.');
            }
            throw new DataBaseError(error.message);
        }
    }
    //***************************************** verify ************************************************** */
    async verify_user_by_token(token) {
        try {
            const user = await this.model.findOne({ where: { emailVerificationToken: token } });

            if (user) {
                if (user.verified) {
                    throw new EmailVerificationError("User is already verified");
                }
                user.verified = true; // Update the verify field
                user.emailVerificationToken = null;
                await user.save(); // Save the modifications to the database
                return user; // Return the updated user
            } else {
                throw new EmailVerificationError("User not found"); // Handle the case where no user is found with the given token
            }
        } catch (error) {
            throw new EmailVerificationError(error.message);
        }
    }

}

module.exports = UserRepository