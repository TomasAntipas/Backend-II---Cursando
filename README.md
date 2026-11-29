# Plataforma de Eventos e Inscripciones

API REST desarrollada con Node.js, Express y MongoDB para gestionar eventos y usuarios de una plataforma de eventos e inscripciones.

El proyecto implementa una arquitectura modular por capas, MongoDB Atlas como base de datos y Mongoose para la persistencia. Incluye registro seguro de usuarios mediante bcrypt, autenticación con JSON Web Tokens (JWT) y manejo de sesiones mediante cookies HTTP Only.

## Tecnologías utilizadas

- Node.js
- Express
- JavaScript (ES Modules)
- MongoDB Atlas
- Mongoose
- bcrypt
- jsonwebtoken
- cookie-parser
- dotenv
- Nodemon

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/TomasAntipas/Backend-II---Cursando.git
```

Ingresar al directorio:

```bash
cd Backend-II---Cursando
```

Instalar las dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

Configurar las siguientes variables:

```env
PORT=8080
NODE_ENV=development
MONGO_URL=
JWT_SECRET=
JWT_EXPIRES_IN=1h
```

Descripción:

- `PORT`: puerto en el que se ejecuta el servidor.
- `NODE_ENV`: entorno de ejecución (`development`, `production` o `test`).
- `MONGO_URL`: URI de conexión a MongoDB Atlas.
- `JWT_SECRET`: clave secreta utilizada para firmar y verificar los tokens JWT.
- `JWT_EXPIRES_IN`: tiempo de expiración del token JWT. Por ejemplo, `1h` representa una hora.

La variable `JWT_SECRET` debe contener una clave segura y privada. No debe compartirse ni subirse al repositorio.

**Importante:** no subir el archivo `.env` a GitHub. El repositorio incluye `.env.example` como referencia para configurar las variables necesarias.

## Ejecución

Iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

Iniciar el servidor:

```bash
npm start
```

El servidor estará disponible en:

```text
http://localhost:8080
```

La aplicación establece la conexión con MongoDB antes de iniciar el servidor.

## Arquitectura del proyecto

El proyecto implementa una arquitectura por capas que separa las responsabilidades:

```text
Router
  ↓
Controller
  ↓
Service
  ↓
Repository
  ↓
DAO
  ↓
Model
  ↓
MongoDB
```

Responsabilidades:

- **Routes:** definen los endpoints y vinculan las solicitudes con los controladores.
- **Controllers:** reciben las solicitudes HTTP y devuelven las respuestas.
- **Services:** contienen la lógica de negocio y las validaciones.
- **Repositories:** coordinan el acceso a los datos.
- **DAO:** ejecuta las operaciones de persistencia mediante Mongoose.
- **Models:** definen los esquemas y modelos de MongoDB.
- **Middlewares:** gestionan errores, rutas inexistentes y autenticación.
- **Config:** centraliza las variables de entorno y la conexión a la base de datos.
- **Utils:** contiene funciones reutilizables para el hash de contraseñas y la generación y verificación de JWT.

## Estructura del proyecto

```text
src/
├── app.js
├── server.js
├── config/
│   ├── index.js
│   └── database.js
├── routes/
│   ├── health.router.js
│   ├── events.router.js
│   └── sessions.router.js
├── controllers/
│   ├── health.controller.js
│   ├── events.controller.js
│   └── sessions.controller.js
├── services/
│   ├── events.service.js
│   └── sessions.service.js
├── repositories/
│   ├── event.repository.js
│   └── user.repository.js
├── dao/
│   ├── event.dao.js
│   └── user.dao.js
├── models/
│   ├── Event.js
│   └── User.js
├── middlewares/
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   └── notFound.middleware.js
└── utils/
    ├── hash.js
    └── jwt.js
