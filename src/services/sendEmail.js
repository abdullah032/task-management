import nodemailer from "nodemailer";
import { config } from "../config/env.js";

export default async function sendEmail(recipientEmail, token, link) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: config.appEmail.email,
        pass: config.appEmail.password,
      },
    });

    const options = {
      from: config.appEmail.email,
      to: recipientEmail,
      subject: "Email verification - Task-management",
      html: `<a href="http://localhost:${config.port}${link}${token}">Click this link to verify</a>`,
    };

    const response = await transporter.sendMail(options);

    return response;
  } catch (error) {
    throw error;
  }
}
