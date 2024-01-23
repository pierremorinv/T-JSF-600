class DataBaseError extends Error {  
    constructor (message) {
        super(message);
        this.name = 'DataBaseError'; // Définissez le nom personnalisé ici
    }
}

module.exports = DataBaseError;
