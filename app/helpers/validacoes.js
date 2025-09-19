let errors = {};

if (!req.body.nome) {
  errors.nome = "Nome é obrigatório";
}
if (!req.body.email || !req.body.email.includes("@")) {
  errors.email = "E-mail inválido";
}
if (!req.body.telefone) {
  errors.telefone = "Telefone é obrigatório";
}
if (!req.body.assunto) {
  errors.assunto = "Assunto é obrigatório";
}
if (!req.body.mensagem) {
  errors.mensagem = "Mensagem é obrigatória";
}
