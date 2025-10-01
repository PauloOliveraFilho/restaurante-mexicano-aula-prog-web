function alertaReserva() {
    alert("Obrigado por escolher o Sabores do México! Entraremos em contato para confirmar sua reserva.");
  }
  
  function enviarFormulario(event) {
    event.preventDefault();
    alert("Mensagem enviada com sucesso! Responderemos em breve.");
    event.target.reset();
  }