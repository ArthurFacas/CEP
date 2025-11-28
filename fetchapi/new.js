window.addEventListener("load", () => {
  document.getElementById("cep").value = localStorage.getItem("cep") || "";
  document.getElementById("logradouro").value = localStorage.getItem("logradouro") || "";
  document.getElementById("bairro").value = localStorage.getItem("bairro") || "";
  document.getElementById("cidade").value = localStorage.getItem("cidade") || "";
  document.getElementById("estado").value = localStorage.getItem("estado") || "";
  document.getElementById("numero").value = localStorage.getItem("numero") || "";

});

document.getElementById("numero").addEventListener("blur", (evento)=>{
   
    const nmr= evento.target;
    const sim= nmr.value;

    localStorage.setItem("numero", sim);



})



document.getElementById("cep").addEventListener("blur", (evento)=>{

 const elemento = evento.target;
 const cepinformado = elemento.value;

 if(!(cepinformado.length === 8 ))
    return;


 fetch(`https:\\viacep.com.br/ws/${cepinformado}/json/`)
  .then(response =>  response.json())
  .then( data => {

    if(!data.erro){
      document.getElementById("logradouro").value=data.logradouro;
      document.getElementById("bairro").value=data.bairro;
      document.getElementById("cidade").value=data.localidade;
      document.getElementById("estado").value=data.estado;

      // Salvar no localStorage
     localStorage.setItem("cep", cepinformado);
     localStorage.setItem("logradouro", data.logradouro);
     localStorage.setItem("bairro", data.bairro);
     localStorage.setItem("cidade", data.localidade);
     localStorage.setItem("estado", data.estado);
 
      


    }else{
        alert("cep não encontrado")
    }



  })
   .catch(error => console.error("erro ao buscar o cep",error));



})