```

## Modelos

### User

El modelo de usuario contempla los siguientes campos:

| Campo | Descripción |
|---|---|
| `first_name` | Nombre del usuario |
| `last_name` | Apellido del usuario |
| `email` | Correo electrónico único y normalizado |
| `password` | Contraseña almacenada mediante hash bcrypt |
| `role` | Rol del usuario |

Los roles permitidos son:

- `user`
- `organizer`
- `admin`

El rol predeterminado es `user`. El registro público no permite modificarlo desde el body de la solicitud.

El campo `password` está excluido de las consultas normales del modelo y nunca se devuelve en las respuestas HTTP.

El esquema incorpora validaciones adicionales para los datos del usuario, como campos obligatorios, longitud mínima y formato del email.

### Event

El modelo de eventos contempla:

- `title`
- `description`
- `date`
- `location`
- `capacity`
- `category`

Los eventos se almacenan en MongoDB mediante Mongoose.

## Endpoints disponibles

La API cuenta con los siguientes endpoints:

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/health` | Verifica el estado del servidor |
| GET | `/api/events` | Obtiene todos los eventos |
| GET | `/api/events/:id` | Obtiene un evento por ID |
| POST | `/api/sessions/register` | Registra un usuario |
| POST | `/api/sessions/login` | Inicia sesión y genera un JWT |
| GET | `/api/sessions/current` | Obtiene los datos del usuario autenticado |
| POST | `/api/sessions/logout` | Cierra la sesión y elimina la cookie |

---

## Health check

### GET `/api/health`

Permite verificar que el servidor se encuentra activo.

**Request:** no requiere body.

**Respuesta exitosa — 200 OK:**

```json
{
  "status": "ok",
  "message": "Servidor activo"
}
```

## Eventos

### GET `/api/events`

Permite obtener todos los eventos almacenados en la base de datos.

**Request:** no requiere body.

**Respuesta exitosa — 200 OK:**

```json
{
  "status": "success",
  "payload": [
    {
      "_id": "ID_DEL_EVENTO",
      "title": "Conferencia de Tecnología",
      "description": "Encuentro sobre nuevas tecnologías",
      "date": "2026-12-15T18:00:00.000Z",
      "location": "Córdoba",
      "capacity": 100,
      "category": "Tecnología"
    }
  ]
}
```

El campo `payload` contiene los eventos encontrados. Si no hay eventos, devuelve una colección vacía.

### GET `/api/events/:id`

Permite obtener un evento específico mediante su identificador de MongoDB.

**Ejemplo de request:**

```http
GET /api/events/ID_DEL_EVENTO
```

**Respuesta exitosa — 200 OK:**

```json
{
  "status": "success",
  "payload": {
    "_id": "ID_DEL_EVENTO",
    "title": "Conferencia de Tecnología",
    "description": "Encuentro sobre nuevas tecnologías",
    "date": "2026-12-15T18:00:00.000Z",
    "location": "Córdoba",
    "capacity": 100,
    "category": "Tecnología"
  }
}
```

**Respuesta cuando el evento no existe — 404 Not Found:**

```json
{
  "status": "error",
  "message": "Evento no encontrado"
}
```

---

## Registro de usuarios

### POST `/api/sessions/register`

Permite registrar un nuevo usuario en la plataforma.

**Body esperado:**

```json
{
  "first_name": "Tomas",
  "last_name": "Antipas",
  "email": "tomas@example.com",
  "password": "Prueba123"
}
```

### Validaciones implementadas

- Todos los campos son obligatorios.
- El email debe tener un formato válido.
- El email se normaliza eliminando espacios al inicio y al final y convirtiéndolo a minúsculas.
- La contraseña debe tener al menos 8 caracteres.
- No se permiten emails duplicados.
- El rol se asigna automáticamente como `user`.
- El usuario no puede modificar su rol desde el body de registro.

### Respuesta exitosa — 201 Created

```json
{
  "status": "success",
  "payload": {
    "id": "ID_GENERADO",
    "first_name": "Tomas",
    "last_name": "Antipas",
    "email": "tomas@example.com",
    "role": "user"
  }
}
```

La contraseña no se incluye en la respuesta y se almacena mediante un hash generado con bcrypt.

### Respuestas de error

**400 Bad Request — Campos obligatorios faltantes:**

```json
{
  "status": "error",
  "message": "Faltan campos obligatorios"
}
```

**400 Bad Request — Email inválido:**

```json
{
  "status": "error",
  "message": "El formato del email es inválido"
}
```

**400 Bad Request — Contraseña insuficiente:**

```json
{
  "status": "error",
  "message": "La contraseña debe tener al menos 8 caracteres"
}
```

