'use client';

import { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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
import { ChartCard } from '@/components/common/ChartCard';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Select';

const performanceData = [
  { agent: 'Carlos M.', cumplimiento: 98, incidentes: 0 },
  { agent: 'María G.', cumplimiento: 95, incidentes: 1 },
  { agent: 'Juan L.', cumplimiento: 92, incidentes: 2 },
  { agent: 'Roberto F.', cumplimiento: 90, incidentes: 3 },
  { agent: 'Sofia R.', cumplimiento: 0, incidentes: 0 },
];

const revenueData = [
  { mes: 'Enero', ingresos: 40000, cobrado: 38000 },
  { mes: 'Febrero', ingresos: 42000, cobrado: 42000 },
  { mes: 'Marzo', ingresos: 41000, cobrado: 40500 },
  { mes: 'Abril', ingresos: 45000, cobrado: 45000 },
  { mes: 'Mayo', ingresos: 44000, cobrado: 42000 },
  { mes: 'Junio', ingresos: 46000, cobrado: 30000 },
];

const roundsData = [
  { mes: 'Enero', completadas: 120, fallidas: 5 },
  { mes: 'Febrero', completadas: 125, fallidas: 4 },
  { mes: 'Marzo', completadas: 118, fallidas: 7 },
  { mes: 'Abril', completadas: 130, fallidas: 3 },
  { mes: 'Mayo', completadas: 128, fallidas: 4 },
  { mes: 'Junio', completadas: 125, fallidas: 5 },
];

const clientsData = [
  { name: 'Centro Financiero', value: 15000, color: '#2563eb' },
  { name: 'Shopping Center', value: 8500, color: '#059669' },
  { name: 'Tech Park', value: 6200, color: '#f59e0b' },
  { name: 'Healthcare', value: 12000, color: '#7c3aed' },
  { name: 'Premium Living', value: 4500, color: '#ec4899' },
];

export default function AnaliticaPage() {
  const [period, setPeriod] = useState('6m');

  const kpis = [
    { label: 'Cumplimiento General', value: '92%', color: 'text-green-600' },
    { label: 'Tasa de Incidentes', value: '2.1%', color: 'text-red-600' },
    { label: 'Cobranza', value: '86%', color: 'text-blue-600' },
    { label: 'Disponibilidad de Agentes', value: '85%', color: 'text-purple-600' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Analítica</h1>
          <p className="text-gray-600">Dashboard analítico avanzado y KPIs operacionales</p>
        </div>
        <Select
          options={[
            { value: '1m', label: 'Último mes' },
            { value: '3m', label: 'Últimos 3 meses' },
            { value: '6m', label: 'Últimos 6 meses' },
            { value: '1y', label: 'Último año' },
          ]}
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="w-48"
        />
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <Card key={kpi.label}>
            <CardBody className="text-center">
              <p className={`text-4xl font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-sm text-gray-600 mt-2">{kpi.label}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-6">
        <ChartCard title="Ingresos vs Cobranza" subtitle="Últimos 6 meses">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mes" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
              <Legend />
              <Line type="monotone" dataKey="ingresos" stroke="#2563eb" strokeWidth={2} />
              <Line type="monotone" dataKey="cobrado" stroke="#059669" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Rondas Completadas vs Fallidas" subtitle="Últimos 6 meses">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={roundsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mes" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
              <Legend />
              <Bar dataKey="completadas" fill="#059669" />
              <Bar dataKey="fallidas" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-2 gap-6">
        <ChartCard title="Ingresos por Cliente" subtitle="Distribución actual">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={clientsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${value.toLocaleString()}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {clientsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `$${value?.toLocaleString?.() || value}`} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Desempeño de Agentes" subtitle="Cumplimiento vs Incidentes">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={performanceData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="agent" type="category" stroke="#6b7280" width={100} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
              <Bar dataKey="cumplimiento" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Métricas Detalladas */}
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Disponibilidad de Recursos</h3>
          </CardHeader>
          <CardBody className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Agentes Activos</span>
              <Badge variant="success">4/5</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Vehículos Disponibles</span>
              <Badge variant="info">2/3</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Equipos Funcionales</span>
              <Badge variant="success">8/8</Badge>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Cumplimiento Normativo</h3>
          </CardHeader>
          <CardBody className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 mb-1">Rondas Programadas</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '92%' }} />
              </div>
              <p className="text-xs text-gray-600 mt-1">92% completadas</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Documentación</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '88%' }} />
              </div>
              <p className="text-xs text-gray-600 mt-1">88% actualizada</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Incidencias por Tipo</h3>
          </CardHeader>
          <CardBody className="space-y-2">
            <p className="text-sm flex items-center justify-between">
              <span className="text-gray-600">Acceso No Autorizado</span>
              <Badge variant="danger">2</Badge>
            </p>
            <p className="text-sm flex items-center justify-between">
              <span className="text-gray-600">Retrasos de Agentes</span>
              <Badge variant="warning">3</Badge>
            </p>
            <p className="text-sm flex items-center justify-between">
              <span className="text-gray-600">Fallos de Equipo</span>
              <Badge variant="info">1</Badge>
            </p>
            <p className="text-sm flex items-center justify-between">
              <span className="text-gray-600">Otros</span>
              <Badge variant="secondary">1</Badge>
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
