const issueInput = document.getElementById('issue')
const placeInput = document.getElementById('place')
const categorySelect = document.getElementById('category')
const addButton = document.getElementById('addApplication')
const listElement = document.getElementById('listApplication')
const issueError = document.getElementById('issueMessage')
const placeError = document.getElementById('placeMessage')
const categoryError = document.getElementById('categoryMessage')
const openFilter = document.getElementById('checkboxOpen')
const closeFilter = document.getElementById('checkboxClose')

const tickets = [
    { title: "Проектор не включается", room: "203", category: "Оборудование", done: false },
    { title: "Не закрывается окно", room: "105", category: "Аудитория", done: false },
    { title: "В коридоре не горит свет", room: "Коридор, 2-ой этаж", category: "Другое", done: true }
]

function resetForm() {
    issueInput.value = ''
    placeInput.value = ''
    categorySelect.value = 'notSelected'
}

function clearErrors() {
    issueError.textContent = ''
    placeError.textContent = ''
    categoryError.textContent = ''
}

function matchesFilter(item) {
    const onlyOpen = openFilter.checked
    const onlyClosed = closeFilter.checked

    if (!onlyOpen && !onlyClosed) return true
    if (onlyOpen && !onlyClosed) return item.done === false
    if (!onlyOpen && onlyClosed) return item.done === true
    return true
}

function createButton(label, className, onClick) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.textContent = label
    btn.className = className
    btn.addEventListener('click', onClick)
    return btn
}

function render() {
    listElement.innerHTML = ''
    resetForm()

    const visible = tickets.filter(matchesFilter)

    if (visible.length === 0) {
        listElement.append('Заявок пока нет')
        return
    }

    visible.forEach((item) => {
        const li = document.createElement('li')
        li.className = 'li'

        const actions = document.createElement('div')
        actions.className = 'buttons'

        const removeBtn = createButton('Удалить', 'buttonDelet3', () => {
            const idx = tickets.indexOf(item)
            if (idx !== -1) {
                tickets.splice(idx, 1)
                render()
            }
        })

        const completeBtn = createButton('Выполнить', 'buttonMake', () => {
            item.done = true
            render()
        })

        actions.append(completeBtn, removeBtn)

        const status = item.done ? 'Да' : 'Нет'
        li.append(`Причина: ${item.title}, Место: ${item.room}, Категория: ${item.category}, Выполнена: ${status}`, actions)

        listElement.append(li)
    })
}

addButton.addEventListener('click', () => {
    clearErrors()

    const title = issueInput.value.trim()
    const room = placeInput.value.trim()
    const category = categorySelect.value

    let valid = true

    if (title === '') {
        issueError.textContent = 'Введите причину'
        valid = false
    }
    if (room === '') {
        placeError.textContent = 'Введите место'
        valid = false
    }
    if (category === 'notSelected') {
        categoryError.textContent = 'Выберите категорию'
        valid = false
    }

    if (valid) {
        tickets.push({ title, room, category, done: false })
    }

    render()
})

openFilter.addEventListener('change', () => {
    if (openFilter.checked) closeFilter.checked = false
    render()
})

closeFilter.addEventListener('change', () => {
    if (closeFilter.checked) openFilter.checked = false
    render()
})

render()