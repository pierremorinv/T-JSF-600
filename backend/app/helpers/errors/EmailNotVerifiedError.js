class EmailNotVerifiedError extends Error {  
    constructor (message) {
        super(message);
        this.name = 'EmailNotVerifiedError'; 
    }
}

module.exports = EmailNotVerifiedError;
