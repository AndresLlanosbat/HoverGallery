// Agregamos interacción con las tarjetas
// Selecciona todos los elementos <li> que están dentro del contenedor con la clase "container"
document.querySelectorAll(".container li").forEach(card => { 
  
  // A cada tarjeta (card) le agregamos un evento de "click"
  card.addEventListener("click", () => {
    
    // Cuando el usuario hace click, aparece una alerta en pantalla
    // Muestra el texto que está dentro del <h2> de esa tarjeta en específico
    alert(`Has seleccionado: ${card.querySelector("h2").innerText}`);
  });
});
