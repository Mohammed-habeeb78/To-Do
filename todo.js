const form=document.getElementById('form');
const input=document.getElementById('input');
const todosUL = document.getElementById('todos');

const todos =JSON.parse(localStorage.getItem('tools'))

if(todos){
    todos.forEach(todo=>addtodos(todo));
}



form.addEventListener('submit',(e)=>{
    e.preventDefault();

    addtodos();
})

function addtodos(todo){
    let todoText=input.value;

    if(todo){
        todoText=todo.text;
    }

    if(todoText){
        const todoEl=document.createElement('li');
        if(todo && todoText.completed){
            todoEl.classList.add('completed');
        }
        todoEl.innerText=todoText;

        todoEl.addEventListener('click',()=>{
            todoEl.classList.toggle('completed')
            updateLs();
        })

        todoEl.addEventListener('contextmenu',(e)=>{
            e.preventDefault();
            todoEl.remove();
            updateLs();
        })

        todosUL.appendChild(todoEl);

        input.value=''
        updateLs();
    }
}

function updateLs(){
    todosEl=document.querySelectorAll('li');
     const todos=[]

     todosEl.forEach(todoEl=>{
        todos.push({
            text:todoEl.innerText,
            completed:todoEl.classList.contains('completed')
        })
     })   
     localStorage.setItem('todos',JSON.stringify(todos));
}
