import nodemailer from "nodemailer";

const mailer = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: 465,
  secure: true,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export const MAIL_FROM = '"Gleitschirmjobs" <kontakt@gleitschirmjobs.de>';
export const ADMIN_MAIL = "kontakt@tobiaswust.de";

export default mailer;
