from fastapi import FastAPI

from .db import conectar
from .schemas import Tarea, TareaNueva

app = FastAPI(title="Gestor de tareas", version="1.0.0")


@app.get("/api/tareas", response_model=list[Tarea])
def listar_tareas():
    with conectar() as conexion:
        with conexion.cursor() as cursor:
            cursor.execute("SELECT id, titulo FROM tareas ORDER BY id")
            return cursor.fetchall()


@app.post("/api/tareas", response_model=Tarea, status_code=201)
def crear_tarea(datos: TareaNueva):
    with conectar() as conexion:
        with conexion.cursor() as cursor:
            cursor.execute("INSERT INTO tareas (titulo) VALUES (%s)", (datos.titulo,))
            tarea = {"id": cursor.lastrowid, "titulo": datos.titulo}
        conexion.commit()
    return tarea
