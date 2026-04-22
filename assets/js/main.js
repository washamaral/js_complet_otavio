const inputTarefa = document.querySelector('.input-tarefa')
const btnTarefa = document.querySelector('.btn-tarefa')
const tarefas = document.querySelector('.tarefas')

function criaLi(){
    const li = document.createElement('li')
    return li
}

// adiciona tarefa com tecla enter:
inputTarefa.addEventListener('keypress', function(e){
    if (e.keyCode === 13){
        if (!inputTarefa.value) return
        criaTarefa(inputTarefa.value)
    }
    
})

function limpaInput(){
    inputTarefa.value = ''
    inputTarefa.focus()
}

function criaBotaApagar(li){
    li.innerText += ' ' // estou adicionando espaço entre o texto que está lá e o botão.
    const botaoApagar = document.createElement('button')
    botaoApagar.innerText = 'X'
    botaoApagar.setAttribute('class', 'apagar')
    botaoApagar.setAttribute('title', 'Apagar esta tarefa')
    li.appendChild(botaoApagar)

}

function criaTarefa(textoInput){
    
    //essa variável tem o mesmo nome da função anterior, mas está em escopo diferente, portanto é outra variável.
    
    const li = criaLi() 
    li.innerText = textoInput
    tarefas.appendChild(li)
    limpaInput()
    criaBotaApagar(li)
    salvarTarefas()

}

btnTarefa.addEventListener('click', function(){
    if (!inputTarefa.value) return
    criaTarefa(inputTarefa.value)
})

document.addEventListener('click', function(e){
    const el = e.target

    if (el.classList.contains('apagar')){
        // console.log('apagar clicado') // identifica se o botão X para apagar foi clicado
        // console.log(el.parentElement) // identifica o pai deste elemento 
        el.parentElement.remove() // remove o pai deste elemento.     
        salvarTarefas()   
    }
})


function salvarTarefas(){
    const liTarefas = tarefas.querySelectorAll('li')
    const listaDeTarefas = []
    for (let tarefa of liTarefas){
        
        let tarefaTexto = tarefa.innerText
        tarefaTexto = tarefaTexto.replace(' X', '').trim()
        listaDeTarefas.push(tarefaTexto)
        
    }
    
    const tarefasJSON = JSON.stringify(listaDeTarefas)
    localStorage.setItem('tarefas', tarefasJSON)
}

function adicionaTarefasSalvas(){
    const tarefas = localStorage.getItem('tarefas')
    const listaDeTarefas = JSON.parse(tarefas)

    for (let tarefa of listaDeTarefas){
        criaTarefa(tarefa)
    }
    console.log(tarefas)
}

adicionaTarefasSalvas()

