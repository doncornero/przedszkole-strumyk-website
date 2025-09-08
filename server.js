const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// Rate limiting - max 5 form submissions per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: {
    error: 'Zbyt wiele zgłoszeń z tego IP. Spróbuj ponownie za 15 minut.'
  }
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/api/contact', limiter);

// Serve static files
app.use(express.static('.'));

// Email transporter configuration
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail', // You can change this to your email provider
    auth: {
      user: process.env.EMAIL_USER, // Your email
      pass: process.env.EMAIL_PASS  // Your email password or app password
    }
  });
};

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const {
      'parent-name': parentName,
      'child-name': childName,
      phone,
      'child-age': childAge,
      email,
      interest,
      message,
      newsletter
    } = req.body;

    // Validation
    if (!parentName || !childName || !phone || !childAge || !email || !interest) {
      return res.status(400).json({
        error: 'Wszystkie wymagane pola muszą być wypełnione'
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        error: 'Nieprawidłowy format adresu email'
      });
    }

    // Map interest values to readable names
    const interestMap = {
      'zlobek-juranda': 'Żłobek Juranda 7 (1-3 lata)',
      'przedszkole-juranda': 'Przedszkole Juranda 7 (3-6 lat)',
      'przedszkole-kiepury': 'Przedszkole Kiepury 5 (3-6 lat)'
    };

    const interestText = interestMap[interest] || interest;

    // Create email content
    const emailContent = `
<h2>Nowe zgłoszenie z formularza kontaktowego</h2>
<p><strong>Data:</strong> ${new Date().toLocaleString('pl-PL')}</p>

<h3>Informacje o rodzicu:</h3>
<p><strong>Imię i nazwisko:</strong> ${parentName}</p>
<p><strong>Telefon:</strong> ${phone}</p>
<p><strong>Email:</strong> ${email}</p>

<h3>Informacje o dziecku:</h3>
<p><strong>Imię dziecka:</strong> ${childName}</p>
<p><strong>Wiek dziecka:</strong> ${childAge}</p>
<p><strong>Interesuje się:</strong> ${interestText}</p>

${message ? `<h3>Dodatkowe pytania:</h3><p>${message}</p>` : ''}

<h3>Marketing:</h3>
<p><strong>Newsletter:</strong> ${newsletter ? 'Tak' : 'Nie'}</p>

<hr>
<p><em>Wiadomość wysłana automatycznie z formularza na stronie przedszkole-strumyk.pl</em></p>
    `.trim();

    // Email configuration
    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL || 'strumyk@strumyk.lublin.pl',
      subject: `Nowe zgłoszenie: ${interestText} - ${parentName}`,
      html: emailContent,
      replyTo: email
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Send confirmation email to parent
    const confirmationContent = `
<h2>Dziękujemy za kontakt!</h2>
<p>Witaj ${parentName},</p>

<p>Otrzymaliśmy Twoje zgłoszenie dotyczące <strong>${interestText}</strong> dla ${childName}.</p>

<p>Skontaktujemy się z Tobą w ciągu 24 godzin w dni robocze pod numerem telefonu: <strong>${phone}</strong></p>

<h3>Twoje zgłoszenie:</h3>
<p><strong>Imię dziecka:</strong> ${childName}</p>
<p><strong>Wiek:</strong> ${childAge}</p>
<p><strong>Interesuje Cię:</strong> ${interestText}</p>

<p>W razie pilnych pytań możesz zadzwonić do nas pod numer: <strong>691 866 474</strong></p>

<p>Z pozdrowieniami,<br>
Zespół Przedszkola Strumyk</p>

<hr>
<p><em>ul. Juranda 7, 20-629 Lublin | ul. Jana Kiepury 5, 20-838 Lublin</em></p>
<p><em>Tel: 691 866 474 | Email: strumyk@strumyk.lublin.pl</em></p>
    `.trim();

    const confirmationOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Potwierdzenie zgłoszenia - Przedszkole Strumyk',
      html: confirmationContent
    };

    await transporter.sendMail(confirmationOptions);

    res.json({
      success: true,
      message: 'Zgłoszenie zostało wysłane pomyślnie. Skontaktujemy się z Tobą w ciągu 24 godzin.'
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      error: 'Wystąpił błąd podczas wysyłania wiadomości. Spróbuj ponownie lub skontaktuj się telefonicznie.'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve index.html for the root route
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Contact form available at: http://localhost:${PORT}/api/contact`);
});