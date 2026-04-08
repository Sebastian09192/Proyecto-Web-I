
function validarSeccion(seccion){

  const campos = seccion.querySelectorAll("input,select");

  let valido = true;
  let primerError = null;

  campos.forEach(campo=>{

    if(!campo.checkValidity()){

      campo.classList.add("is-invalid");
      valido = false;

      if(!primerError){
        primerError = campo;
      }

    }else{
      campo.classList.remove("is-invalid");
    }

  });

  if(primerError){
    primerError.focus();
  }

  return valido;

}



// ===== VALIDACIÓN EN TIEMPO REAL =====

document.addEventListener("DOMContentLoaded",()=>{

  const soloLetrasRegex = /[^A-Za-zÁÉÍÓÚáéíóúñÑ\s]/g;
  const soloNumerosRegex = /[^0-9]/g;

  const letrasCampos = [
    "nombre",
    "padre",
    "madre",
    "nacionalidad",
    "lugarNacimiento"
  ];

  const numerosCampos = [
    "telefono",
    "identificacion",
    "miembros",
    "dependientes",
    "ingreso"
  ];

  letrasCampos.forEach(id => {

    const campo = document.getElementById(id);

    if(!campo) return;

    campo.addEventListener("input",()=>{

      campo.value = campo.value.replace(soloLetrasRegex,"");
      campo.classList.remove("is-invalid");

    });

  });


  numerosCampos.forEach(id => {

    const campo = document.getElementById(id);

    if(!campo) return;

    campo.addEventListener("input",()=>{

      campo.value = campo.value.replace(soloNumerosRegex,"");
      campo.classList.remove("is-invalid");

    });

  });


  const correo = document.getElementById("correo");

  if(correo){

    correo.addEventListener("input",()=>{

      if(correo.checkValidity()){
        correo.classList.remove("is-invalid");
      }

    });

  }


  const selects = document.querySelectorAll("select");

  selects.forEach(select=>{

    select.addEventListener("change",()=>{

      if(select.value !== ""){
        select.classList.remove("is-invalid");
      }

    });

  });

});