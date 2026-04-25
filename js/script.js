const tasks = [
    { id: 1, name: 'Ir a la feria', completed: false },
    { id: 2, name: 'Ir a la feria', completed: false },
    { id: 3, name: 'Ir a la feria', completed: false }
]

const inputTask = document.querySelector('.input-task')
const addButton  = document.querySelector('.addButton')
const taskList = document.querySelector('.tasks')
const totalTask = document.getElementById('totalTasks')
const completedTasks = document.getElementById('doneTasks')

const createTask = (name) => {
    const lastTask = tasks[tasks.length - 1]
    
    return {
        id: lastTask ? lastTask.id +1: 1,
        name: name,
        completed: false
    }
}

const addTask = () => {
    const taskName = inputTask.value.trim()

    if (taskName === ''){
        alert("Escribe una tarea")
        return
    }

    const newTask = createTask(taskName)
    tasks.push(newTask)
    inputTask.value = ''
    renderTask()
}

const toogleTaskStatus = (id) => {
    const task = tasks.find(task => task.id === id)

    if(!task) return
    task.completed = !task.completed
    renderTask()
}

const deleteTask = (id) => {
    const taskIndex = tasks.findIndex(task => task.id === id)

    if(taskIndex === -1) return

    tasks.splice(taskIndex,1)
    renderTask()
}

const countCompleteTasks = () => tasks.filter(task => task.completed).length

const renderTask = () => {
    taskList.innerHTML = ''
    tasks.forEach( task =>{
        const taskItem = document.createElement('div')
        taskItem.classList.add('caja')

        taskItem.innerHTML = `
        <p>${task.id}</p>
        <p>${task.name}</p>
        <input type="checkbox" ${task.completed ? 'checked' : ''}>
        <i class="fa-solid fa-trash delete-icon"></i>
        `
        const checkbox = taskItem.querySelector('input[type="checkbox"]')
        const deleteIcon = taskItem.querySelector('.delete-icon')

        checkbox.addEventListener('change', () => toogleTaskStatus(task.id))
        deleteIcon.addEventListener('click', () => deleteTask(task.id))
        taskList.appendChild(taskItem)
    })

    totalTask.textContent = "Total: " +tasks.length

    completedTasks.textContent = "Realizadas: " +countCompleteTasks()
}

addButton.addEventListener('click', addTask)

renderTask()