Employee Management System - A simple full-stack web application for managing employee records. This system supports creating, reading, updating, and deleting (CRUD) employee information using:
Backend: Java Spring Boot
Frontend: React (Vite or CRA)
Database: MongoDB (local)

Features -

# Backend (Spring Boot)
1. RESTful API endpoints for all CRUD operations
2. Clean layered architecture:
   Controller -> Service -> Repository -> Model -> Exception Handling
3. Request validation using Spring Validation
4. MongoDB integration using Spring Data MongoDB

# Frontend (React)
1. Add Employee form
2. Update Employee form
3. Display employee list
4. Edit / Delete buttons
5. API calls using fetch,Simple and user-friendly UI

#Database (MongoDB)
Employee schema includes:
1. name
2. mobile
3. email
4. position
5. salary
Unique index on email for quick search
Stored in employee_db database

# Technologies Used -
Frontend	- React, JavaScript, Vite / CRA
Backend	- Java 17, Spring Boot
Database	- MongoDB
Tools	- Maven, npm, MongoDB Compass

# setup of backend -
1.Clone or download the backend project -> cd employee-management/employee-management
2. Install dependencies and run 
  mvn clean install -> mvn spring-boot:run
3. Backend runs on: http://localhost:8080
4. API Base URL: http://localhost:8080/api/employees

# MongoDB Setup
Using Local MongoDB (MongoDB Compass)
Open Compass -> Connect: mongodb://localhost:27017 ->  Create database: employee_db -> Create collection: employees
# application.properties setup
server.port=8080
spring.data.mongodb.uri=mongodb://localhost:27017/employee_db
spring.data.mongodb.auto-index-creation=true

# Frontend Setup — React
1. Go to frontend folder: cd employee-frontend ->
2. Install packages: npm install
3. Start development server: npm run dev
4. Frontend runs on: http://localhost:5173

# Connecting Frontend & Backend
Added CORS in EmployeeController: @CrossOrigin(origins = "http://localhost:5173")

# API Endpoints
1. POST — Create Employee -> POST /api/employees
2. GET — Get All Employees -> GET /api/employees
3. GET — Get Employee by ID -> GET /api/employees/{id}
4. PUT — Update Employee -> PUT /api/employees/{id}
5. DELETE — Remove Employee -> DELETE /api/employees/{id}

# Validation Rules (Backend)
Field	Rule
1. name	required
2. mobile	10 digits only
3. email	valid email, unique
4. position	required
5. salary	must be non-negative

# Frontend Screens (UI)
1. Add Employee Form
2. Edit Employee Form
3. Employee List Table
4. Edit & Delete actions

Author
Ronit Dalal
dalalronit131@gmail.com




