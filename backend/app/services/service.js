const { DataBaseError, EmailAlreadyTakenError, DataBaseValidationError,PasswordError, EmailNotFoundError } = require("../helpers/errors")

class Service {
    constructor(repository) {
        this.repository = repository
        this.model = "Modelo";
    }
    //*********************************************** find All service********************************* */

    async findAll(options = {}) {
        try {
            const data = await this.repository.findAll({
                attributes: { exclude: ["createdAt", "updatedAt"] }
            });
            if (!data) {
                throw new DataBaseError("Internal server error");
            }
            return data;
        } catch (error) {
            throw new DataBaseError("Error retrieving data");
        }
    }
    
    //*********************************************** create service    ********************************* */
    async create(body) {
        try {
            const data = await this.repository.create(body);
            return data;
        } catch (error) {
            if (error instanceof DataBaseValidationError) {
                throw new DataBaseValidationError("Validation error. Please check the fields.");
            } else {
                throw new DataBaseError("Error adding to the database.");
            }
        }
    }
}

module.exports = Service