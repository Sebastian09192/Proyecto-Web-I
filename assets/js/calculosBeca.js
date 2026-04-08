
const solicitudBeca = {
  personales:{},
  familiares:{},
  academicos:{},
  financieros:{}
};

const solicitudes = [];

let ayudasOtorgadas = [];

function cumpleCondicionAcademica(promedio){
  return promedio >= 8;
}

// Calcula ingreso por dependiente
function calcularIngresoPorDependiente(ingreso,dependientes){
  return ingreso / dependientes;
}

function determinarAyuda(valor){

  ayudasOtorgadas = [];

  if(valor >= 80000 && valor < 100000){
    ayudasOtorgadas.push("Matrícula","Carné");
  }

  else if(valor >= 40000 && valor < 80000){
    ayudasOtorgadas.push("Matrícula","Carné","Materias","Almuerzo");
  }

  else if(valor >= 0 && valor < 40000){
    ayudasOtorgadas.push("Matrícula","Carné","Materias","Almuerzo","Monto económico");
  }

  return ayudasOtorgadas;
}

document.getElementById("formBeca").addEventListener("submit",function(e){

  e.preventDefault();

  solicitudBeca.personales.nombre =
  document.getElementById("nombre").value;

  solicitudBeca.personales.identificacion =
  document.getElementById("identificacion").value;

  solicitudBeca.familiares.dependientes =
  document.getElementById("dependientes").value;

  const promedio =
  parseFloat(document.getElementById("promedio").value);

  solicitudBeca.academicos.promedio = promedio;

  const ingreso =
  parseFloat(document.getElementById("ingreso").value);

  const dependientes =
  parseInt(document.getElementById("dependientes").value);

  solicitudBeca.financieros.ingreso = ingreso;

  solicitudes.push({...solicitudBeca});

  const cumpleAcademica = cumpleCondicionAcademica(promedio);

  const ingresoDep =
  calcularIngresoPorDependiente(ingreso,dependientes);

  const cumpleEconomica =
  ingresoDep < 100000;

  const resultado =
  document.getElementById("resultado");

  if(cumpleAcademica && cumpleEconomica){

    const ayudas = determinarAyuda(ingresoDep);

    resultado.className="alert alert-success";
    resultado.classList.remove("d-none");

    resultado.innerHTML = `
    Estudiante: ${solicitudBeca.personales.nombre}<br>
    Promedio: ${promedio}<br>
    Ingreso por dependiente: ₡${ingresoDep.toFixed(2)}<br>
    Ayudas otorgadas: ${ayudas.join(", ")}
    `;

    resultado.style.fontWeight="bold";
    resultado.style.borderRadius="10px";

  }else{

    resultado.className="alert alert-danger";
    resultado.classList.remove("d-none");

    resultado.textContent=
    "No cumple con las condiciones para la beca.";

  }

});