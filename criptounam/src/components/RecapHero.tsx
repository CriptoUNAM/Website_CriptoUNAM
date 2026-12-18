import { Link } from 'react-router-dom'

/**
 * Portada del recap 2026 como hero de la página de inicio.
 * La diapositiva vive en /public/recap-2026 (HTML estático, 1920×1080)
 * y aquí se incrusta escalada al ancho disponible.
 */
const RecapHero = () => (
  <section
    aria-label="4 años de CriptoUNAM: lo que construimos en 2026"
    style={{ width: '100%', maxWidth: 1600, margin: '0 auto', padding: '90px 16px 32px', boxSizing: 'border-box' }}
  >
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 9',
        border: '1px solid rgba(233, 175, 60, 0.45)',
        overflow: 'hidden',
        background: '#0B1528',
      }}
    >
      <iframe
        src="/recap-2026/index.html?only=portada"
        title="CriptoUNAM: 4 años, lo que construimos en 2026"
        loading="eager"
        tabIndex={-1}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, pointerEvents: 'none' }}
      />
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', marginTop: 24 }}>
      <Link to="/recap" className="primary-button" style={{ fontSize: '1.1rem', borderRadius: 18, padding: '0.8rem 2.2rem' }}>
        Ver el recap 2026
      </Link>
      <Link
        to="/cursos"
        style={{
          fontSize: '1.1rem',
          borderRadius: 18,
          padding: '0.8rem 2.2rem',
          color: '#E9AF3C',
          border: '1px solid #E9AF3C',
          textDecoration: 'none',
        }}
      >
        Explora los cursos
      </Link>
    </div>
  </section>
)

export default RecapHero
