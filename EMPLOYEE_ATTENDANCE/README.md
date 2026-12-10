# Employee Attendance API

Node.js Practical Exam project: a secure **Employee/Faculty Attendance REST API** built with Node.js, Express.js, MongoDB, JWT, bcryptjs and dotenv, and tested with Postman.

## Objective

Build a secure REST API where faculty can log in, receive a JWT token, and use protected routes to mark and view attendance.

By the end of this lab you will have implemented:

- Faculty login
- JWT token generation
- Protected routes using middleware
- Mark attendance
- Get today's attendance
- Date-based API filtering

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- Postman (API testing)

## Folder Structure

```
attendance-api/
|-- models/
|   |-- Faculty.js
|   |-- Attendance.js
|-- middleware/
|   |-- auth.js
|-- screenshots/
|   |-- register.png
|   |-- login.png
|   |-- mark-attendance.png
|   |-- today-attendance.png
|   |-- date-attendance.png
|-- .env
|-- server.js
```

## Setup

1. Clone the repository and install packages:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/attendance
   JWT_SECRET=your_secret_key
   ```

3. Start the server:

   ```bash
   npm start        # normal
   npm run dev      # auto-restart with nodemon
   ```

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint            | Auth | Description                   |
| ------ | ------------------- | ---- | ----------------------------- |
| POST   | `/register`         | No   | Register a new faculty        |
| POST   | `/login`            | No   | Login and get a JWT token     |
| POST   | `/attendance`       | Yes  | Mark today's attendance       |
| GET    | `/attendance/today` | Yes  | Get today's attendance        |
| GET    | `/attendance?date=` | Yes  | Get attendance for a date     |

Protected routes need this header:

```
Authorization: Bearer <token>
```

### Register - `POST /register`

```json
{
  "name": "Alpesh Sarvaiya",
  "email": "alpesh@example.com",
  "password": "123456"
}
```

### Login - `POST /login`

```json
{
  "email": "alpesh@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "message": "Login success fully",
  "token": "<jwt_token>"
}
```

### Mark Attendance - `POST /attendance`

No body needed. Marks the logged-in faculty as `Present` for today. Attendance can be marked only once per day.

### Today's Attendance - `GET /attendance/today`

Returns all attendance records for today.

### Attendance by Date - `GET /attendance?date=YYYY-MM-DD`

Example: `GET /attendance?date=2026-12-10`

## Postman Testing Steps

1. `POST /register` to create a faculty account.
2. `POST /login` and copy the `token` from the response.
3. In Postman, open the **Authorization** tab, choose **Bearer Token**, and paste the token.
4. Call `POST /attendance` to mark attendance.
5. Call `GET /attendance/today` to see today's records.
6. Call `GET /attendance?date=YYYY-MM-DD` to filter by date.

## Screenshots



### Register

![Register](ScreenSorts/Register.png)

### Login (JWT token)

![Login](ScreenSorts/Login.png)

### Mark Attendance

![Mark Attendance](ScreenSorts/AttendanceMark.png)

### Today's Attendance

![Today Attendance](ScreenSorts/TodayAttendance.png)

### Attendance by Date

![Date Attendance](ScreenSorts/DatePramanAttendance.png)

## Author 

**ALPESH SARVAIYA❤️‍🩹**
