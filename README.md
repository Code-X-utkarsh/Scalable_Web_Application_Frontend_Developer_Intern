# Ramos Analytics - SaaS Platform

A modern, full-stack analytics platform built with the **MERN Stack** (MongoDB, Express, React, Node.js). This project features a high-fidelity landing page, secure authentication, and a dynamic dashboard with CRUD functionality.

Submitted for the **Frontend Developer Intern** assignment at **Prime Trade AI**.

---

## 🚀 Features

### Frontend (Client)
* **Modern UI/UX:** Built with **React + Vite** and **Tailwind CSS v4**.
* **Design System:** Implements the "Ramos" design language—minimalist, bold typography, and strategic color accents.
* **Animations:** Integrated **Lottie** animations for real-time data visualization.
* **Responsive:** Fully responsive layout for Desktop, Tablet, and Mobile.
* **Protected Routes:** Dashboard is inaccessible without a valid login token.

### Backend (Server)
* **RESTful API:** Built with **Node.js** and **Express**.
* **Database:** **MongoDB** (Atlas) with Mongoose for schema modeling.
* **Authentication:** Secure JWT (JSON Web Token) authentication.
* **Security:** Password hashing using `bcryptjs`.
* **CRUD Operations:** Full Create, Read, Update, Delete functionality for "Growth Targets"[cite: 19, 23].

---

## 🛠️ Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Vite, Tailwind CSS v4, Lucide React (Icons), Lottie React  |
| **Backend** | Node.js, Express.js, CORS, Dotenv  |
| **Database** | MongoDB, Mongoose  |
| **Auth** | JSON Web Tokens (JWT), Bcrypt.js  |

---

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites
* Node.js (v18 or higher)
* MongoDB URI (Local or Atlas)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd saas-analytics-app