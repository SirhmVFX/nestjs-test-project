export const WELCOME_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Vancore</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4;">
  <div style="background: linear-gradient(to right, #01042D, #A31EFF); padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
    <h1 style="color: white; margin: 0;">Welcome to Vancore 🚀</h1>
  </div>
  <div style="background-color: #ffffff; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p style="font-size: 16px;">Hi {name},</p>

    <p style="font-size: 16px;">
      Welcome aboard! 🎉 You're officially part of the Vancore community — a platform built to help you launch, run, and grow your business effortlessly.
    </p>

    <p style="font-size: 16px;">
      Vancore offers you everything you need to:
    </p>

    <ul style="font-size: 16px; line-height: 1.6; padding-left: 20px;">
      <li>🛍️ Create and customize your online store</li>
      <li>📦 Manage inventory and track product sales</li>
      <li>📈 Monitor growth with real-time analytics</li>
      <li>💬 Communicate easily with customers</li>
      <li>💳 Accept secure payments and track revenue</li>
      <li>📣 Promote your store on social media with one click</li>
    </ul>

    <p style="font-size: 16px;">
      Ready to explore? Click below to access your dashboard and get started:
    </p>

    <div style="text-align: center; margin: 30px 0;">
      <a href="{dashboardLink}" style="background-color: #5704E3; color: #ffffff; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">Go to Dashboard</a>
    </div>

    <p style="font-size: 16px;">
      We’re glad to have you with us. Here’s to building something amazing! 💼🚀
    </p>

    <p style="font-size: 16px;">Cheers,<br>The Vancore Team 💜</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>&copy; ${new Date().getFullYear()} Vancore. All rights reserved.</p>
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;
