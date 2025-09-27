import fs from 'fs'
import path from 'path'

const __dirname = path.resolve()

const createHTMLTemplate = (htmlInjection) => `
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>HTTP server</title>
      </head>
      <body style="font-family: Arial, sans-serif;">
        <div style="width: min(100% - 40px, 992px); margin-inline: auto;">
          ${htmlInjection}
        </div>
      </body>
    </html>
  `

const rootHtmlTemplate = createHTMLTemplate('<h1>Hello from HTTP server</h1>')

const notFoundTemplate = createHTMLTemplate('<h1>404<br>Not Found</h1>')

let formTemplate = null

const loadFormTemplate = () => {
  try {
    const formTemplate = fs.readFileSync('./templates/form.html')

    return formTemplate
  } catch (error) {
    console.error(error)
  }
}

loadFormTemplate()

const generateTodosTemplate = () => {
  const todosHTML = todos.map(todo => `
    <div>
    <h2>${todo.title}</h2>
    <p>User ID: ${todo.userId}</p>
    <p>ID: ${todo.id}</p>
    <p>Completed: ${todo.completed ? 'Completed' : 'Not Completed'}</p>
    </div> 
    `).join('')

  const buttonHTML = `
    <button onclick="location.href='/form'" type='button'>Submit one more TODO</button>
    `

  return createHTMLTemplate(`${todosHTML}${buttonHTML}`)
}

const todos = [
  {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },
  {
    "userId": 1,
    "id": 2,
    "title": "quis ut nam facilis et officia qui",
    "completed": false
  },
  {
    "userId": 1,
    "id": 3,
    "title": "fugiat veniam minus",
    "completed": false
  },
  {
    "userId": 1,
    "id": 4,
    "title": "et porro tempora",
    "completed": true
  },
  {
    "userId": 1,
    "id": 5,
    "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
    "completed": false
  }
]

export { rootHtmlTemplate, todos, notFoundTemplate, loadFormTemplate, generateTodosTemplate }