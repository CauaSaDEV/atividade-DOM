function question3(){
    var form = document.getElementById("form1");

    form.addEventListener("submit", function(event){
       
        event.preventDefault();

        var nome = document.getElementById("nome").value;
        alert("O nome digitado foi: " + nome);
    });
}
function question6(){
    var form = document.getElementById("form2");

    form.addEventListener("submit", function(event){
        event.preventDefault();
        var nome = document.getElementById("nome2").value;
        var email = document.getElementById("email2").value;
        var telefone = document.getElementById("telefone2").value;

        if(nome === ""){
            alert("O campo nome está vazio.");
        }
        if(email === ""){
            alert("O campo email está vazio.");
        }
        if(telefone === ""){
            alert("O campo telefone está vazio.");
        }

    });
}