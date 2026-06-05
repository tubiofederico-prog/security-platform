'use client';

import { useState } from 'react';
import { Zap, MapPin, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Drawer } from '@/components/ui/Drawer';
import { Select } from '@/components/ui/Select';
import { emergencies } from '@/data/mock-data';

export default function EmergenciasPage() {
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedEmergency, setSelectedEmergency] = useState<any>(null);
  const [isPanicModalOpen, setIsPanicModalOpen] = useState(false);

  const handleViewDetail = (emergency: any) => {
    setSelectedEmergency(emergency);
    setIsDetailDrawerOpen(true);
  };

  const getPriorityVariant = (priority: string) => {
    return priority === 'critical' ? 'danger' : 'warning';
  };

  const getStatusVariant = (status: string) => {
    const variants: { [key: string]: any } = {
      'in-progress': 'warning',
      received: 'info',
      resolved: 'success',
    };
    return variants[status] || 'default';
  };

  const activeEmergencies = emergencies.filter((e) => e.status !== 'resolved');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Emergencias</h1>
          <p className="text-gray-600">
            Panel de control de eventos críticos y protocolo de respuesta
          </p>
        </div>
        <Button variant="danger" size="lg" onClick={() => setIsPanicModalOpen(true)}>
          <Zap size={20} /> Botón de Pánico
        </Button>
      </div>

      {/* Active Emergencies Alert */}
      {activeEmergencies.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
          <div className="flex items-center gap-4">
            <Zap className="text-red-600" size={32} />
            <div>
              <p className="text-lg font-semibold text-red-900">
                {activeEmergencies.length} Emergencia(s) Activa(s)
              </p>
              <p className="text-red-700 text-sm">Requieren atención inmediata</p>
            </div>
          </div>
        </div>
      )}

      {/* Active Emergencies Cards */}
      {activeEmergencies.map((emergency) => (
        <Card
          key={emergency.id}
          className="border-2 border-red-200 bg-red-50"
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
                <h3 className="text-lg font-semibold text-gray-900">
                  {emergency.description}
                </h3>
              </div>
              <Badge variant={getPriorityVariant(emergency.priority)}>
                {emergency.priority}
              </Badge>
            </div>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Agente Reportante</p>
                <p className="font-semibold text-gray-900">{emergency.agentName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Ubicación</p>
                <p className="font-semibold text-gray-900 flex items-center gap-1">
                  <MapPin size={16} /> {emergency.location}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Tiempo de Respuesta</p>
                <p className="font-semibold text-gray-900">{emergency.responseTime}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Estado</p>
                <Badge variant={getStatusVariant(emergency.status)}>
                  {emergency.status}
                </Badge>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Acciones Realizadas</p>
              <ul className="space-y-1">
                {emergency.actions.map((action, i) => (
                  <li key={i} className="text-sm text-gray-900 flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 pt-4 border-t border-red-200">
              <Button variant="primary" className="flex-1">
                Activar Protocolo de Emergencia
              </Button>
              <Button
                variant="secondary"
                onClick={() => handleViewDetail(emergency)}
              >
                Ver Detalles
              </Button>
            </div>
          </CardBody>
        </Card>
      ))}

      {activeEmergencies.length === 0 && (
        <div className="text-center py-12">
          <Zap className="text-green-600 mx-auto mb-4" size={48} />
          <p className="text-lg font-semibold text-gray-900 mb-1">
            Sin Emergencias Activas
          </p>
          <p className="text-gray-600">
            Todos los eventos han sido resueltos correctamente
          </p>
        </div>
      )}

      {/* Historial */}
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Historial de Emergencias</h3>
        </CardHeader>
        <CardBody className="space-y-3">
          {emergencies.map((emergency) => (
            <div
              key={emergency.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
              onClick={() => handleViewDetail(emergency)}
            >
              <div className="flex-1">
                <p className="font-medium text-gray-900">
                  {emergency.description}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {emergency.agentName} en {emergency.building}
                </p>
              </div>
              <div className="text-right">
                <Badge
                  variant={getStatusVariant(emergency.status)}
                  size="sm"
                >
                  {emergency.status}
                </Badge>
                <p className="text-xs text-gray-500 mt-1">
                  {emergency.timestamp}
                </p>
              </div>
            </div>
          ))}
        </CardBody>
      </Card>

      {/* Detail Drawer */}
      <Drawer
        isOpen={isDetailDrawerOpen}
        onClose={() => setIsDetailDrawerOpen(false)}
        title="Detalle de Emergencia"
      >
        {selectedEmergency && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-2">
                {selectedEmergency.description}
              </h3>
              <p className="text-red-100">
                {selectedEmergency.building}
              </p>
              <Badge
                variant={getPriorityVariant(selectedEmergency.priority)}
                className="mt-3"
              >
                {selectedEmergency.priority}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Agente Reportante</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedEmergency.agentName}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Ubicación Exacta</p>
                <p className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <MapPin size={18} className="text-red-600" />
                  {selectedEmergency.location}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-3 font-semibold">
                Timeline de Emergencia
              </p>
              <div className="space-y-3">
                <div className="flex gap-4">
                  <div className="w-3 h-3 bg-red-600 rounded-full mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Alerta Recibida</p>
                    <p className="text-sm text-gray-600">
                      {selectedEmergency.timestamp}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-3 h-3 bg-orange-600 rounded-full mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Protocolo Activado</p>
                    <p className="text-sm text-gray-600">Tiempo de Respuesta: {selectedEmergency.responseTime}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-3 font-semibold">
                Acciones Ejecutadas
              </p>
              <ul className="space-y-2">
                {selectedEmergency.actions.map((action: string, i: number) => (
                  <li key={i} className="flex items-center gap-2 text-gray-900">
                    <CheckCircle size={18} className="text-green-600 flex-shrink-0" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>

            {selectedEmergency.supervisorAssigned && (
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Supervisor Asignado</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedEmergency.supervisorAssigned}
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button variant="primary" className="flex-1">
                Generar Reporte
              </Button>
              <Button variant="ghost">Cerrar</Button>
            </div>
          </div>
        )}
      </Drawer>

      {/* Panic Button Modal */}
      <Modal
        isOpen={isPanicModalOpen}
        onClose={() => setIsPanicModalOpen(false)}
        title="Activar Botón de Pánico"
        size="md"
      >
        <div className="space-y-6">
          <div className="bg-red-50 rounded-lg p-6 text-center">
            <Zap className="text-red-600 mx-auto mb-3" size={48} />
            <p className="text-lg font-semibold text-red-900">
              Confirmar Activación
            </p>
            <p className="text-red-700 text-sm mt-2">
              Se notificará inmediatamente a todos los supervisores
            </p>
          </div>

          <Select
            label="Motivo de Emergencia"
            options={[
              { value: 'intrusion', label: 'Intrusión o Robo' },
              { value: 'health', label: 'Emergencia Médica' },
              { value: 'fire', label: 'Incendio' },
              { value: 'violence', label: 'Violencia' },
              { value: 'other', label: 'Otro' },
            ]}
            placeholder="Seleccionar motivo..."
          />

          <textarea
            className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            rows={4}
            placeholder="Descripción adicional del incidente..."
          />

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-900">
              ⚠️ Esta acción es irreversible y activará el protocolo de emergencia
              inmediatamente
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="danger" className="flex-1">
              <Zap size={18} /> Activar Pánico
            </Button>
            <Button
              variant="secondary"
              onClick={() => setIsPanicModalOpen(false)}
            >
              Cancelar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
