'use client';

import { useState } from 'react';
import {
  Users,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Zap,
  Truck,
  CreditCard,
  TrendingUp,
  MapPin,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { StatCard } from '@/components/common/StatCard';
import { ChartCard } from '@/components/common/ChartCard';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { dashboardMetrics, rounds, alerts, agents, buildings } from '@/data/mock-data';

const complianceData = [
  { month: 'Ene', compliance: 88 },
  { month: 'Feb', compliance: 91 },
  { month: 'Mar', compliance: 89 },
  { month: 'Abr', compliance: 93 },
  { month: 'May', compliance: 92 },
  { month: 'Jun', compliance: 92 },
];

const agentPerformanceData = [
  { name: 'Carlos M.', rondas: 28, incidentes: 0 },
  { name: 'María G.', rondas: 26, incidentes: 1 },
  { name: 'Juan L.', rondas: 25, incidentes: 2 },
  { name: 'Roberto F.', rondas: 30, incidentes: 3 },
];

const buildingStatusData = [
  { name: 'Normal', value: 3, color: '#10b981' },
  { name: 'Observación', value: 1, color: '#f59e0b' },
  { name: 'Crítico', value: 1, color: '#ef4444' },
];

const recentActivityData = [
  { id: '1', timestamp: 'Hace 5 minutos', action: 'Ronda completada', building: 'Torre Madrid', agent: 'Carlos Mendoza' },
  { id: '2', timestamp: 'Hace 12 minutos', action: 'Alerta reportada', building: 'Centro Comercial', severity: 'Crítica' },
  { id: '3', timestamp: 'Hace 25 minutos', action: 'Emergencia resuelta', building: 'Hospital Central', agent: 'Roberto Fernández' },
  { id: '4', timestamp: 'Hace 1 hora', action: 'Check-in del agente', building: 'Parque Empresarial', agent: 'Juan López' },
  { id: '5', timestamp: 'Hace 2 horas', action: 'Factura generada', client: 'Tech Park Solutions', amount: '$6,200' },
];

export default function DashboardPage() {
  const getStatusColor = (status: string) => {
    const colors: { [key: string]: 'success' | 'warning' | 'danger' | 'info' } = {
      'completed': 'success',
      'in-progress': 'info',
      'scheduled': 'warning',
      'failed': 'danger',
      'normal': 'success',
      'under-observation': 'warning',
      'critical': 'danger',
    };
    return colors[status] || 'info';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Ejecutivo</h1>
        <p className="text-gray-600">Resumen integral de operaciones de seguridad en tiempo real</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          label="Agentes Activos"
          value={dashboardMetrics.activeAgents}
          change="+1 esta semana"
          changeType="up"
          color="blue"
        />
        <StatCard
          icon={CheckCircle}
          label="Rondas Completadas"
          value={dashboardMetrics.completedRounds}
          change="-2 vs. semana anterior"
          changeType="neutral"
          color="green"
        />
        <StatCard
          icon={AlertCircle}
          label="Alertas Activas"
          value={dashboardMetrics.activeAlerts}
          change="Requieren atención"
          changeType="down"
          color="red"
        />
        <StatCard
          icon={TrendingUp}
          label="Cumplimiento"
          value={`${dashboardMetrics.operationalCompliance}%`}
          change="+2% vs. mes anterior"
          changeType="up"
          color="purple"
        />
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-3 gap-6">
        <StatCard
          icon={Truck}
          label="Vehículos Disponibles"
          value={dashboardMetrics.availableVehicles}
          color="blue"
        />
        <StatCard
          icon={Users}
          label="Clientes Activos"
          value={dashboardMetrics.activeClients}
          color="green"
        />
        <StatCard
          icon={CreditCard}
          label="Facturas Pendientes"
          value={`$${dashboardMetrics.pendingInvoices * 10000}`}
          color="yellow"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-6">
        <ChartCard title="Cumplimiento Operativo" subtitle="Últimos 6 meses">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={complianceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="compliance"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ fill: '#2563eb', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Estado de Edificios" subtitle="Clasificación actual">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={buildingStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {buildingStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-2 gap-6">
        <ChartCard title="Desempeño de Agentes" subtitle="Rondas completadas vs incidentes">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={agentPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }}
              />
              <Legend />
              <Bar dataKey="rondas" fill="#2563eb" />
              <Bar dataKey="incidentes" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Alertas por Criticidad</h3>
          </CardHeader>
          <CardBody className="space-y-3">
            {[
              { level: 'Crítica', count: 1, color: 'danger' as const },
              { level: 'Alta', count: 1, color: 'warning' as const },
              { level: 'Media', count: 1, color: 'info' as const },
              { level: 'Baja', count: 0, color: 'success' as const },
            ].map((item) => (
              <div key={item.level} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{item.level}</span>
                <div className="flex items-center gap-3">
                  <Badge variant={item.color}>{item.count}</Badge>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-6">
        {/* Rondas en Curso */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Rondas en Progreso</h3>
          </CardHeader>
          <CardBody className="space-y-3">
            {rounds.filter((r) => r.status === 'in-progress').map((round) => (
              <div
                key={round.id}
                className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{round.name}</p>
                  <p className="text-xs text-gray-600">
                    {round.completedCheckpoints}/{round.totalCheckpoints} checkpoints
                  </p>
                </div>
                <Badge variant="info">{round.compliance}%</Badge>
              </div>
            ))}
            {rounds.filter((r) => r.status === 'in-progress').length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No hay rondas en progreso</p>
            )}
          </CardBody>
        </Card>

        {/* Actividad Reciente */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Actividad Reciente</h3>
          </CardHeader>
          <CardBody className="space-y-3 max-h-80 overflow-y-auto">
            {recentActivityData.map((activity) => (
              <div key={activity.id} className="flex gap-3 pb-3 border-b border-gray-100 last:border-0">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-1.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-600">
                    {'building' in activity
                      ? (activity as any).building
                      : 'client' in activity
                      ? (activity as any).client
                      : 'Actividad'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      {/* Mapa de Puestos (Visual) */}
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <MapPin size={18} /> Ubicación de Puestos de Vigilancia
          </h3>
        </CardHeader>
        <CardBody>
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
            <div className="grid grid-cols-5 gap-4 w-full h-full p-6">
              {buildings.map((building) => (
                <div
                  key={building.id}
                  className={`rounded-lg flex items-center justify-center text-center p-4 transition-all hover:shadow-lg cursor-pointer ${
                    building.status === 'normal'
                      ? 'bg-green-100 text-green-900'
                      : building.status === 'under-observation'
                      ? 'bg-yellow-100 text-yellow-900'
                      : 'bg-red-100 text-red-900'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold">{building.name.split(' ')[0]}</p>
                    <p className="text-xs mt-1">{building.agentsAssigned} agentes</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
