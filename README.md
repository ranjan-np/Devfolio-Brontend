# 💻 DevFolio  
_A Dynamic Developer Portfolio & Journal Platform_

![React](https://img.shields.io/badge/React-18.0+-61DAFB?logo=react&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-06B6D4?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-Accessible_UI-000000?logo=radixui&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

---

## 🧠 Overview

**DevFolio** is a full-stack web app designed for developers to **document their coding journey** while maintaining a **customizable public portfolio**.  
It combines a personal developer diary (DevLogs), a syntax-highlighted code snippet manager, and an interactive portfolio generator.

Users can:
- Write and organize **DevLogs** ✍️  
- Save & share **code snippets** 💻  
- Customize **portfolio themes & layout** 🎨  
- Publish a live **developer portfolio site** 🚀  

Built using **React**, **TailwindCSS**, **shadcn/ui**, and **Supabase** for a seamless, dynamic experience.

---

## ⚙️ Tech Stack

| Layer | Technology | Purpose |
|--------|-------------|----------|
| **Frontend** | React.js | UI framework |
| | TailwindCSS | Utility-first styling |
| | shadcn/ui | Elegant, accessible UI components |
| **Backend / Database** | Supabase | Authentication, DB, Storage |
| **Language** | JavaScript (ES6+) | Core application logic |
| **Deployment** | Vercel / Netlify | Hosting & CI/CD |
| **Version Control** | Git + GitHub | Code collaboration |

---

## 🧱 System Architecture

```mermaid
flowchart TD
    U[User] -->|Login / Manage Logs & Snippets| F[Frontend (React + Tailwind + shadcn)]
    F -->|Supabase SDK| B[(Supabase Backend)]
    B -->|Authentication| AUTH[(Supabase Auth)]
    B -->|Database CRUD| DB[(Supabase Database)]
    B -->|File Storage| STOR[(Supabase Storage)]
    F -->|Portfolio Page Render| PUB[Public Portfolio]
