# Claro — Gestor de tareas

Aplicación web para registrar tareas desde React, validarlas con FastAPI y guardarlas en MySQL. La API entrega el identificador asignado por MySQL, y la lista se vuelve a consultar al abrir la página.

## Requisitos

- Python 3.10 o superior
- MySQL Server 8 en ejecución
- Node.js y npm compatibles con Vite

## 1. Preparar MySQL

Abre una sesión como administrador en MySQL Workbench o en `mysql -u root -p` y ejecuta `backend/schema.sql`. El script crea `gestor_tareas` y la tabla `tareas`. Luego crea el usuario limitado de la aplicación (reemplaza la clave por una propia):

```sql
CREATE USER 'gestor_app'@'127.0.0.1' IDENTIFIED BY 'TU_CLAVE_SEGURA';
GRANT SELECT, INSERT ON gestor_tareas.* TO 'gestor_app'@'127.0.0.1';
```

Si el usuario ya existe, omite `CREATE USER` o elige un nombre distinto y actualiza el archivo `.env`.

## 2. Preparar el backend

En PowerShell, desde la raíz del proyecto:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Edita `backend/.env` y configura `DB_PASSWORD` con la misma clave de MySQL. Este archivo está excluido de Git.

Inicia FastAPI desde `backend`:

```powershell
python -m uvicorn app.main:app --reload --port 8001
```

Consulta la documentación interactiva en <http://127.0.0.1:8001/docs>. `GET /api/tareas` devuelve la lista; `POST /api/tareas` recibe `{"titulo":"Conectar React"}` y responde con estado 201 y el ID guardado. Un título vacío o de más de 80 caracteres se rechaza con 422.

## 3. Preparar el frontend

En otra terminal, desde la raíz del proyecto:

```powershell
cd frontend
npm install
npm run dev
```

Abre la dirección local que muestra Vite. El proxy de desarrollo reenvía `/api` a FastAPI.

## Verificar persistencia y entregar evidencia

1. Agrega una tarea desde la interfaz y confirma que aparece en la lista.
2. En MySQL ejecuta `SELECT id, titulo FROM tareas ORDER BY id;` y comprueba que el ID coincide con la respuesta del POST.
3. Detén FastAPI con `Ctrl+C`, vuelve a iniciarlo y recarga React. La tarea debe permanecer.
4. Guarda una captura de la interfaz recargada y otra del resultado SQL. Puedes colocarlas en `evidencias/`.

No se incluyen capturas prehechas: deben corresponder a la ejecución real en tu instalación de MySQL.

## Estructura

```text
gestor-tareas/
├── backend/
│   ├── app/             # API, validación y conexión
│   ├── schema.sql       # Base de datos y tabla
│   ├── .env.example     # Plantilla local de conexión
│   └── requirements.txt
└── frontend/
    ├── src/             # Interfaz React y estilos
    └── vite.config.js   # Proxy de desarrollo hacia FastAPI
```
