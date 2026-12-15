import { blogImage } from "@/lib/media";
import BlogImage from "@/components/BlogImage";
export const intro = (
  <>
    <p>
      This guide provides step-by-step instructions for setting up and using
      Nodemailer in a Node.js application with OAuth2 authentication using
      ClientID and ClientSecret, along with generating a refresh token using the
      OAuth 2.0 Playground.
    </p>
  </>
);
export const sections = [
  {
    id: "prerequisites",
    title: "Prerequisites",
    body: (
      <>
        <ul>
          <li>
            <a href="https://nodejs.org/">Node.js</a> installed on your machine.
          </li>
          <li>
            A Google account to generate OAuth2 credentials (ClientID and
            ClientSecret).
          </li>
          <li>
            Access to the{" "}
            <a href="https://console.developers.google.com/">
              Google API Console
            </a>{" "}
            to create OAuth2 credentials.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "getting-oauth2-credentials",
    title: "Getting OAuth2 Credentials",
    body: (
      <>
        <ol>
          <li>Go to the Google API Console:</li>
        </ol>
        <ul>
          <li>
            Navigate to the{" "}
            <a href="https://console.developers.google.com/">
              Google API Console
            </a>
            .
          </li>
          <li>Create a new project or select an existing one.</li>
        </ul>
        <p>2. Enable Gmail API:</p>
        <ul>
          <li>Go to the Library section.</li>
          <li>Search for Gmail API and enable it.</li>
        </ul>
        <p>3. Configure the OAuth Consent Screen:</p>
        <p>
          Before generating OAuth credentials, we need to configure the{" "}
          <strong>OAuth Consent Screen</strong> in Google Cloud.
        </p>
        <p>Follow these steps:</p>
        <p>
          Open the <strong>Google Cloud Console</strong>.
        </p>
        <ol>
          <li>
            Navigate to{" "}
            <strong>APIs &amp; Services → OAuth Consent Screen</strong>.
          </li>
          <li>
            Select the <strong>User Type</strong> (External is usually used for
            testing).
          </li>
          <li>
            Click <strong>Create</strong>.
          </li>
        </ol>
        <p>4. Create OAuth2 Credentials:</p>
        <ul>
          <li>Go to the Credentials section.</li>
          <li>Click on Create Credentials and choose OAuth 2.0 Client IDs.</li>
          <li>Set the application type to Web application.</li>
          <li>
            Under Authorized redirect URIs, add http://localhost and
            https://developers.google.com/oauthplayground (or your application’s
            URL).
          </li>
          <li>After creating, you’ll get your ClientID and ClientSecret.</li>
        </ul>
      </>
    ),
  },
  {
    id: "generating-the-refresh-token-using-oauth-2-0-playground",
    title: "Generating the Refresh Token Using OAuth 2.0 Playground",
    body: (
      <>
        <ol>
          <li>Access OAuth 2.0 Playground:</li>
        </ol>
        <ul>
          <li>
            Open the{" "}
            <a href="https://developers.google.com/oauthplayground">
              OAuth 2.0 Playground
            </a>{" "}
            in your web browser.
          </li>
        </ul>
        <p>2.Configure OAuth 2.0 Playground:</p>
        <ul>
          <li>In the top-right corner, click on the gear icon (settings).</li>
          <li>
            Under OAuth 2.0 endpoints, select Use your own OAuth credentials.
          </li>
          <li>
            Enter your ClientID and ClientSecret obtained from the Google
            Cloud Console.
          </li>
          <li>Set the Access type to Offline to obtain a refresh token.</li>
        </ul>
        <p>3. Select Scopes:</p>
        <p>
          In Step 1 on the left panel, select the appropriate scopes for your
          application. For Gmail, choose:
        </p>
        <pre>
          <code>{"https://mail.google.com/"}</code>
        </pre>
        <p>4. Authorize APIs:</p>
        <ul>
          <li>
            Click on Authorize APIs. You’ll be redirected to a Google login page
            to authorize the application.
          </li>
        </ul>
        <p>5. Exchange Authorization Code for Tokens:</p>
        <ul>
          <li>
            After authorizing, you’ll be redirected back to the OAuth
            Playground.
          </li>
          <li>
            Click on Exchange authorization code for tokens. This will generate
            an access token and a refresh token.
          </li>
        </ul>
        <p>6. Copy Refresh Token:</p>
        <ul>
          <li>
            Your refresh token will appear under the response for Step 2. Copy
            it and use it in your .env file.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "installation",
    title: "Installation",
    body: (
      <>
        <ol>
          <li>Initialize a Node.js Project:</li>
        </ol>
        <pre>
          <code>{"npm init -y"}</code>
        </pre>
        <p>2. Install Nodemailer:</p>
        <pre>
          <code>{"npm install nodemailer"}</code>
        </pre>
        <p>3. Install dotenv (for environment variables):</p>
        <pre>
          <code>{"npm install dotenv"}</code>
        </pre>
      </>
    ),
  },
  { id: "configuration", title: "Configuration", body: null },
  {
    id: "1-create-a-env-file",
    title: "1. Create a .env File",
    body: (
      <>
        <p>
          Create a .env file in the root of your project to securely store your
          OAuth2 credentials:
        </p>
        <pre>
          <code>
            {
              "CLIENT_ID=your-client-id\nCLIENT_SECRET=your-client-secret\nREFRESH_TOKEN=your-refresh-token\nEMAIL_USER=your-email@example.com"
            }
          </code>
        </pre>
        <p>
          Replace the placeholders with your actual OAuth2 credentials and the
          refresh token obtained from the OAuth 2.0 Playground.
        </p>
      </>
    ),
  },
  {
    id: "2-set-up-nodemailer-with-oauth2",
    title: "2. Set Up Nodemailer with OAuth2",
    body: (
      <>
        <p>
          Create a new file email.js and set up the Nodemailer transporter
          with OAuth2:
        </p>
        <pre>
          <code>
            {
              "require('dotenv').config();\nconst nodemailer = require('nodemailer');\n\nconst transporter = nodemailer.createTransport({\n  service: 'gmail',\n  auth: {\n    type: 'OAuth2',\n    user: process.env.EMAIL_USER,\n    clientId: process.env.CLIENT_ID,\n    clientSecret: process.env.CLIENT_SECRET,\n    refreshToken: process.env.REFRESH_TOKEN,\n  },\n});\n\n// Verify the connection configuration\ntransporter.verify((error, success) => {\n  if (error) {\n    console.error('Error connecting to email server:', error);\n  } else {\n    console.log('Email server is ready to send messages');\n  }\n});\n\nmodule.exports = transporter;"
            }
          </code>
        </pre>
      </>
    ),
  },
  {
    id: "3-create-a-function-to-send-emails",
    title: "3. Create a Function to Send Emails",
    body: (
      <>
        <p>In the same email.js file, add a function to send emails:</p>
        <pre>
          <code>
            {
              "// Function to send email\nconst sendEmail = async (to, subject, text, html) => {\n  try {\n    const info = await transporter.sendMail({\n      from: `\"Your Name\" <${process.env.EMAIL_USER}>`, // sender address\n      to, // list of receivers\n      subject, // Subject line\n      text, // plain text body\n      html, // html body\n    });\n\n    console.log('Message sent: %s', info.messageId);\n    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));\n  } catch (error) {\n    console.error('Error sending email:', error);\n  }\n};\n\nmodule.exports = sendEmail;"
            }
          </code>
        </pre>
      </>
    ),
  },
  {
    id: "4-use-the-email-function-in-your-application",
    title: "4. Use the Email Function in Your Application",
    body: (
      <>
        <p>
          In your main application file (e.g., app.js), import the sendEmail
          function and use it to send emails:
        </p>
        <pre>
          <code>
            {
              "const sendEmail = require('./email');\n\n// Example usage\nsendEmail(\n  'recipient@example.com',\n  'Test Email Subject',\n  'This is a test email sent with Nodemailer using OAuth2.',\n  '<p>This is a test email sent with <b>Nodemailer</b> using OAuth2.</p>'\n);"
            }
          </code>
        </pre>
        <figure>
          <BlogImage
            src={blogImage("nodemailer", "1.png")}
            alt="Email function call"
            width={1024}
            height={226}
            unoptimized
          />
        </figure>
      </>
    ),
  },
  {
    id: "running-the-application",
    title: "Running the Application",
    body: (
      <>
        <p>To send an email, simply run your Node.js application:</p>
        <pre>
          <code>{"node app.js"}</code>
        </pre>
        <p>
          If everything is configured correctly, you should see a message in
          your console indicating that the email was sent successfully.
        </p>
        <figure>
          <BlogImage
            src={blogImage("nodemailer", "2.png")}
            alt="Postman request and success response"
            width={1024}
            height={345}
            unoptimized
          />
          <figcaption>Tested in Postman</figcaption>
        </figure>
        <figure>
          <BlogImage
            src={blogImage("nodemailer", "3.png")}
            alt="Postman email test"
            width={1024}
            height={663}
            unoptimized
          />
          <figcaption>Successful Message</figcaption>
        </figure>
        <figure>
          <BlogImage
            src={blogImage("nodemailer", "4.png")}
            alt="Delivered test email in Gmail"
            width={785}
            height={431}
            unoptimized
          />
          <figcaption>
            Check the inbox of the email address you sent the message to.
          </figcaption>
        </figure>
      </>
    ),
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    body: (
      <>
        <ul>
          <li>
            Invalid Credentials Error: Ensure that your ClientID, ClientSecret,
            and RefreshToken are correct and match the Google account associated
            with EMAIL_USER.
          </li>
          <li>
            Email Not Sent: Check if the OAuth2 scopes include Gmail API access,
            and if the RefreshToken has the necessary permissions.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "references",
    title: "References",
    body: (
      <>
        <ul>
          <li>
            <a href="https://nodemailer.com/about/">Nodemailer Documentation</a>
          </li>
          <li>
            <a href="https://developers.google.com/identity/protocols/oauth2">
              Google OAuth2 Documentation
            </a>
          </li>
          <li>
            <a href="https://developers.google.com/oauthplayground">
              OAuth 2.0 Playground
            </a>
          </li>
        </ul>
      </>
    ),
  },
];
