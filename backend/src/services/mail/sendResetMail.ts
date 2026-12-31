import transporter from "./transporter";
import { BadRequest } from "../../errors";

const sendResetMail = async (recipientMail: string, resetUrl: string) => {
  const response = await transporter
    .sendMail({
      from: '"NoReply Student Affairs" <noreply@gmail.com>',
      to: recipientMail,
      subject: "Password reset request",
      text: `You requested a password reset.\n\nUse this link within 15 minutes to set a new password:\n${resetUrl}\n\nIf you did not request this, you can safely ignore this email.`,
      html: `
      <body style="font-family: sans-serif; text-align: center; padding: 24px;">
        <h2>Password Reset Request</h2>
        <p>You requested a password reset for ${recipientMail}.</p>
        <p style="margin: 24px 0;">
          <a href="${resetUrl}" style="background-color: #3081ed; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Reset Password
          </a>
        </p>
        <p>This link expires in 15 minutes and can only be used once.</p>
        <p>If you did not request this, you can safely ignore this email.</p>
      </body>
    `,
    })
    .then(() => {
      return { state: true, message: "Message sent successfully" };
    })
    .catch((err: Error) => {
      throw new BadRequest(err.message);
    });
  return response;
};

export default sendResetMail;
