import { noVacio } from "./helpers/validaciones.js";

const input = document.querySelector(".input");
const btn = document.querySelector(".btn");
const contenedor = document.querySelector(".mensajes")

input.addEventListener("keypress", () => {
    input.classList.remove("error");
})


btn.addEventListener("click", () => {

    if (noVacio(input)){
        const texto = input.value
        const mensaje = document.createElement("p")
        mensaje.textContent = input.value
        contenedor.append(mensaje)
    }

    input.value = "";
})
