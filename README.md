# 📘 Projeto: Lista de Tarefas

Este é um projeto simples de uma Lista de Tarefas (To-Do List) desenvolvido com:

- HTML
- CSS
- JavaScript puro (Vanilla JS)

O objetivo do projeto é praticar manipulação do DOM, eventos e organização básica de código front-end.

---

# 📂 Estrutura do Projeto

```
📁 projeto
 ├── index.html
 ├── 📁 css
 │     └── style.css
 └── 📁 js
       └── script.js
```

---

# 🧱 1️⃣ HTML – Estrutura da Página

O HTML é a estrutura da aplicação.

## 🔹 Cabeçalho

```html
<h1>Lista de Tarefas</h1>
```

Exibe o título da página.

---

## 🔹 Campo de entrada

```html
<input id="inputTarefa" type="text" placeholder="Digite sua tarefa">
```

- `id="inputTarefa"` permite que o JavaScript acesse o elemento.
- `placeholder` mostra um texto de ajuda dentro do campo.

---

## 🔹 Botão adicionar

```html
<button id="btn-add" type="button" class="btn-add">Adicionar</button>
```

- `id="btn-add"` é usado pelo JavaScript.
- `type="button"` evita comportamento padrão de envio de formulário.

---

## 🔹 Área onde as tarefas aparecem

```html
<main id="areaLista"></main>
```

O JavaScript insere dinamicamente as tarefas aqui dentro.

---

## 🔹 Script

```html
<script src="js/script.js" defer></script>
```

O `defer` garante que o JavaScript só será executado após o HTML carregar.

---

# ⚙️ 2️⃣ JavaScript – Lógica da Aplicação

O JavaScript controla o comportamento da lista.

---

## 🔹 Variáveis principais

```javascript
let contador = 0;
let input = document.getElementById('inputTarefa');
let btnAdd = document.getElementById('btn-add');
let main = document.getElementById('areaLista');
```

- `contador` cria IDs únicos para cada tarefa.
- `input` pega o campo de texto.
- `btnAdd` pega o botão.
- `main` pega a área onde as tarefas serão adicionadas.

---

# ➕ 3️⃣ Função addTarefa()

Responsável por criar uma nova tarefa.

### Passos:

1. Pega o valor digitado
2. Verifica se não está vazio
3. Incrementa o contador
4. Cria o HTML da tarefa
5. Insere na tela
6. Limpa o campo

Exemplo:

```javascript
let valorInput = input.value;
```

Validação:

```javascript
if (valorInput !== "")
```

Criação dinâmica com template string:

```javascript
let novoItem = `
<div id="${contador}" class="item">
```

Inserção na tela:

```javascript
main.innerHTML += novoItem;
```

---

# 🗑 4️⃣ Função deletar(id)

Remove a tarefa da tela:

```javascript
function deletar(id){
    var tarefa = document.getElementById(id);
    tarefa.remove();
}
```

---

# ✅ 5️⃣ Função marcarConcluida(id)

Permite marcar a tarefa como feita sem excluir.

```javascript
function marcarConcluida(id){
    let tarefa = document.getElementById(id);
    tarefa.classList.toggle("concluida");
}
```

`toggle()`:
- Se não existir a classe → adiciona
- Se já existir → remove

---

# 🎧 6️⃣ Eventos

## Clique no botão

```javascript
btnAdd.addEventListener("click", addTarefa);
```

Executa a função ao clicar.

---

## Pressionar Enter

```javascript
input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        event.preventDefault();
        addTarefa();
    }
});
```

Permite adicionar tarefa pressionando Enter.

---

# 🎨 7️⃣ CSS – Estilização

## 🔹 Reset básico

```css
* {
    margin: 0;
    padding: 0;
}
```

Remove estilos padrão do navegador.

---

## 🔹 Estilo das tarefas

```css
.item {
    background-color: white;
    border-radius: 8px;
}
```

Cada tarefa aparece como um bloco separado.

---

## 🔹 Botão deletar

```css
.delete {
    background-color: red;
}
```

Botão vermelho com efeito hover.

---

## 🔹 Classe de tarefa concluída

```css
.concluida {
    background-color: #d4edda;
}

.concluida .item-nome {
    text-decoration: line-through;
}
```

Quando marcada:

- Fundo verde claro
- Texto riscado

---

# 🧠 Conceitos Aprendidos

- Manipulação do DOM
- Eventos (click, keydown)
- Template strings
- Classes dinâmicas
- Organização de projeto
- Separação de responsabilidades (HTML, CSS, JS)

---

# 🚀 Melhorias Futuras

- Salvar tarefas no localStorage
- Adicionar animações
- Separar tarefas concluídas
- Refatorar para usar apenas addEventListener
- Criar versão usando framework (React, Vue, etc.)

