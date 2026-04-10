let text = document.getElementById("meuParagrafo");

console.log(text.innerHTML);

let h2 = document.getElementsByTagName("h2");
let contador = 0;

for( let i = 0; i < h2.length; i++){
    contador++;    
}
console.log("Tags H2 encontradas: " + contador);

var div = document.getElementById("1");
var paragrafos = div.getElementsByTagName("p");

var paragrafo2 = (paragrafos[1].innerHTML);

console.log(paragrafo2);

var destaque = document.getElementsByClassName("destaque");

for( let i = 0; i < destaque.length; i++){
    destaque[i].textContent = "Texto alterado";
}

var ul = document.querySelector("ul");
for (let i = 1; i<=5; i++){
var li = document.createElement("li");
    li.textContent = i;
    ul.appendChild(li);
}
