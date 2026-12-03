import nodemailer from "nodemailer";

async function sendWelcomeEmail(email) {
    const testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });

    const info = await transporter.sendMail({
        from: '"Budget App" <welcome@budgetapp.example>',
        to: email,
        subject: "Velkommen til :)",
        text: "Tak fordi du har oprettet dig",
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
}

export default sendWelcomeEmail;