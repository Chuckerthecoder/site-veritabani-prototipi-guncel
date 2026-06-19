# E-Commerce Database Architecture & Full-Stack Prototype

This project is a personal prototype developed to explore how a scalable e-commerce system (similar to major platforms like Trendyol) functions as a whole, from database design to the user interface. 

## Project Philosophy & Development Process
The core focus and primary personal effort of this project is the **Relational Database Architecture (SQL)**. I designed and implemented the entire database structure, focusing on data integrity, relational mapping, and efficient querying. 

Instead of leaving the database as an isolated backend component, I wanted to see it in action within a real-world scenario. To achieve this, I integrated it with a modern frontend and backend architecture. While the SQL architecture was built entirely manually, **I actively utilized AI-assisted tools (Prompt Engineering) for the development of the .NET 8 Backend and React Frontend.** 

This hybrid approach allowed me to shift my focus from writing boilerplate code to understanding **system integration**: how data is securely fetched via APIs, managed through architectural patterns (like Dapper), and rendered on a modern UI.

## What I Solved & Learned
* **Database & Stock Management (Manual Core):** Rather than handling stock updates via complex backend logic, I implemented an **SQL Trigger** on the SQL Server side to ensure automated and fail-safe stock management during the order process.
* **Backend Architecture (AI-Assisted):** Utilized Dapper for direct and performant SQL query execution, improving my understanding of the Data Access Layer.
* **Security & Authentication (AI-Assisted):** Implemented secure password storage using BCrypt and built a robust authorization infrastructure using JWT (JSON Web Tokens).
* **Frontend Design (AI-Assisted):** Established a component-based modern UI using React and Vite, styled cleanly and efficiently with Tailwind CSS.

## Tech Stack Overview
* **Database:** SQL Server, Relational Design, Triggers
* **Backend:** .NET 8 Web API, Dapper, JWT
* **Frontend:** React, Vite, Tailwind CSS
* **Environment:** Docker

## Project Structure
```text
.
├── backend/      # .NET 8 Web API & Dapper
├── frontend/     # React, Vite, Tailwind
├── database/     # My manual SQL Server scripts
└── docs/         # Deployment notes
