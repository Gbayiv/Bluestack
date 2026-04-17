Bluestack - Sistema de Gestión de Insumos Médicos

Descripción del Proyecto
Bluestack es una plataforma web desarrollada para la optimización del control de inventarios en centros de salud. El sistema permite gestionar insumos médicos de manera eficiente, asegurando la trazabilidad mediante el registro de lotes y la clasificación de criticidad de los productos.

Este proyecto fue desarrollado bajo una arquitectura de **separación de intereses**, dividiendo las responsabilidades en Frontend (interfaz), Backend (lógica de servidor) y Base de Datos.

---

Características y Funcionalidades
- **Autenticación de Usuarios**: Sistema de login seguro con validación en base de datos.
- **Gestión CRUD Completa**: 
  - **Crear**: Registro de nuevos insumos (Nombre, Lote, Clasificación).
  - **Leer**: Visualización dinámica de la tabla de inventario mediante Fetch API.
  - **Eliminar**: Borrado lógico y físico de registros desde la interfaz.
- **Interfaz Moderna (UX/UI)**: Diseño basado en **Glassmorphism**, utilizando transparencias, gradientes y desenfoque de fondo para una estética limpia y profesional.
- **Navegación Semántica**: Implementación de etiquetas HTML5 (`<nav>`, `<main>`, `<section>`, `<footer>`) para mejorar la accesibilidad y el SEO técnico.

---

Stack Tecnológico
- **Frontend**: HTML5 Semántico, CSS3 (Flexbox, Backdrop-filter), JavaScript ES6+ (Async/Await).
- **Backend**: PHP 8.x con arquitectura de API RESTful.
- **Seguridad**: Uso de **PDO (PHP Data Objects)** y Consultas Preparadas para prevenir ataques de Inyección SQL.
- **Base de Datos**: MariaDB / MySQL.

---

Estructura del Repositorio
```text
/Bluestack
├── /backend
│   ├── api.php      # Lógica del servidor y conexión PDO
│   └── db.sql       # Script de creación de base de datos y tablas
├── /css
│   └── style.css    # Hoja de estilos (Glassmorphism design)
├── /js
│   └── app.js       # Lógica asíncrona y manipulación del DOM
├── index.html       # Pantalla de acceso (Login)
└── dashboard.html   # Panel principal de gestión
