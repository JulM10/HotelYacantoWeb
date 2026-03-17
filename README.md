# 🏨 Hotel Yacanto — Sitio Web Oficial

> Proyecto web completo desarrollado para un **cliente real**: Hotel Yacanto. Diseño propio, desarrollo fullstack y deploy en producción.

🔗 **[Ver demo en vivo](https://pruebas.hotelyacanto.com/)**

---

## 📌 Descripción

Desarrollo de una plataforma web completa para el **Hotel Yacanto**, incluyendo un sitio orientado al cliente con sistema de reservas online y un panel de administración interno para la gestión del hotel.

El proyecto fue construido de principio a fin: desde el diseño de interfaz hasta el deploy en producción, con foco en la experiencia del usuario y en las necesidades operativas reales del cliente.

---

## ✨ Funcionalidades principales

- **🛏️ Gestión de habitaciones** — Alta, edición y administración de habitaciones disponibles
- **📅 Reservas online** — Sistema de reservas accesible desde el sitio público
- **🔐 Autenticación de usuarios** — Login seguro con rutas protegidas para administradores y clientes
- **🖥️ Panel de administración** — Dashboard interno para gestionar reservas, habitaciones y usuarios

---

## 🛠️ Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | React + Vite |
| Estilos | CSS propio (diseño original) |
| Backend | PHP |
| Autenticación | JWT / Context API |
| Deploy | Servidor en producción |
| Herramientas | ESLint, .htaccess, variables de entorno |

---

## 🗂️ Estructura del proyecto

```
src/
├── assets/          → Imágenes, íconos, fuentes, videos
├── components/
│   ├── admin/       → Componentes del panel de administrador
│   ├── auth/        → Login, Logout, protección de rutas
│   ├── client/      → Vista personalizada para clientes
│   └── shared/      → Navbar, Footer, componentes reutilizables
├── context/         → AuthContext (token, login, usuario)
├── hooks/           → Custom Hooks
├── pages/           → Vistas completas (Home, Login, Dashboard)
├── router.jsx       → Rutas protegidas y públicas
├── App.jsx          → Layout general
└── main.jsx         → Punto de entrada
```

---

## 🚀 Proceso de desarrollo

1. **Relevamiento** — Reuniones con el cliente para entender sus necesidades operativas y de imagen
2. **Diseño UI/UX** — Diseño de interfaz propio, adaptado a la identidad visual del hotel
3. **Desarrollo Frontend** — Implementación en React con Vite, componentes reutilizables y rutas protegidas
4. **Desarrollo Backend** — API en PHP para manejo de reservas, habitaciones y autenticación
5. **Integración** — Conexión frontend-backend con manejo de tokens y contexto global
6. **Deploy** — Publicación en servidor de producción con configuración de entorno

---

## 👨‍💻 Desarrollador

**Julio Madero** — Desarrollador Fullstack Freelancer

💼 [LinkedIn](https://www.linkedin.com/in/julio-madero-40374b16a/)

---

> *¿Necesitás un proyecto similar para tu negocio? No dudes en contactarme.*
