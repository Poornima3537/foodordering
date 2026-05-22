# Full Stack Food Ordering Application

A full-stack Food Ordering Application developed using React, Spring Boot, and MySQL.  
The application provides separate functionalities for Customers and Admins including food ordering, cart management, order tracking, and product management.

---

# Features

## Customer Module
- User Registration and Login
- Role-based Login (Customer/Admin)
- Browse Food Products
- Category-based Product Filtering
- Add Products to Cart
- Quantity Selection
- Place Orders
- View Order History
- Track Order Status
  - PLACED
  - PREPARING
  - DELIVERED

---

## Admin Module
- Admin Login
- Sidebar-based Admin Dashboard
- Add Products
- Update Products
- Delete Products
- Manage Inventory
- View Customer Orders
- Update Order Status

---

# Tech Stack

## Frontend
- React
- Vite
- Bootstrap
- Axios
- React Router DOM
- JavaScript
- HTML/CSS

---

## Backend
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs
- Maven
- Java

---

## Database
- MySQL

---

# Project Architecture

Frontend (React)
↓
REST APIs
↓
Backend (Spring Boot)
↓
MySQL Database

---



# Authentication Flow

- Customer/Admin login using Mobile Number and Password
- Frontend session management using localStorage
- Role-based UI rendering

---

# API Features

- Authentication APIs
- Product APIs
- Category APIs
- Cart APIs
- Order APIs
- Admin Management APIs

---

# Order Workflow

```text
PLACED → PREPARING → DELIVERED
```

---

# Screenshots

<img width="1914" height="806" alt="image" src="https://github.com/user-attachments/assets/40859846-3661-4536-9cf7-a3582897b772" />

<img width="1909" height="504" alt="image" src="https://github.com/user-attachments/assets/f66166ef-4324-41e1-a1e2-b13c4f6481c8" />

<img width="1899" height="920" alt="image" src="https://github.com/user-attachments/assets/2a911b68-9dcd-4681-abf3-0f2d491dfc0a" />


<img width="1881" height="802" alt="image" src="https://github.com/user-attachments/assets/cf8071b4-6857-4379-844c-4f736face9f0" />




# Future Enhancements

- Payment Gateway Integration
- Delivery Partner Module
- JWT Authentication
- Email Notifications
- Live Order Tracking
- Cloud Deployment

