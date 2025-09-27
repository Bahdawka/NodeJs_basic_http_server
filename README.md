# HTTP Server / HTTP Сервер

## English

### Description
A simple HTTP server built with Node.js that handles various types of requests including HTML, JSON, plain text, and form submissions. The server manages a todo list and provides both GET and POST endpoints.

### Installation and Running
1. Make sure you have Node.js installed on your system
2. Navigate to the project directory:
3. Run the server:
   ```bash
   node index.mjs
   ```
4. The server will start on `http://localhost:3000`

#### GET Routes

**1. Root Route - `/`**
- **Method**: GET
- **Description**: Returns HTML page with welcome message
- **Response Type**: text/html
- **Example Request**:
  ```bash
  curl http://localhost:3000/
  ```
- **Example Response**:
  ```html
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>HTTP server</title>
    </head>
    <body>
      <h1>Hello from HTTP server</h1>
    </body>
  </html>
  ```

**2. Plain Text - `/text`**
- **Method**: GET
- **Description**: Returns plain text response
- **Response Type**: text/plain
- **Example Request**:
  ```bash
  curl http://localhost:3000/text
  ```
- **Example Response**:
  ```
  Plain text response: Hello from HTTP server
  ```

**3. JSON Data - `/json`**
- **Method**: GET
- **Description**: Returns todos list in JSON format
- **Response Type**: application/json
- **Example Request**:
  ```bash
  curl http://localhost:3000/json
  ```
- **Example Response**:
  ```json
  [
    {
      "userId": 1,
      "id": 1,
      "title": "delectus aut autem",
      "completed": false
    }
  ]
  ```

**4. Todos List - `/todos`**
- **Method**: GET
- **Description**: Returns todos list in JSON format (same as /json)
- **Response Type**: application/json
- **Example Request**:
  ```bash
  curl http://localhost:3000/todos
  ```

**5. Form Page - `/form`**
- **Method**: GET
- **Description**: Returns HTML form for adding new todos
- **Response Type**: text/html
- **Example Request**:
  ```bash
  curl http://localhost:3000/form
  ```

#### POST Routes

**1. Submit Todo - `/todos`**
- **Method**: POST
- **Description**: Adds a new todo item
- **Content Types**: 
  - `application/x-www-form-urlencoded` (form data)
  - `application/json` (JSON data)
- **Form Data Example**:
  ```bash
  curl -X POST http://localhost:3000/todos \
    -H "Content-Type: application/x-www-form-urlencoded" \
    -d "id=6&title=New%20Task&userId=1&completed=on"
  ```
- **JSON Example**:
  ```bash
  curl -X POST http://localhost:3000/todos \
    -H "Content-Type: application/json" \
    -d '{"id": 6, "title": "New Task", "userId": 1, "completed": true}'
  ```

### Implementation Limitations
- **In-memory storage**: All todos are stored in memory and will be lost when server restarts
- **No data persistence**: No database or file storage implementation
- **Basic validation**: Minimal input validation for form data
- **Single-threaded**: Uses Node.js single-threaded event loop
- **No authentication**: No user authentication or authorization
- **Form template dependency**: Requires `./templates/form.html` file to exist
- **Error handling**: Basic error handling for malformed requests
- **Content-Type restrictions**: POST requests only accept `application/json` and `application/x-www-form-urlencoded`

### Project Structure
```
http-server/
├── index.mjs          # Main server file with route handling
├── api.mjs            # API functions for handling requests
├── data.mjs           # Data management and HTML templates
├── .env               # Environment variables
├── README.md          # Project documentation
└── templates/         # HTML templates directory
    └── form.html      # Form template file
```

---

## Українська

### Опис
Простий HTTP сервер, побудований на Node.js, який обробляє різні типи запитів, включаючи HTML, JSON, звичайний текст та відправку форм. Сервер керує списком завдань та надає як GET, так і POST ендпоінти.

### Встановлення та Запуск
1. Переконайтеся, що у вас встановлений Node.js
2. Перейдіть до директорії проекту:
3. Запустіть сервер:
   ```bash
   node index.mjs
   ```
4. Сервер запуститься на `http://localhost:3000`

#### GET Маршрути

**1. Головна сторінка - `/`**
- **Метод**: GET
- **Опис**: Повертає HTML сторінку з привітанням
- **Тип відповіді**: text/html

**2. Звичайний текст - `/text`**
- **Метод**: GET
- **Опис**: Повертає відповідь у вигляді звичайного тексту
- **Тип відповіді**: text/plain

**3. JSON дані - `/json`**
- **Метод**: GET
- **Опис**: Повертає список завдань у форматі JSON
- **Тип відповіді**: application/json

**4. Список завдань - `/todos`**
- **Метод**: GET
- **Опис**: Повертає список завдань у форматі JSON (те саме що і /json)
- **Тип відповіді**: application/json

**5. Сторінка форми - `/form`**
- **Метод**: GET
- **Опис**: Повертає HTML форму для додавання нових завдань
- **Тип відповіді**: text/html

#### POST Маршрути

**1. Відправка завдання - `/todos`**
- **Метод**: POST
- **Опис**: Додає нове завдання
- **Типи контенту**: 
  - `application/x-www-form-urlencoded` (дані форми)
  - `application/json` (JSON дані)

### Обмеження Реалізації
- **Зберігання в пам'яті**: Всі завдання зберігаються в пам'яті і будуть втрачені при перезапуску сервера
- **Відсутність персистентності**: Немає реалізації бази даних або файлового зберігання
- **Базова валідація**: Мінімальна валідація вхідних даних для форми
- **Однопотоковість**: Використовує однопотоковий цикл подій Node.js
- **Відсутність автентифікації**: Немає автентифікації або авторизації користувачів
- **Залежність від шаблону форми**: Потребує існування файлу `./templates/form.html`
- **Обробка помилок**: Базова обробка помилок для неправильно сформованих запитів
- **Обмеження Content-Type**: POST запити приймають тільки `application/json` та `application/x-www-form-urlencoded`

### Структура Проекту
```
http-server/
├── index.mjs          # Головний файл сервера з обробкою маршрутів
├── api.mjs            # API функції для обробки запитів
├── data.mjs           # Керування даними та HTML шаблони
├── .env               # Змінні середовища
├── README.md          # Документація проекту
└── templates/         # Директорія HTML шаблонів
    └── form.html      # Файл шаблону форми
```
