'use client';

import { useState } from 'react';
import { MapPin, Camera, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { Tabs } from '@/components/ui/Tabs';
import { rounds } from '@/data/mock-data';

export default function RondasPage() {
  const [activeTab, setActiveTab] = useState('programadas');
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedRound, setSelectedRound] = useState<any>(null);

  const handleViewDetail = (round: any) => {
    setSelectedRound(round);
    setIsDetailDrawerOpen(true);
  };

  const getStatusVariant = (status: string) => {
    const variants: { [key: string]: any } = {
      scheduled: 'warning',
      'in-progress': 'info',
      completed: 'success',
      failed: 'danger',
    };
    return variants[status] || 'default';
  };

  const columns = [
    { header: 'Nombre', accessor: 'name' },
    { header: 'Edificio', accessor: 'building' },
    { header: 'Agente', accessor: 'agentAssigned' },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => (
        <Badge variant={getStatusVariant(value)}>{value}</Badge>
      ),
    },
    {
      header: 'Cumplimiento',
      accessor: 'compliance',
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <div className="w-16 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{ width: `${value}%` }}
            />
          </div>
          <span className="text-sm">{value}%</span>
        </div>
      ),
    },
    {
      header: 'Acciones',
      accessor: 'id',
      render: (_value: any, row: any) => (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => handleViewDetail(row)}
        >
          Ver Detalle
        </Button>
      ),
    },
  ];

  const filteredRounds = {
    programadas: rounds.filter((r) => r.status === 'scheduled'),
    curso: rounds.filter((r) => r.status === 'in-progress'),
    completadas: rounds.filter((r) => r.status === 'completed'),
    fallidas: rounds.filter((r) => r.status === 'failed'),
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Rondas de Seguridad
        </h1>
        <p className="text-gray-600">
          Gestión, monitoreo y verificación de rondas operativas
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {filteredRounds.programadas.length}
            </p>
            <p className="text-sm text-gray-600">Programadas</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-blue-600">
              {filteredRounds.curso.length}
            </p>
            <p className="text-sm text-gray-600">En Curso</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-green-600">
              {filteredRounds.completadas.length}
            </p>
            <p className="text-sm text-gray-600">Completadas</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-red-600">
              {filteredRounds.fallidas.length}
            </p>
            <p className="text-sm text-gray-600">Fallidas</p>
          </CardBody>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          { label: 'Programadas', id: 'programadas' },
          { label: 'En Curso', id: 'curso' },
          { label: 'Completadas', id: 'completadas' },
          { label: 'Historial', id: 'fallidas' },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">
              {activeTab === 'programadas'
                ? 'Rondas Programadas'
                : activeTab === 'curso'
                ? 'Rondas en Curso'
                : activeTab === 'completadas'
                ? 'Rondas Completadas'
                : 'Historial de Rondas'}
            </h3>
          </CardHeader>
          <CardBody>
            <Table
              columns={columns}
              data={
                filteredRounds[
                  activeTab as keyof typeof filteredRounds
                ]
              }
            />
          </CardBody>
        </Card>
      </Tabs>

      {/* Detail Drawer */}
      <Drawer
        isOpen={isDetailDrawerOpen}
        onClose={() => setIsDetailDrawerOpen(false)}
        title="Detalle de Ronda"
      >
        {selectedRound && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-2">{selectedRound.name}</h3>
              <p className="text-blue-100">{selectedRound.building}</p>
              <Badge
                variant={getStatusVariant(selectedRound.status)}
                className="mt-3"
              >
                {selectedRound.status}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-3 font-semibold">Información General</p>
              <div className="space-y-2 bg-gray-50 rounded-lg p-4">
                <p className="text-sm">
                  <span className="font-medium">Agente Asignado:</span>{' '}
                  {selectedRound.agentAssigned}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Cliente:</span>{' '}
                  {selectedRound.client}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Horario Programado:</span>{' '}
                  {selectedRound.scheduledTime}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-3 font-semibold">Checkpoints</p>
              <div className="space-y-2">
                {Array.from({ length: selectedRound.totalCheckpoints }).map(
                  (_, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
                    >
                      {i < selectedRound.completedCheckpoints ? (
                        <CheckCircle2 size={18} className="text-green-600" />
                      ) : (
                        <XCircle size={18} className="text-gray-400" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Checkpoint {i + 1}
                        </p>
                        {i < selectedRound.completedCheckpoints && (
                          <p className="text-xs text-gray-500">Completado</p>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Cumplimiento</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{ width: `${selectedRound.compliance}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {selectedRound.compliance}% completado
              </p>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button variant="primary" className="flex-1">
                <CheckCircle2 size={18} /> Validar Ronda
              </Button>
              <Button variant="secondary">Ver Evidencia</Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
