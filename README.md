**ENTREGABLE CLASE 27 CURSO BACKEND CODERHOUSE - Arquitectura del Servidor (diseño)**
Proyecto desarrollado con Node.js, Express y MongoDB Atlas, correspondiente a la Clase 27 – Arquitectura del Servidor del curso Programación Backend de Coderhouse.
La aplicación implementa una arquitectura en capas (router, controller, service y DAO), autenticación con JWT y Passport, protección de rutas mediante middlewares y separación de responsabilidades siguiendo buenas prácticas de diseño backend.

**Tecnologías utilizadas**

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- Passport
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv

**Arquitectura**

La aplicación está estructurada en capas:

- Routes: definición de endpoints y middlewares
- Controllers: recepción de requests y armado de responses
- Services: lógica de negocio
- DAO: acceso a datos y persistencia
- Models: esquemas de Mongoose
- Middlewares: autenticación y control de permisos

**Uso**

El servidor se ejecuta en:
http://localhost:8080

Las pruebas de la API se realizan utilizando Thunder Client o Postman.

**Variables de entorno**

El proyecto utiliza un archivo .env (no incluido en el repositorio) con las siguientes variables:

- PORT
- MONGO_URL
- JWT_SECRET

**Funcionalidades**

- Registro de usuarios
- Login de usuarios
- Contraseñas hasheadas con bcrypt
- Autenticación con Passport (Local Strategy)
- Generación de token JWT
- Protección de rutas mediante middleware de autenticación
- Control de acceso por roles
- Arquitectura en capas (router / controller / service / DAO)
- Persistencia de datos en MongoDB Atlas

**Endpoints principales**

1. Autenticación
POST /api/sessions/register
POST /api/sessions/login

2. Productos
GET /api/products
(ruta protegida, requiere header Authorization: Bearer <token>)

**Autor**
**IGNACIO ESPECHE**