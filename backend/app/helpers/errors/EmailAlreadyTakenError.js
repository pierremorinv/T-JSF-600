class EmailAlreadyTakenError extends Error {  
    constructor (message) {
        super(message);
        this.name = 'EmailAlreadyTakenError'; // Définissez le nom personnalisé ici
    }
}

module.exports = EmailAlreadyTakenError;