**409 Conflict — Email duplicado:**

```json
{
  "status": "error",
  "message": "El email ya está registrado"
}
```

## Autenticación y sesiones

### POST `/api/sessions/login`

Permite iniciar sesión utilizando el email y la contraseña registrados.

**Body esperado:**

```json
{
  "email": "tomas@example.com",
  "password": "Prueba123"
}
```

El sistema busca el usuario por email y compara la contraseña ingresada con el hash almacenado mediante bcrypt.

Si las credenciales son correctas, genera un JWT con el siguiente payload:

```json
{
  "id": "ID_DEL_USUARIO",
  "email": "tomas@example.com",
  "role": "user"
}
```

El token se firma utilizando `JWT_SECRET` y su duración se configura mediante `JWT_EXPIRES_IN`.

El JWT se almacena en una cookie llamada `currentUser`, configurada con:

- `httpOnly: true`
- `sameSite: "lax"`
- `maxAge: 3600000`
- `secure: true` únicamente en producción.

**Respuesta exitosa — 200 OK:**

```json
{
  "status": "success",
  "message": "Login correcto"
}
```

Además de la respuesta JSON, el servidor establece la cookie `currentUser`.

**Respuesta de error — 401 Unauthorized:**

```json
{
  "status": "error",
  "message": "Credenciales inválidas"
}
```

El mismo mensaje se utiliza cuando el email no existe o la contraseña es incorrecta, evitando revelar cuál de los datos falló.

### GET `/api/sessions/current`

Ruta protegida que permite consultar los datos del usuario autenticado.

El middleware `auth` lee la cookie `currentUser`, verifica el JWT y guarda los datos del usuario en `req.user`.

**Request:**

```http
GET /api/sessions/current
```

Se debe enviar la cookie `currentUser` obtenida al iniciar sesión.

**Respuesta exitosa — 200 OK:**

```json
{
  "status": "success",
  "payload": {
    "id": "ID_DEL_USUARIO",
    "email": "tomas@example.com",
    "role": "user"
  }
}
```

La respuesta contiene únicamente el identificador, email y rol del usuario autenticado. Nunca incluye la contraseña.

**Respuesta de error — 401 Unauthorized:**

```json
{
  "status": "error",
  "message": "No autenticado"
}
```

Se devuelve esta respuesta cuando no se envía la cookie o cuando el token es inválido o expiró.

### POST `/api/sessions/logout`

Permite cerrar la sesión del usuario eliminando la cookie `currentUser`.

**Request:**

```http
POST /api/sessions/logout
```

**Respuesta exitosa — 200 OK:**

```json
{
  "status": "success",
  "message": "Sesión cerrada"
}
```

El servidor elimina la cookie de autenticación mediante `clearCookie`.

---

## Seguridad implementada

- Las contraseñas se almacenan mediante hash bcrypt, nunca en texto plano.
- Las contraseñas no se incluyen en las respuestas de la API.
- El JWT contiene únicamente `id`, `email` y `role`.
- La clave de firma JWT se obtiene desde variables de entorno.
- La cookie de autenticación utiliza `httpOnly`.
- Las credenciales incorrectas generan un mensaje genérico.
- Las rutas protegidas verifican la validez del token antes de permitir el acceso.
- El archivo `.env` no debe subirse al repositorio.

## Pruebas de autenticación

Se verificaron los siguientes casos utilizando Thunder Client:

1. Registro exitoso de un usuario.
2. Inicio de sesión con credenciales correctas.
3. Generación y almacenamiento de la cookie `currentUser`.
4. Consulta de `/api/sessions/current` con cookie válida.
5. Login con email inexistente.
6. Login con contraseña incorrecta.
7. Acceso a `/api/sessions/current` sin cookie.
8. Acceso con token manipulado.
9. Acceso con token expirado.
10. Cierre de sesión mediante logout.
11. Nuevo acceso a `/api/sessions/current` después del logout.

## Repositorio

Código fuente disponible en GitHub:

[Backend II - Cursando](https://github.com/TomasAntipas/Backend-II---Cursando)

Para ejecutar el proyecto localmente, es necesario configurar las variables de entorno propias y ejecutar `npm install`.
