import React, { useState, useEffect } from 'react'
import { Layout } from '../components/Layout'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import { Alert } from '../components/Alert'
import apiClient from '../services/api'
import {
  Users,
  PawPrint,
  Calendar,
  Stethoscope,
  Activity,
  Clock,
  BookOpen,
  Bell,
} from 'lucide-react'

export const Dashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    try {
      setLoading(true)
      const statsResponse = await apiClient.get('/dashboard/stats')
      const data = statsResponse.data

      const statsFormateados = [
        {
          title: 'Total Clientes',
          value: data.totalClientes?.toString() || '0',
          icon: Users,
          color: 'bg-orange-100',
          textColor: 'text-orange-primary',
          link: '/clientes',
        },
        {
          title: 'Total Pacientes',
          value: data.totalPacientes?.toString() || '0',
          icon: PawPrint,
          color: 'bg-accent-light',
          textColor: 'text-accent',
          link: '/pacientes',
        },
        {
          title: 'Citas Hoy',
          value: data.citasHoy?.toString() || '0',
          icon: Calendar,
          color: 'bg-orange-50',
          textColor: 'text-orange-primary',
          link: '/citas',
        },
        {
          title: 'Total Veterinarios',
          value: data.totalVeterinarios?.toString() || '0',
          icon: Stethoscope,
          color: 'bg-orange-100',
          textColor: 'text-orange-primary',
          link: '/veterinarios',
        },
        {
          title: 'Total Servicios',
          value: data.totalServicios?.toString() || '0',
          icon: Activity,
          color: 'bg-orange-50',
          textColor: 'text-orange-primary',
          link: '/servicios',
        },
        {
          title: 'Citas Pendientes',
          value: data.citasPendientes?.toString() || '0',
          icon: Clock,
          color: 'bg-orange-100',
          textColor: 'text-orange-primary',
          link: '/citas',
        },
      ]

      setStats(statsFormateados)
      setError(null)
    } catch (err) {
      console.error('[v0] Error cargando dashboard:', err)
      setError('Error al cargar los datos del dashboard. Intenta nuevamente.')
      setStats([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="space-y-8">
        {error && (
          <Alert
            type="warning"
            message={error}
            onClose={() => setError(null)}
          />
        )}

        {/* Welcome Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-primary to-orange-700 p-8 sm:p-12 text-white shadow-lg">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white bg-opacity-10 rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <h1 className="text-4xl sm:text-5xl font-bold mb-2">¡Bienvenido, {user?.nombre || 'Usuario'}!</h1>
            <p className="text-lg text-orange-50 font-light">Sistema integral de gestión veterinaria</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/citas')}
                className="px-6 py-2 bg-white text-orange-primary font-semibold rounded-lg hover:shadow-lg transition-all hover:scale-105"
              >
                + Nueva Cita
              </button>
              <button
                onClick={() => navigate('/clientes')}
                className="px-6 py-2 bg-white bg-opacity-20 text-white font-semibold rounded-lg hover:bg-opacity-30 transition-all"
              >
                + Cliente
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div>
          <h2 className="text-2xl font-bold text-dark-600 mb-6">Resumen de Actividad</h2>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                  <div className="h-12 w-12 bg-orange-100 rounded-lg mb-4"></div>
                  <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                  <div className="h-8 w-16 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : stats && stats.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon
                return (
                  <button
                    key={idx}
                    onClick={() => navigate(stat.link)}
                    className="group text-left bg-white rounded-xl p-6 shadow hover:shadow-lg transition-all hover:scale-105 hover:border-orange-primary border border-transparent"
                  >
                    <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-6 h-6 text-orange-primary" />
                    </div>
                    <p className="text-muted font-medium text-sm mb-1">{stat.title}</p>
                    <p className={`text-4xl font-bold ${stat.textColor}`}>{stat.value}</p>
                    <p className="text-xs text-muted mt-2">Haz clic para más detalles</p>
                  </button>
                )
              })}
            </div>
          ) : null}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-8 shadow border border-orange-50">
          <h2 className="text-2xl font-bold text-dark-600 mb-6">Acciones Rápidas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ActionCard
              icon={Calendar}
              title="Nueva Cita"
              description="Agendar cita"
              onClick={() => navigate('/citas')}
            />
            <ActionCard
              icon={Users}
              title="Nuevo Cliente"
              description="Registrar cliente"
              onClick={() => navigate('/clientes')}
            />
            <ActionCard
              icon={PawPrint}
              title="Nuevo Paciente"
              description="Agregar paciente"
              onClick={() => navigate('/pacientes')}
            />
            <ActionCard
              icon={Activity}
              title="Servicios"
              description="Ver servicios"
              onClick={() => navigate('/servicios')}
            />
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoCard
            icon={BookOpen}
            title="Consejos de Salud"
            content="Mantén a tus mascotas saludables con revisiones regulares. Se recomienda una cita cada 6 meses para animales adultos."
          />
          <InfoCard
            icon={Bell}
            title="Recordatorios"
            content="No olvides programar las vacunas anuales. Las citas de seguimiento son importantes para monitorear la salud."
          />
        </div>
      </div>
    </Layout>
  )
}

const ActionCard = ({ icon: IconComponent, title, description, onClick }) => (
  <button
    onClick={onClick}
    className="group p-6 rounded-xl border-2 border-dashed border-orange-200 hover:border-orange-primary hover:bg-orange-50 transition-all text-center"
  >
    <div className="mb-3 group-hover:scale-110 transition-transform flex justify-center">
      <IconComponent className="w-8 h-8 text-orange-primary" />
    </div>
    <p className="font-bold text-dark-600 group-hover:text-orange-primary transition-colors">{title}</p>
    <p className="text-xs text-muted mt-1">{description}</p>
  </button>
)

const InfoCard = ({ icon: IconComponent, title, content }) => (
  <div className="bg-gradient-to-br from-orange-50 to-cream rounded-xl p-6 border border-orange-100">
    <div className="flex items-center gap-3 mb-2">
      <IconComponent className="w-5 h-5 text-orange-primary" />
      <h3 className="font-bold text-dark-600">{title}</h3>
    </div>
    <p className="text-muted text-sm leading-relaxed">{content}</p>
  </div>
)
