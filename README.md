# Proyecto Posts — React + Redux + Flask + PostgreSQL

Aplicación fullstack para gestionar Posts (nombre y descripción), con:

- **Frontend:** React + Redux Toolkit
- **Backend:** Flask (API JSON)
- **Base de datos:** PostgreSQL (funciona tanto con instalación local como con Docker)

---

## 1. Estructura del proyecto

```
proyecto-posts/
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── extensions.py
│   ├── models.py
│   ├── routes/
│   │   └── posts.py
│   ├── requirements.txt
│   ├── init_db.sql
│   └── .env
└── frontend/
    ├── package.json
    └── .env
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js
        ├── App.css
        ├── api/
        │   └── postsApi.js
        ├── redux/
        │   ├── store.js
        │   └── postsSlice.js
        └── components/
            ├── PostForm.js
            ├── PostFilter.js
            └── PostList.js
```

---

## 2. Requisitos previos

- **Node.js** 18 o superior
- **Python** 3.10 o superior
- **PostgreSQL**, de una de estas dos formas:
  - Instalado localmente en el puerto `5432`, **o**
  - Corriendo en un contenedor Docker

No necesitas tener ambos al mismo tiempo. El backend detecta automáticamente cuál está disponible (ver sección 4).

---

## 3. Base de datos

### Opción A — PostgreSQL local (puerto 5432)

Si ya tienes Postgres instalado en tu máquina, solo crea la base de datos:

```sql
CREATE DATABASE posts_db;
```

Y luego crea la tabla ejecutando el script:

```bash
psql -U postgres -d posts_db -f backend/init_db.sql
```

(o simplemente deja que Flask la cree solo al arrancar, gracias a `db.create_all()` en `app.py`).

### Opción B — PostgreSQL con Docker (puerto 5433)

Si no quieres instalar Postgres de forma nativa, puedes levantar un contenedor:

```bash
docker run --name posts-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=posts_db -p 5433:5432 -d postgres:latest
```

Esto expone Postgres en el puerto `5433` de tu máquina (el `5432` interno del contenedor se mapea a `5433` afuera, para no chocar con una instalación local si la tuvieras).

> Nota: si el contenedor ya existe y solo quieres volver a levantarlo, usa `docker start posts-postgres` en vez de `docker run`.

---

## 4. Configuración automática de conexión (backend)

El archivo `backend/config.py` detecta automáticamente qué instancia de PostgreSQL usar, revisando los puertos:

1. Si el puerto **5432** responde → usa Postgres **local**.
2. Si el 5432 no responde pero el **5433** sí → usa el contenedor de **Docker**.
3. Si ninguno responde → usa el local como valor por defecto (y Flask fallará al conectar, lo cual es la señal de que hay que levantar la base de datos).

Esto se controla desde el archivo `backend/.env`:

```dotenv
DB_PUERTO_LOCAL=5432
DB_PUERTO_DOCKER=5433
```

No necesitas cambiar nada en el código: solo asegúrate de tener corriendo **una** de las dos opciones (local o Docker) antes de levantar Flask, y la app se conecta sola a la que esté disponible.

---

## 5. Levantar el backend (Flask)

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
python app.py
```

El servidor queda corriendo en `http://localhost:5000`.

Al arrancar, en la consola vas a ver un mensaje indicando a qué base de datos se conectó, por ejemplo:

```
--- [DB CONFIG] PostgreSQL Local 5432 detectado. Conectando... ---
```

o

```
--- [AUTOMÁTICO] Puerto 5432 Apagado. Puerto 5433 Activo -> Conectando a Docker ---
```

### Endpoints disponibles

| Método | Ruta                  | Descripción                              |
|--------|-----------------------|-------------------------------------------|
| GET    | `/api/posts`          | Devuelve la lista completa de posts       |
| POST   | `/api/posts`          | Crea un post y devuelve el post creado    |
| DELETE | `/api/posts/<id>`     | Elimina un post y devuelve el post eliminado |

---

## 6. Levantar el frontend (React)

```bash
cd frontend
npm install
npm start
```

La app queda disponible en `http://localhost:3000`.

Si tu backend corre en una URL distinta a `http://localhost:5000/api`, puedes crear un archivo `frontend/.env` con:

```dotenv
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 7. Funcionalidades

- **Listar posts:** se cargan una sola vez al abrir la vista (`useEffect` en `App.js`, dependencias vacías).
- **Crear posts:** formulario con nombre y descripción, se agrega directo al estado sin recargar la lista completa.
- **Eliminar posts:** botón "Eliminar" por fila, se saca directo del estado local al confirmarse en el backend.
- **Filtrar posts por nombre:** filtrado 100% local (con `.filter()` en el frontend), sin volver a llamar al backend.

---

## 8. Convenciones usadas

- **JSON (entre frontend y backend):** camelCase → ej. `createdAt`.
- **JavaScript (frontend):** camelCase → ej. `nombrePost`, `obtenerListaDePosts`.
- **Python / SQL (backend y base de datos):** snake_case → ej. `created_at`, `nombre_post`.

La conversión de snake_case (BD) a camelCase (JSON) se hace en `backend/models.py`, en el método `to_camel_case_dict()`.

---

## 9. Problemas comunes

**No aparecen los posts históricos, solo los que creo en la sesión actual:**
Revisa la consola del navegador (F12 → Console). Si hay un error de JavaScript en `postsApi.js` o `postsSlice.js`, el `fetchPosts` inicial falla silenciosamente y el estado queda vacío, aunque el backend sí tenga los datos (puedes confirmarlo con `curl http://localhost:5000/api/posts`).

**Error de conexión a la base de datos al arrancar Flask:**
Confirma que tengas corriendo Postgres local (puerto 5432) o el contenedor Docker (puerto 5433), y que el archivo `backend/.env` tenga los puertos correctos.

**CORS bloqueado en el navegador:**
Verifica que `Flask-CORS` esté instalado y que `CORS(app)` esté presente en `backend/app.py`.
