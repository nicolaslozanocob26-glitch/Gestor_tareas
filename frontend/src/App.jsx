import { useCallback, useEffect, useState } from 'react'
import { Check, Circle, ClipboardList, ListTodo, Plus, Sparkles } from 'lucide-react'

export default function App() {
  const [tareas, setTareas] = useState([])
  const [titulo, setTitulo] = useState('')
  const [estado, setEstado] = useState('Cargando tus tareas...')
  const [guardando, setGuardando] = useState(false)
  const cargando = estado === 'Cargando tus tareas...'

  const cargar = useCallback(async () => {
    setEstado('Cargando tus tareas...')
    try {
      const respuesta = await fetch('/api/tareas')
      if (!respuesta.ok) throw new Error()
      setTareas(await respuesta.json())
      setEstado('')
    } catch {
      setEstado('No se pudo conectar. Revisa que la API y MySQL estén activos.')
    }
  }, [])

  useEffect(() => { cargar() }, [cargar])

  async function agregar(evento) {
    evento.preventDefault()
    const nombre = titulo.trim()
    if (!nombre || guardando) return
    setGuardando(true)
    setEstado('')
    try {
      const respuesta = await fetch('/api/tareas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo: nombre }),
      })
      if (!respuesta.ok) throw new Error()
      const nueva = await respuesta.json()
      setTareas((actuales) => [...actuales, nueva])
      setTitulo('')
      setEstado('¡Tarea guardada!')
    } catch {
      setEstado('No se pudo guardar. Inténtalo de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Inicio de Mis tareas">
          <span className="brand-mark"><Check size={19} strokeWidth={3} /></span>
          <span>Gestion Tareas<span className="brand-dot">.</span></span>
        </a>
        <span className="top-note"><span className="status-dot" /> Tu espacio, en orden</span>
      </header>

      <section className="workspace" id="inicio">
        <div className="intro">
          <div className="eyebrow"><Sparkles size={14} /> UN PASO A LA VEZ</div>
          <h1>Haz espacio<br />para lo que <span>importa.</span></h1>
          <p>Una lista sencilla para llevar tus ideas del «tengo que» al «ya está».</p>
        </div>

        <section className="task-card" aria-labelledby="task-heading">
          <div className="card-heading">
            <div>
              <div className="section-kicker">MI DÍA</div>
              <h2 id="task-heading">Mis tareas <span className="count">{tareas.length}</span></h2>
            </div>
            <div className="list-icon"><ListTodo size={20} /></div>
          </div>

          <form className="task-form" onSubmit={agregar}>
            <label className="sr-only" htmlFor="titulo">Escribe una tarea nueva</label>
            <input id="titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)}
              placeholder="¿Qué tienes en mente?" maxLength={80} required disabled={guardando} />
            <button type="submit" disabled={!titulo.trim() || guardando || cargando}>
              <Plus size={17} strokeWidth={2.5} /><span>{guardando ? 'Guardando' : 'Agregar'}</span>
            </button>
          </form>

          {estado && <p className={`notice ${estado.startsWith('¡') ? 'success' : ''}`} role="status">{estado}</p>}

          <div className="list-meta">
            <span>EN TU LISTA</span>
            {tareas.length > 0 && <span>{tareas.length} {tareas.length === 1 ? 'pendiente' : 'pendientes'}</span>}
          </div>
          {tareas.length ? (
            <ul className="task-list">
              {tareas.map((tarea) => <li className="task-row" key={tarea.id}>
                <span className="task-check"><Circle size={19} strokeWidth={1.7} /></span>
                <span className="task-title">{tarea.titulo}</span>
                <span className="task-id">#{String(tarea.id).padStart(2, '0')}</span>
              </li>)}
            </ul>
          ) : !estado && (
            <div className="empty-state">
              <span className="empty-icon"><ClipboardList size={23} strokeWidth={1.6} /></span>
              <strong>Todo empieza con una idea</strong>
              <span>Añade una tarea y aparecerá aquí.</span>
            </div>
          )}
          <div className="card-footer"><span className="footer-sparkle">✳</span> Cada cosa a su tiempo.</div>
        </section>
        <p className="privacy-note"><span className="lock-icon">●</span> Tus tareas se guardan de forma segura en tu base de datos.</p>
      </section>
      <footer className="page-footer"><span>CLARO © 2026</span><span>HECHO PARA ENFOCARTE</span></footer>
    </main>
  )
}
