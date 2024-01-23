class EmailVerificationError extends Error {  
    constructor (message) {
        super(message);
        this.name = 'EmailVerificationError'; 
    }
}

module.exports = EmailVerificationError;
