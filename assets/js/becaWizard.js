document.addEventListener("DOMContentLoaded",()=>{

const pasos = document.querySelectorAll(".paso");
const barra = document.getElementById("barraProgreso");

let pasoActual = 0;

function mostrarPaso(i){

  pasos.forEach(p=>p.classList.remove("activo"));
  pasos[i].classList.add("activo");

  actualizarBarra(i);
}

function actualizarBarra(paso){

  const porcentaje = ((paso + 1) / pasos.length) * 100;

  barra.style.width = porcentaje + "%";
  barra.textContent = `Paso ${paso+1} de ${pasos.length}`;
}

mostrarPaso(pasoActual);

document.getElementById("btnPaso1").addEventListener("click",()=>{
  if(validarSeccion(pasos[0])){
    pasoActual=1;
    mostrarPaso(pasoActual);
  }
});

document.getElementById("btnPaso2").addEventListener("click",()=>{
  if(validarSeccion(pasos[1])){
    pasoActual=2;
    mostrarPaso(pasoActual);
  }
});

document.getElementById("btnPaso3").addEventListener("click",()=>{
  if(validarSeccion(pasos[2])){
    pasoActual=3;
    mostrarPaso(pasoActual);
  }
});

document.getElementById("volver1").addEventListener("click",()=>{
  pasoActual=0;
  mostrarPaso(pasoActual);
});

document.getElementById("volver2").addEventListener("click",()=>{
  pasoActual=1;
  mostrarPaso(pasoActual);
});

document.getElementById("volver3").addEventListener("click",()=>{
  pasoActual=2;
  mostrarPaso(pasoActual);
});

});