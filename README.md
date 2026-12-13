# Magno Fit - Backend

Backend de la tienda online de suplementos deportivos Magno Fit. Gestiona usuarios (registro y login con JWT), productos con subida de imágenes, categorías, órdenes de compra y pagos con MercadoPago (Checkout Pro).

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas y Mongoose
- JSON Web Token (JWT)
- bcrypt
- Multer y Cloudinary (subida de imágenes)
- MercadoPago SDK
- dotenv y CORS
- Nodemon

## Pasos para clonar e instalar

```bash
git clone https://github.com/gianlucachiapello72-bit/Ecommerce-Backend.git
cd Ecommerce-Backend
npm install
```

Crea un archivo `.env` en la raíz del proyecto (ver la sección siguiente) y luego:

```bash
npm run dev
```

El servidor se inicia en `http://localhost:3000`.

## Variables de entorno

Crea un archivo `.env` con las siguientes variables:

```env
PORT=3000
MONGODB_URI=mongodb+srv://gianlucachiapello72_db_user:gian12345@servidortercerentrega.bk1milu.mongodb.net/magnofit?retryWrites=true&w=majority
JWT_SECRET=clavegian1234
CLOUDINARY_CLOUD_NAME=sha9brko
CLOUDINARY_API_KEY=184391169327751
CLOUDINARY_API_SECRET=u6p875GxgVcFWLFIlc1028NFTXw
MP_ACCESS_TOKEN=APP_USR-3928528602910428-121218-08904698e8dee6b7ce16d9071e482d48-3930153666
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:3000
```

## Usuarios de prueba

Para cargar los usuarios de prueba, ejecuta una vez:

```bash
node seed.js
```

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | admin@admin.com | 1234 |
| Cliente | cliente@cliente.com | 1234 |

## Endpoints

### Usuarios (`/api/users`)

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/users` | verifyToken + requireAdmin | Obtener todos los usuarios |
| GET | `/api/users/:id` | verifyToken | Obtener usuario por ID |
| POST | `/api/users` | — | Crear usuario (registro) |
| POST | `/api/users/login` | — | Login, devuelve token JWT |
| PUT | `/api/users/:id` | verifyToken | Actualizar usuario (con imagen) |
| DELETE | `/api/users/:id` | verifyToken + requireAdmin | Eliminar usuario |

### Productos (`/api/products`)

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/products` | — | Obtener todos los productos |
| GET | `/api/products/:id` | — | Obtener producto por ID |
| POST | `/api/products` | verifyToken + requireAdmin | Crear producto (con imagen) |
| PUT | `/api/products/:id` | verifyToken + requireAdmin | Actualizar producto |
| DELETE | `/api/products/:id` | verifyToken + requireAdmin | Eliminar producto |

### Categorías (`/api/categories`)

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/categories` | — | Obtener todas las categorías |
| POST | `/api/categories` | verifyToken + requireAdmin | Crear categoría |
| PUT | `/api/categories/:id` | verifyToken + requireAdmin | Actualizar categoría |
| DELETE | `/api/categories/:id` | verifyToken + requireAdmin | Eliminar categoría |

### Órdenes (`/api/orders`)

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/orders` | verifyToken | Obtener órdenes |
| POST | `/api/orders` | verifyToken | Crear una nueva orden |

### Pagos (`/api/payments`)

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | `/api/payments/create-preference` | verifyToken | Crear preferencia de pago en MercadoPago |
| POST | `/api/payments/webhook` | — | Recibir notificaciones de MercadoPago |

## Autenticación

Las rutas protegidas requieren el header:

```
Authorization: Bearer <token>
```

El token se obtiene en `POST /api/users/login`.