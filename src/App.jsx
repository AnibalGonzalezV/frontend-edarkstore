import { useEffect, useState } from 'react'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [indicadores, setIndicadores] = useState([])
  const [loading, setLoading] = useState(true)

  const API_URL = 'http://localhost:3000/dev/obtener-datos'

  useEffect(() => {
    obtenerIndicadores()
  }, [])

  const obtenerIndicadores = async () => {
    try {
      const response = await axios.get(API_URL)
      setIndicadores(response.data)
      setLoading(false)
    } catch (error) {
      console.error("Error cargando datos:", error)
      setLoading(false)
    }
  }

  return (
    <div 
      className="container-fluid" 
      style={{ 
        height: '100vh', 
        width: '100vw',
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor: '#f8f9fa'
      }}
    >
      <h3 className="mb-4 fw-bold">Indicadores Económicos</h3>

      {loading ? (
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      ) : (
        <div className="bg-white p-4 rounded shadow-sm" style={{ maxWidth: '800px', width: '90%' }}>
          <table className="table table-hover text-center mb-0">
            <thead className="table-light">
              <tr>
                <th>Fecha</th>
                <th>Indicador</th>
                <th>Valor</th>
                <th>Documento</th>
              </tr>
            </thead>
            <tbody>
              {indicadores.length > 0 ? (
                indicadores.map((item) => (
                  <tr key={item.id} style={{ verticalAlign: 'middle' }}>
                    <td>{item.fecha}</td>
                    <td className="fw-bold">{item.tipo}</td>
                    <td>${item.valor}</td>
                    <td>
                      {item.tipo === 'UF' && item.url_pdf ? (
                        <a 
                          href={item.url_pdf} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-link text-decoration-none"
                        >
                          Ver PDF
                        </a>
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-muted">Sin datos disponibles</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      
      <footer className="mt-4 text-muted small">
        Prueba Técnica eDarkstore
      </footer>
    </div>
  )
}

export default App