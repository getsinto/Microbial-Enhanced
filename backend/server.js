const express = require('express');
const cors = require('cors'); // Import cors
const { Resend } = require('resend');

// IMPORTANT: Your Resend API key and email addresses are read from environment variables.
// You MUST set these in your Namecheap Node.js application settings.
const resendApiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.RESEND_FROM_EMAIL;
const toEmail = process.env.RESEND_TO_EMAIL;

let resend;
if (resendApiKey) {
    resend = new Resend(resendApiKey);
}

const app = express();
// The port is also provided by the Namecheap environment.
const port = process.env.PORT || 3001; 

// Middleware
app.use(cors()); // Use cors middleware to allow requests
app.use(express.json()); // Parse incoming JSON data from the form

// Helper function to format currency
const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value || 0);
};

// Centralized check for configuration
const checkConfiguration = () => {
    if (!resend || !resendApiKey || !fromEmail || !toEmail) {
        console.error('SERVER CONFIGURATION ERROR: One or more environment variables are missing.');
        console.error(`RESEND_API_KEY set: ${!!resendApiKey}`);
        console.error(`RESEND_FROM_EMAIL set: ${!!fromEmail}`);
        console.error(`RESEND_TO_EMAIL set: ${!!toEmail}`);
        return false;
    }
    return true;
};

// Endpoint 0: Health Check
app.get('/api/status', (req, res) => {
  console.log('Health check endpoint hit.');
  res.status(200).json({ 
      status: 'ok', 
      message: 'Server is running.',
      env_loaded: {
          api_key: !!resendApiKey,
          from_email: !!fromEmail,
          to_email: !!toEmail
      }
  });
});

// Endpoint 1: Main Contact Form (Existing)
app.post('/api/send-email', async (req, res) => {
  console.log('Received request on /api/send-email with body:', req.body);

  if (!checkConfiguration()) {
    return res.status(500).json({ message: 'Server configuration error. Please check environment variables.' });
  }

  try {
    const { 
        email, 
        'full-name': name, 
        message, 
        company, 
        phone, 
        'primary-interest': interest, 
        location 
    } = req.body;

    console.log(`Sending email for: ${name} <${email}>`);

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New Contact Submission from ${name} at ${company}`,
      reply_to: email, 
      html: `
        <h1>New Contact Form Submission</h1>
        <p><strong>Name:</strong> ${name || 'Not provided'}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Email:</strong> ${email || 'Not provided'}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Location:</strong> ${location || 'Not provided'}</p>
        <p><strong>Primary Interest:</strong> ${interest || 'Not specified'}</p>
        <hr>
        <h3>Message:</h3>
        <p>${message || 'No message content.'}</p>
      `,
    });

    if (error) {
      console.error('Resend API error:', JSON.stringify(error, null, 2));
      return res.status(400).json({ message: `Error sending email: ${error.message}` });
    }

    console.log('Email sent successfully!', data);
    res.status(200).json({ message: 'Email sent successfully!' });

  } catch (exception) {
    console.error('FATAL ERROR in /api/send-email:', exception);
    res.status(500).json({ message: 'An unexpected server error occurred.', error: exception.message });
  }
});

// Endpoint 2: ROI Calculator Report
app.post('/api/send-roi-report', async (req, res) => {
    console.log('Received request on /api/send-roi-report with body:', req.body);

    if (!checkConfiguration()) {
        return res.status(500).json({ message: 'Server configuration error. Please check environment variables.' });
    }

    try {
        const { email, dailyProduction, oilPrice, opCost, estimatedROI, additionalAnnualRevenue, annualOpSavings, totalAnnualValue } = req.body;
        
        if (!email) {
            return res.status(400).json({ message: 'Email is required.' });
        }

        console.log(`Sending ROI report to: ${email}`);
        
        const { data, error } = await resend.emails.send({
            from: fromEmail,
            to: [email], // Send report to the user
            bcc: [toEmail], // Send a copy to admin
            subject: 'Your Personalized MEOR ROI Analysis from Microbial Innovations',
            html: `
                <h1>Your Estimated ROI Report</h1>
                <p>Thank you for using the Microbial Innovations ROI Calculator. Here are the results based on your inputs:</p>
                <h2>Your Inputs:</h2>
                <ul>
                    <li><strong>Current Daily Production:</strong> ${(dailyProduction || 0).toLocaleString()} bpd</li>
                    <li><strong>Current Oil Price:</strong> ${formatCurrency(oilPrice)}/barrel</li>
                    <li><strong>Operational Cost:</strong> ${formatCurrency(opCost)}/barrel</li>
                </ul>
                <hr>
                <h2>Estimated First-Year Results:</h2>
                <div style="font-size: 32px; font-weight: bold; color: #2ecc71;">${Math.round(estimatedROI || 0)}% Estimated ROI</div>
                <ul>
                    <li><strong>Additional Annual Revenue:</strong> ${formatCurrency(additionalAnnualRevenue)}</li>
                    <li><strong>Annual OPEX Savings:</strong> ${formatCurrency(annualOpSavings)}</li>
                    <li style="font-weight: bold;"><strong>Total Estimated Annual Value:</strong> ${formatCurrency(totalAnnualValue)}</li>
                </ul>
                <p>We've sent a copy of this to our team. An MEOR expert will be in touch shortly to discuss how we can make these numbers a reality for your operations.</p>
                <p><em>*Estimates are based on average results and an assumed annual treatment cost. Your actual results may vary.</em></p>
            `,
        });

        if (error) {
            console.error('Resend API error (ROI):', JSON.stringify(error, null, 2));
            return res.status(400).json({ message: `Error sending email report: ${error.message}` });
        }

        console.log('ROI Report sent successfully!', data);
        res.status(200).json({ message: 'Report sent successfully!' });
    } catch (exception) {
        console.error('FATAL ERROR in /api/send-roi-report:', exception);
        res.status(500).json({ message: 'An unexpected server error occurred.', error: exception.message });
    }
});

// Endpoint 3: Newsletter / Resource Subscriptions
app.post('/api/subscribe', async (req, res) => {
    console.log('Received request on /api/subscribe with body:', req.body);

    if (!checkConfiguration()) {
        return res.status(500).json({ message: 'Server configuration error. Please check environment variables.' });
    }

    try {
        const { email, source, resourceTitle } = req.body;
        
        if (!email) {
            return res.status(400).json({ message: 'Email is required.' });
        }

        console.log(`New subscription from ${source}: ${email}`);
        
        const { data, error } = await resend.emails.send({
            from: fromEmail,
            to: [toEmail], // Send notification to admin
            subject: `New Lead Captured: ${source}`,
            html: `
                <h1>New Lead Captured!</h1>
                <p>A new user has subscribed or requested a resource.</p>
                <ul>
                    <li><strong>Email:</strong> ${email}</li>
                    <li><strong>Source:</strong> ${source || 'Not specified'}</li>
                    ${resourceTitle ? `<li><strong>Requested Resource:</strong> ${resourceTitle}</li>` : ''}
                </ul>
            `,
        });

        if (error) {
            console.error('Resend API error (Subscribe):', JSON.stringify(error, null, 2));
            return res.status(400).json({ message: `Error processing subscription: ${error.message}` });
        }
        
        console.log('Subscription notification sent successfully!', data);
        res.status(200).json({ message: 'Subscription successful!' });
    } catch (exception) {
        console.error('FATAL ERROR in /api/subscribe:', exception);
        res.status(500).json({ message: 'An unexpected server error occurred.', error: exception.message });
    }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}.`);
  checkConfiguration();
});
