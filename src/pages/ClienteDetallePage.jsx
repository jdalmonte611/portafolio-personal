import { useParams, Navigate } from 'react-router-dom'
import { getClientById } from '../data/clients.js'
import ClienteDetalle from '../components/ClienteDetalle.jsx'

export default function ClienteDetallePage() {
  const { id } = useParams()
  const client = getClientById(id)

  if (!client) {
    return <Navigate to="/" replace />
  }

  return <ClienteDetalle client={client} />
}
