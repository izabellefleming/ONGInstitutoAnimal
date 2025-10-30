document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formCadastro');
  if(!form) return;

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }

    alert("Cadastro enviado com sucesso (demo)!");
    form.reset();
  });
});
