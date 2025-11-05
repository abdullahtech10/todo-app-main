//lightmode
let lightmode = localStorage.getItem('lightmode')
const themeSwitch = document.querySelector('.theme')

const enableLightmode = ()=>{
    document.body.classList.add('lightmode')
    localStorage.setItem('lightmode', 'active')
}

const disabieLightmode = ()=>{
    document.body.classList.remove('lightmode')
    localStorage.setItem('lightmode', null)
}

if(lightmode === 'active'){
    enableLightmode()
}

themeSwitch.addEventListener('click', ()=>{
    lightmode = localStorage.getItem('lightmode')

    if(lightmode !== 'active'){
        enableLightmode()
    }else{
        disabieLightmode()
    }
})


//items 

const form = document.querySelector('form')
const inputCon = document.querySelector('.input-con')
const todoinput = document.querySelector('#todo')
const todoListCon = document.querySelector('.todo-list')
const section = document.querySelector('.todo')
const dragCon = document.querySelector('.drag-con p')

form.addEventListener('submit', (e)=>{
    e.preventDefault()


    const todo = form.elements.todo.value.trim()
    let hasError = false
    if(!todo){
        inputCon.classList.add('error')
        // console.log('error');
        
    }else{
        section.style.display = 'block'
        dragCon.style.display = 'block'
        inputCon.classList.remove('error')
        const todoItems = document.createElement('div')
        todoItems.classList.add('item')
        todoItems.setAttribute('draggable', 'true');
        todoItems.innerHTML = `
    
                <div class='item-con'>

                    <button class="check-circle"></button>
                    <p>${todo}</p>
                </div>
                <div>
                    <img src="/images/icon-cross.svg" alt="" class='cross'>

                </div>

            
        `

        todoListCon.appendChild(todoItems)
        todoinput.value = ''

        updateItemLeft()

        //reove item
        const btn = todoItems.querySelector('.cross')
        btn.addEventListener('click', (e)=>{
            const card = e.target.closest('.item')
            card.remove()
            updateItemLeft()
            // section.style.display = 'none'
        })

        //mark as completed
        const checkBtn = todoItems.querySelector('.check-circle')

        checkBtn.addEventListener('click', ()=>{
            checkBtn.classList.toggle('completed')
            todoItems.classList.toggle('completed')
            updateItemLeft()
        })

        //draggable
        const item = todoItems

        item.addEventListener('dragstart',()=>{
            item.classList.add('dragging')
        })
        
        item.addEventListener('dragend', ()=>{
            item.classList.remove('dragging')

        })
    }
})

const itemLeft  = document.querySelector('.item-left')
const allBtn  = document.querySelector('.all')
const activeBtn  = document.querySelector('.active-con')
const completeBtn  = document.querySelector('.complete')
const clearBtn  = document.querySelector('.clear')
const filterCon = document.querySelector('.filter-con')

function updateItemLeft(){
    const it = document.querySelectorAll('.item')
    const activeItem = document.querySelectorAll('.item:not(.completed)')
    itemLeft.textContent = activeItem.length

    if(it.length === 0){
        filterCon.style.display = 'none'
        dragCon.style.display = 'none'
        
    }else{
        filterCon.style.display = 'flex'
        dragCon.style.display = 'block'

    }
}

function showAll(){
    document.querySelectorAll('.item').forEach(i => {
        i.style.display = 'flex'
    })
}

function showActive(){
    document.querySelectorAll('.item').forEach(i => {
        i.style.display = i.classList.contains('completed') ? 'none' : 'flex'
    })
}

function showCompleted(){
    document.querySelectorAll('.item').forEach(i =>{
        i.style.display = i.classList.contains('completed') ? 'flex' : 'none'
    })
}

allBtn.addEventListener('click', ()=>{
    setActive(allBtn)
    showAll()
})

activeBtn.addEventListener('click', ()=>{
    setActive(activeBtn)
    showActive()
})

completeBtn.addEventListener('click', ()=>{
    setActive(completeBtn)
    showCompleted()
})

clearBtn.addEventListener('click', ()=>{
    document.querySelectorAll('.item.completed').forEach(i => i.remove())
    updateItemLeft()
})

//active filter
function setActive(activeEl){
    document.querySelectorAll('.filter p').forEach(p => p.classList.remove('active'))
    activeEl.classList.add('active')
}


todoListCon.addEventListener('dragover', (e)=>{
    e.preventDefault()
    const draggingItem = document.querySelector('.dragging')
    const afterElement = getDragAfterElement(todoListCon, e.clientY)

    if(afterElement === null){
        todoListCon.appendChild(draggingItem)
    }else{
        todoListCon.insertBefore(draggingItem, afterElement)
    }
})


function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.item:not(.dragging)')]

  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect()
    const offset = y - box.top - box.height / 2
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child }
    } else {
      return closest
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element
}


