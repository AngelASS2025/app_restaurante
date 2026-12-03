// App Restaurante - validación del login (solo front-end, para la clase)
document.getElementById("formLogin").addEventListener("submit", function (e) {
  e.preventDefault();

  const usuario = document.getElementById("usuario");
  const password = document.getElementById("password");
  const mensaje = document.getElementById("mensaje");

  // Limpia el mensaje anterior
  mensaje.classList.add("d-none");
  mensaje.classList.remove("alert-danger", "alert-success");

  // Validación: campos vacíos
  let valido = true;
  [usuario, password].forEach(function (campo) {
    if (!campo.value.trim()) {
      campo.classList.add("is-invalid");
      valido = false;
    } else {
      campo.classList.remove("is-invalid");
    }
  });

  if (!valido) {
    mensaje.textContent = "Completa el usuario y la contraseña.";
    mensaje.classList.remove("d-none");
    mensaje.classList.add("alert-danger");
    return;
  }

  // Credenciales de demostración
  if (usuario.value.trim() === "admin" && password.value === "admin123") {
    mensaje.textContent = "¡Bienvenido, admin! Acceso correcto.";
    mensaje.classList.remove("d-none");
    mensaje.classList.add("alert-success");
  } else {
    mensaje.textContent = "Usuario o contraseña incorrectos. Prueba con admin / admin123.";
    mensaje.classList.remove("d-none");
    mensaje.classList.add("alert-danger");
  }
});
