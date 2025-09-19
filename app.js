const express = require('express');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

app.set('view engine', 'ejs');
app.set('views', __dirname + '/app/views/pages');

app.use(express.static(__dirname + '/app/public'));

app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.render('contato', { errors: [], success: null });
});

app.post(
  '/',
  [
    body('nome').notEmpty().withMessage('Nome é obrigatório'),
    body('email').isEmail().withMessage('E-mail inválido'),
    body('telefone').notEmpty().withMessage('Telefone é obrigatório'),
    body('assunto').notEmpty().withMessage('Assunto é obrigatório'),
    body('mensagem').notEmpty().withMessage('Mensagem é obrigatória')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
  return res.render('contato', { errors: errors.mapped(), success: null });
}



    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const { nome, email, telefone, assunto, mensagem } = req.body;

    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: "rodrigo09franca@gmail.com", 
      subject: `Contato: ${assunto}`,
      html: `
        <h3>Nova mensagem do formulário</h3>
        <p><b>Nome:</b> ${nome}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Telefone:</b> ${telefone}</p>
        <p><b>Mensagem:</b><br>${mensagem}</p>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      res.render('contato', { errors: [], success: 'E-mail enviado com sucesso!' });
    } catch (err) {
      console.error(err);
      res.render('contato', { errors: [{ msg: 'Erro ao enviar e-mail' }], success: null });
    }
  }
);

app.listen(process.env.APP_PORT, () => {
  console.log(`Servidor rodando em http://localhost:${process.env.APP_PORT}`);
});
