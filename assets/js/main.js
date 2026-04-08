document.addEventListener("DOMContentLoaded",()=>{

const btn=document.getElementById("btnColor");

if(btn){
  btn.addEventListener("click",()=>{
    document.body.classList.toggle("resaltado");
  });
}

});