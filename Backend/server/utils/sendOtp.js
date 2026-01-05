import { google } from 'googleapis';

const sendOtp = async (to, otp) => {
  const oAuth2Client = new google.auth.OAuth2(
    process.env.GMAIL_CLIENT_ID,
    process.env.GMAIL_CLIENT_SECRET,
    process.env.GMAIL_REDIRECT_URI
  );

  oAuth2Client.setCredentials({
    refresh_token: process.env.GMAIL_REFRESH_TOKEN
  });

  const gmail = google.gmail({ version: 'v1', auth: oAuth2Client });

  const emailContent = `
To: ${to}
Subject: Email Verification OTP

Your OTP is ${otp}.
This OTP is valid for 5 minutes.
`;

  const encodedMessage = Buffer
    .from(emailContent)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: encodedMessage
    }
  });
};

export default sendOtp;
