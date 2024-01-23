class PasswordError extends Error {  
    constructor (message) {
        super(message);
        this.name = 'PasswordError'; // Définissez le nom personnalisé ici
    }
}

module.exports = PasswordError;
