const nodemailer = require('nodemailer');

// Rate limiting store (in production, use Redis or database)
const rateLimitStore = new Map();

// Clean up old entries every 15 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, data] of rateLimitStore.entries()) {
    if (now - data.firstAttempt > 15 * 60 * 1000) {
      rateLimitStore.delete(key);
    }
  }
}, 15 * 60 * 1000);

// Rate limiting function
function checkRateLimit(ip) {
  const now = Date.now();
  const key = ip;
  
  if (!rateLimitStore.has(key)) {
    rateLimitStore.set(key, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: 4 };
  }
  
  const data = rateLimitStore.get(key);
  
  // Reset if 15 minutes have passed
  if (now - data.firstAttempt > 15 * 60 * 1000) {
    rateLimitStore.set(key, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: 4 };
  }
  
  // Check if limit exceeded
  if (data.count >= 5) {
    return { allowed: false, remaining: 0 };
  }
  
  // Increment count
  data.count++;
  rateLimitStore.set(key, data);
  
  return { allowed: true, remaining: 5 - data.count };
}

// Email transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Rate limiting
    const clientIP = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || 'unknown';
    const rateLimitResult = checkRateLimit(clientIP);
    
    if (!rateLimitResult.allowed) {
      return res.status(429).json({
        error: 'Zbyt wiele zgłoszeń z tego IP. Spróbuj ponownie za 15 minut.'
      });
    }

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

    // Map interest values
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

    // Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('Email not configured, form data:', { parentName, childName, phone, email, interestText });
      return res.json({
        success: true,
        message: 'Zgłoszenie zostało wysłane pomyślnie. Skontaktujemy się z Tobą w ciągu 24 godzin.'
      });
    }

    // Create transporter and send emails
    const transporter = createTransporter();
    
    // Staff notification email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL || 'strumyk@strumyk.lublin.pl',
      subject: `Nowe zgłoszenie: ${interestText} - ${parentName}`,
      html: emailContent,
      replyTo: email
    };

    await transporter.sendMail(mailOptions);

    // Parent confirmation email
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
    console.error('Error processing form:', error);
    res.status(500).json({
      error: 'Wystąpił błąd podczas wysyłania wiadomości. Spróbuj ponownie lub skontaktuj się telefonicznie.'
    });
  }
}