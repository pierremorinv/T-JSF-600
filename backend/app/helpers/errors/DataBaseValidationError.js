class DataBaseValidationError extends Error {  
    constructor (message) {
        super(message);
        this.name = 'DataBaseValidationError'; // Définissez le nom personnalisé ici
    }
}

module.exports = DataBaseValidationError;
