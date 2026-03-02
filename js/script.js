let contador = 0;
let input = document.getElementById('inputTarefa');
let btnAdd = document.getElementById('btn-add');
let main = document.getElementById('areaLista');

function addTarefa(){
    let valorInput = input.value;

    if((valorInput !== "") && (valorInput !== null) && (valorInput !== undefined)){
        
        ++contador;

        let novoItem = ` <div id="${contador}" class="item">
            <div onclick="marcarTarefa(${contador})" class="item-icone">
               <label>
                  <input type="checkbox" onclick="marcarConcluida(${contador})">
               </label>
            </div>
            <div onclick="marcarTarefa(${contador})" class="item-nome">
              ${valorInput}
            </div>
            <div class="item-botao">
                <button onclick="deletar(${contador})" class="delete">Deletar</button>
            </div>
        </div>`;

        main.innerHTML += novoItem;

        input.value ="";
        input.focus();
    }
}

function deletar(id){
    let tarefa = document.getElementById(id);
    let nomeTarefa = tarefa.querySelector(".item-nome").textContent;

    let confirmar = confirm(`Tem certeza que deseja excluir esta tarefa? "${nomeTarefa}"`);

    if(confirmar){
        tarefa.remove();
    }
}

btnAdd.addEventListener("click", addTarefa);
input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        event.preventDefault();
        addTarefa();
    }
});

function marcarConcluida(id){
    let tarefa = document.getElementById(id);
    tarefa.classList.toggle("concluida");
}

let btnSave = document.getElementById("btn-save");
btnSave.addEventListener("click", function(){
    window.print();
});