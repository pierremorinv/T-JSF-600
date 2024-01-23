const nodemailer = require("nodemailer");
const {EmailVerificationError} = require("../helpers/errors")

//@Class emailservice qui va me permettre de gérer tout les envoies des informations par email
class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASS,
            }
        })
    }

    sendVerificationEmail(to,link,text,subject){
        const mailOptions = {
            from : 'peakk.pperformance@gmail.com',
            to: to,
            subject : subject,
            text : `${text} : ${link}`
        }

        this.transporter.sendMail(mailOptions,(error,info) => {
            if(error){
                throw new EmailVerificationError(error.message)
            } else {
                console.log("Email sent")
            }
        })
    }
}

module.exports = {EmailService} ; 