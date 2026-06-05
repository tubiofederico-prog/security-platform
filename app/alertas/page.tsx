'use client';

import { useState } from 'react';
import { AlertTriangle, Shield, CheckCircle, Clock } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { alerts, buildings } from '@/data/mock-data';

export default function AlertasPage() {
  const [filter, setFilter] = useState('all');
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<any>(null);

  const handleActionAlert = (alert: any) => {
    setSelectedAlert(alert);
    setIsActionModalOpen(true);
  };

  const getSeverityVariant = (severity: string) => {
    const variants: { [key: string]: any } = {
      critical: 'danger',
      high: 'warning',
      medium: 'info',
      low: 'success',
    };
    return variants[severity] || 'default';
  };

  const getTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      'round-miss': 'Ronda no completada',
      'agent-delayed': 'Agente retrasado',
      'equipment-failure': 'Fallo de equipo',
      'security-breach': 'Incumplimiento de seguridad',
    };
    return labels[type] || type;
  };

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === 'all') return true;
    if (filter === 'open') return alert.status === 'open';
    if (filter === 'critical') return alert.severity === 'critical';
    return true;
  });

  const columns = [
    {
      header: 'Tipo',
      accessor: 'type',
      render: (value: string) => getTypeLabel(value),
    },
    {
      header: 'Severidad',
      accessor: 'severity',
      render: (value: string) => (
        <Badge variant={getSeverityVariant(value)}>{value}</Badge>
      ),
    },
    { header: 'Edificio', accessor: 'building' },
    { header: 'Descripción', accessor: 'description' },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => (
        <Badge
          variant={
            value === 'open' ? 'danger' : value === 'in-review' ? 'warning' : 'success'
          }
        >
          {value}
        </Badge>
      ),
    },
    {
      header: 'Acciones',
      accessor: 'id',
      render: (_value: any, row: any) => (
        <Button
          size="sm"
          variant="primary"
          onClick={() => handleActionAlert(row)}
        >
          Atender
        </Button>
      ),
    },
  ];

  const criticalAlertsCount = alerts.filter((a) => a.severity === 'critical').length;
  const openAlertsCount = alerts.filter((a) => a.status === 'open').length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Alertas Operativas
        </h1>
        <p className="text-gray-600">
          Centro de control y monitoreo de incidencias críticas
        </p>
      </div>

      {/* Critical Alerts Banner */}
      {criticalAlertsCount > 0 && (
        <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
          <div className="flex items-center gap-4">
            <AlertTriangle className="text-red-600" size={32} />
            <div>
              <p className="text-lg font-semibold text-red-900">
                {criticalAlertsCount} Alerta(s) Crítica(s) Activa(s)
              </p>
              <p className="text-red-700 text-sm">
                Requieren atención inmediata del supervisor
              </p>
            </div>
            <Button variant="danger" className="ml-auto">
              Atender Ahora
            </Button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-red-600">{openAlertsCount}</p>
            <p className="text-sm text-gray-600">Alertas Abiertas</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-orange-600">
              {alerts.filter((a) => a.severity === 'high').length}
            </p>
            <p className="text-sm text-gray-600">Severidad Alta</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {alerts.filter((a) => a.status === 'in-review').length}
            </p>
            <p className="text-sm text-gray-600">En Revisión</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-green-600">
              {alerts.filter((a) => a.status === 'resolved').length}
            </p>
            <p className="text-sm text-gray-600">Resueltas</p>
          </CardBody>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <Select
          options={[
            { value: 'all', label: 'Todas las Alertas' },
            { value: 'open', label: 'Alertas Abiertas' },
            { value: 'critical', label: 'Críticas' },
          ]}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <Button variant="secondary">Exportar</Button>
      </div>

      {/* Alerts Table */}
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Registro de Alertas</h3>
        </CardHeader>
        <CardBody>
          <Table columns={columns} data={filteredAlerts} />
        </CardBody>
      </Card>

      {/* Building Status */}
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Estado de Edificios</h3>
        </CardHeader>
        <CardBody className="grid grid-cols-3 gap-4">
          {buildings.map((building) => (
            <div
              key={building.id}
              className={`p-4 rounded-lg border-2 ${
                building.status === 'normal'
                  ? 'bg-green-50 border-green-200'
                  : building.status === 'under-observation'
                  ? 'bg-yellow-50 border-yellow-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <p className="font-semibold text-gray-900">{building.name}</p>
              <p className="text-sm text-gray-600 mt-1">
                {building.agentsAssigned} agentes asignados
              </p>
              <Badge
                variant={
                  building.status === 'normal'
                    ? 'success'
                    : building.status === 'under-observation'
                    ? 'warning'
                    : 'danger'
                }
                className="mt-2"
              >
                {building.status}
              </Badge>
            </div>
          ))}
        </CardBody>
      </Card>

      {/* Action Modal */}
      <Modal
        isOpen={isActionModalOpen}
        onClose={() => setIsActionModalOpen(false)}
        title="Atender Alerta"
        size="lg"
      >
        {selectedAlert && (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Tipo de Alerta</p>
              <p className="text-lg font-semibold text-gray-900">
                {getTypeLabel(selectedAlert.type)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Severidad</p>
                <Badge variant={getSeverityVariant(selectedAlert.severity)}>
                  {selectedAlert.severity}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Estado</p>
                <Badge variant={selectedAlert.status === 'open' ? 'danger' : 'warning'}>
                  {selectedAlert.status}
                </Badge>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Descripción</p>
              <p className="text-gray-900">{selectedAlert.description}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Asignar a Supervisor</p>
              <Select
                placeholder="Seleccionar supervisor..."
                options={[
                  { value: 'supervisor1', label: 'Pedro García' },
                  { value: 'supervisor2', label: 'Manager Security' },
                  { value: 'supervisor3', label: 'Admin System' },
                ]}
              />
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Notas</p>
              <textarea
                className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Agregar notas sobre la acción a tomar..."
              />
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button variant="primary" className="flex-1">
                <Shield size={18} /> Escalar Alerta
              </Button>
              <Button variant="secondary">Cerrar Alerta</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
