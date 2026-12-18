import { useEffect } from 'react'

/**
 * Sección independiente con el recap 2026 (todas las diapositivas menos la portada,
 * que ya es el hero de la página de inicio).
 * Navegación: flechas del teclado, deslizar en el celular o los botones del visor.
 */
const Recap = () => {
  useEffect(() => {
    const prev = document.title
    document.title = '4 años de CriptoUNAM: recap 2026'
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <section style={{ width: '100%', padding: '86px 16px 16px', boxSizing: 'border-box' }}>
      <div style={{ maxWidth: 1600, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Orbitron', color: '#D4AF37', fontSize: '1.6rem', margin: '0 0 12px' }}>Recap 2026</h1>
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            maxHeight: 'calc(100vh - 290px)',
            margin: '0 auto',
            border: '1px solid rgba(233, 175, 60, 0.45)',
            background: '#0B1528',
          }}
        >
          <iframe
            src="/recap-2026/index.html?skip=portada"
            title="Recap 2026 de CriptoUNAM"
            allow="fullscreen"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
          />
        </div>
        <p style={{ color: '#B4C6DC', fontSize: '0.95rem', marginTop: 12 }}>
          Usa las flechas del teclado o desliza para avanzar.{' '}
          <a href="/recap-2026/index.html?skip=portada" target="_blank" rel="noopener" style={{ color: '#E9AF3C' }}>
            Abrir en pantalla completa
          </a>
        </p>
      </div>
    </section>
  )
}

export default Recap
