const { DataBaseError, EmailAlreadyTakenError, DataBaseValidationError, PasswordError, EmailNotFoundError } = require("../helpers/errors")
//**************************************************************************************************************** */
class Repository {
    constructor(model) {
        this.model = model;
    }
    //***************************************************************************************************** */
    //@Find all va me chercher tout les utilisateurs dans la base de donnée et me renvoyer si non il envoie une erreur 
    async findAll(options = {}) {
        try {
            return await this.model.findAll(options);
        } catch (error) {
            throw new DataBaseError(`Failed to retrieve data: ${error.message || 'Unknown error'}`);
        }
    }
    //***************************************************************************************************** */
    //@repo create qui permet la création d'un objet dans la base de donnée 
    async create(body) {
        try {
            const result = this.model.build(body);
            await result.validate();
            // If validation succeeds, then we save
            await result.save();
            return result;
        } catch (error) {
            if (error.name === 'SequelizeValidationError') {
                // It's a Sequelize validation error
                throw new DataBaseValidationError('Validation error. Please check the fields.' + error.message);
            } else {
                throw new DataBaseError('An error occurred during creation.');
            }
        }
    }
    //***************************************************************************************************** */
    //@fonction pour trouver un user a partir de son email va me servir dans la service login ainsi que la creation de compte pour voir si un utilisateur existe déjà
    async find_by_email(email) {
        try {
            const user = await this.model.findOne({ where: { email: email } });
            return user;
        } catch (error) {
            throw error; // Return the error as-is
        }
    }
}

module.exports = Repository