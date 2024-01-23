class EmailNotFoundError extends Error {  
    constructor (message) {
        super(message);
        this.name = 'EmailNotFoundError'; // Définissez le nom personnalisé ici
    }
}

module.exports = EmailNotFoundError;
