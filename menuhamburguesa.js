const btnMenu = document.getElementById("btn-menu");
const listaMenu = document.getElementById("lista-menu");
const enlacesMenu = listaMenu.querySelectorAll("a");

btnMenu.addEventListener("click", () => {
  const estaAbierto = listaMenu.classList.toggle("activo");
  btnMenu.setAttribute("aria-expanded", estaAbierto);
  btnMenu.textContent = estaAbierto ? "✕" : "☰";
});

// Cierra el menú automáticamente al hacer clic en cualquier enlace en móvil
enlacesMenu.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    listaMenu.classList.remove("activo");
    btnMenu.setAttribute("aria-expanded", "false");
    btnMenu.textContent = "☰";
  });
});