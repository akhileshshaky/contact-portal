# Maincrafts Contact Portal

A modern, responsive landing page with a working contact form, developed as part of the **Maincrafts Technology – Java Full Stack Web Development Internship (Task 1)**.

## Project Overview

Maincrafts Contact Portal is a full-stack web application that allows visitors to submit their contact details and messages through a professional landing page.

The frontend communicates with a Java Spring Boot REST API. Submitted contact details are validated on the server and printed in the application console.

## Features

- Premium, modern and responsive landing page.
- About Us and Services sections.
- Contact form with Name, Email and Message fields.
- Frontend form validation.
- REST API integration using HTTP POST.
- Server-side validation using Jakarta Bean Validation.
- Email format validation.
- Structured JSON success and error responses.
- Console-based contact submission logging.
- Mobile navigation support.

## Technology Stack

| Technology | Purpose |
|---|---|
| Java 27 | Backend programming |
| Spring Boot 4.2.1 | Backend framework |
| Spring Web MVC | REST API development |
| Spring Validation | Server-side validation |
| Maven | Dependency and build management |
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Form handling and API integration |
| Postman | API testing |
| Git & GitHub | Version control |

## Project Structure

```text
maincrafts-contact-portal/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/maincrafts/contactportal/
│   │   │       ├── controller/
│   │   │       │   └── ContactController.java
│   │   │       ├── dto/
│   │   │       │   └── ContactRequest.java
│   │   │       ├── service/
│   │   │       │   └── ContactService.java
│   │   │       └── MaincraftsContactPortalApplication.java
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── css/
│   │       │   │   └── style.css
│   │       │   ├── js/
│   │       │   │   └── script.js
│   │       │   └── index.html
│   │       └── application.properties
│   │
│   └── test/
│
├── .gitignore
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

## Prerequisites

Make sure the following tools are installed:

- JDK 27
- IntelliJ IDEA or another Java IDE
- Git
- Postman (for API testing)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/akhileshshaky/contact-portal.git
```

### 2. Navigate to the Project

```bash
cd contact-portal
```

### 3. Build the Project

On Windows PowerShell:

```powershell
.\mvnw.cmd clean install
```

### 4. Run the Application

```powershell
.\mvnw.cmd spring-boot:run
```

### 5. Open the Website

Visit:

```text
http://localhost:8080/
```

The Spring Boot application serves the frontend and backend from the same application.

## API Documentation

### Submit Contact Message

**Endpoint:**

```http
POST /api/contact
```

**Base URL:**

```text
http://localhost:8080
```

**Request Content-Type:**

```text
application/json
```

### Sample Request

```json
{
  "name": "Akhilesh Shakya",
  "email": "akhilesh@example.com",
  "message": "I would like to know more about your services."
}
```

### Successful Response

**HTTP Status:** `200 OK`

```json
{
  "success": true,
  "message": "Your message has been submitted successfully!"
}
```

### Validation Error Response

**HTTP Status:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Please enter a valid email address."
}
```

### Validation Rules

- Name is required and cannot exceed 100 characters.
- Email is required and must have a valid email format.
- Email cannot exceed 254 characters.
- Message is required and cannot exceed 2000 characters.

## Backend Architecture

The application follows a simple layered architecture:

- **Controller:** Handles incoming contact form requests and HTTP responses.
- **DTO:** Defines the contact request structure and validation rules.
- **Service:** Processes valid contact submissions and logs their details.

Submitted data is printed in the application console. No database is required for this internship task.

## Testing

The following tests were performed:

| Test Case | Expected Result |
|---|---|
| Valid contact submission | 200 OK |
| Invalid email address | 400 Bad Request |
| Empty name | 400 Bad Request |
| Browser contact form submission | Success message displayed |
| Backend console logging | Contact details printed |

Build and test command:

```powershell
.\mvnw.cmd clean test
```

## Project Status

**Completed**

- Project setup and configuration
- Frontend landing page
- Contact form implementation
- Spring Boot REST API
- Server-side validation
- Frontend-backend integration
- Postman API testing
- Browser submission testing


## 📸 Project Screenshots

### Landing Page
![Landing Page](docs/Landing-Page-UI.png)

### Contact Portal
![Contact Portal](docs/Contact-Portal-UI.png)

## 🔄 API Workflow
![API Workflow](docs/API-Workflow.png)


## Author

**Akhilesh Shakya**

GitHub: [@akhileshshaky](https://github.com/akhileshshaky)

Repository: [Maincrafts Contact Portal](https://github.com/akhileshshaky/contact-portal)

---

Developed as part of the Maincrafts Technology Java Full Stack Web Development Internship – Task 1.