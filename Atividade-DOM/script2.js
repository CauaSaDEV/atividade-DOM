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
function question8(){
    var texto = document.getElementsByClassName("bg");
    var cores = ["blue", "red"];
    
    for (var i = 0; i< texto.length;i++){
        if(texto[i].style.backgroundColor === cores[0]){
            texto[i].style.backgroundColor = cores[1];
        }else{
            texto[i].style.backgroundColor = cores[0];
        }
        
        }
}

function question9() {
    var form = document.getElementById("form3");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        var resultado = document.getElementById("resultado");
        

        var ul = document.createElement("ul");

        // transforma em array para usar forEach
        Array.from(form.elements).forEach(function(elemento) {
            if (elemento.type !== "submit") {
                var li = document.createElement("li");
                li.textContent = elemento.name + ": " + elemento.value;

                ul.appendChild(li);
            }
        });

        resultado.appendChild(ul);
    });
}