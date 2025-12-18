const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'exemple@gmail.com',
    pass: 'yourpassword'
  }
});

const mailOptions = {
  from: 'ndongsinguy2001@gmail.com',
  to: 'ndongsinguy2001@gmail.com',
  subject: 'Test Node.js',
  text: 'Hello from Node.js'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});
