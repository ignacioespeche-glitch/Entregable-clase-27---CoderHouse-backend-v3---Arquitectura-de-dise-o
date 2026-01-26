**Segunda Práctica Integradora – Backend**
Proyecto desarrollado con Node.js, Express, MongoDB Atlas, Mongoose y JWT, correspondiente a la Clase 24 – Segunda Práctica Integradora del curso Programación Backend de Coderhouse.
La aplicación continúa el proyecto anterior (catálogo de productos) e incorpora un sistema completo de autenticación con JWT, registro y login de usuarios, hash de contraseñas y protección de rutas, cumpliendo con todos los requisitos del entregable.

**Tecnologías utilizadas****

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- express-handlebars

**Uso**
El servidor se ejecuta en:
    http://localhost:8080
Las pruebas de la API se realizan utilizando Thunder Client o Postman.

**Funcionalidades**

- Registro de usuarios
- Login de usuarios
- Contraseñas hasheadas con bcrypt
- Generación de token JWT al iniciar sesión
- Autenticación mediante JWT
- Protección de rutas privadas
- Endpoint /api/sessions/current protegido por token
- Persistencia de usuarios en MongoDB Atlas

**Endpoints principales**
- Autenticación
POST /api/sessions/register

- Registra un nuevo usuario
POST /api/sessions/login

- Inicia sesión y devuelve un token JWT
GET /api/sessions/current

- Devuelve los datos del usuario autenticado
(requiere header Authorization: Bearer <token>)

**Autor**
**IGNACIO ESPECHE**