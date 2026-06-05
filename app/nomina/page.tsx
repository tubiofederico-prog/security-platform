'use client';

import { useState } from 'react';
import { Clock, Download, Eye, AlertCircle } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { Modal } from '@/components/ui/Modal';
import { workLogs, agents, payrollPeriods } from '@/data/mock-data';

export default function NominaPage() {
  const [activeTab, setActiveTab] = useState('registros');
  const [selectedDetail, setSelectedDetail] = useState<any>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const handleViewDetail = (log: any) => {
    setSelectedDetail(log);
    setIsDetailModalOpen(true);
  };

  const workLogColumns = [
    { header: 'Agente', accessor: 'agentName' },
    { header: 'Fecha', accessor: 'date' },
    { header: 'Entrada', accessor: 'checkIn' },
    { header: 'Salida', accessor: 'checkOut' },
    {
      header: 'Horas',
      accessor: 'totalHours',
      render: (value: number) => `${value}h`,
    },
    {
      header: 'Extras',
      accessor: 'overtime',
      render: (value: number) => `${value}h`,
    },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => {
        const variant =
          value === 'completed'
            ? 'success'
            : value === 'incomplete'
            ? 'danger'
            : 'warning';
        return <Badge variant={variant}>{value}</Badge>;
      },
    },
    {
      header: 'Acciones',
      accessor: 'id',
      render: (value: string, row: any) => (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => handleViewDetail(row)}
        >
          <Eye size={16} /> Ver
        </Button>
      ),
    },
  ];

  const payrollColumns = [
    { header: 'Período', accessor: 'id', render: (_value: any, row: any) => `${row.startDate} - ${row.endDate}` },
    { header: 'Agentes', accessor: 'agentCount' },
    {
      header: 'Total',
      accessor: 'totalAmount',
      render: (value: number) => `$${value.toLocaleString()}`,
    },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => {
        const variant =
          value === 'paid' ? 'success' : value === 'approved' ? 'info' : 'warning';
        return <Badge variant={variant}>{value}</Badge>;
      },
    },
    {
      header: 'Acciones',
      accessor: 'id',
      render: (value: string) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost">
            <Eye size={16} /> Ver
          </Button>
          <Button size="sm" variant="ghost">
            <Download size={16} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Nómina y Planilla
        </h1>
        <p className="text-gray-600">
          Gestión de registros de horas, cálculo de nómina y generación de planillas
        </p>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          { label: 'Registros de Horas', id: 'registros' },
          { label: 'Planillas', id: 'planillas' },
          { label: 'Reportes', id: 'reportes' },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        {activeTab === 'registros' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">
                    Registro de Horas Trabajadas
                  </h3>
                  <Button variant="primary">Nuevo Registro</Button>
                </div>
              </CardHeader>
              <CardBody>
                <Table columns={workLogColumns} data={workLogs} />
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === 'planillas' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">
                    Planillas por Período
                  </h3>
                  <Button variant="primary">Generar Planilla</Button>
                </div>
              </CardHeader>
              <CardBody>
                <Table columns={payrollColumns} data={payrollPeriods} />
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === 'reportes' && (
          <div className="grid grid-cols-3 gap-6">
            <Card hover onClick={() => {}}>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">
                  Reporte de Horas
                </h3>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-gray-600 mb-4">
                  Total de horas trabajadas por agente y período
                </p>
                <Button size="sm" variant="primary">
                  <Download size={16} /> Descargar
                </Button>
              </CardBody>
            </Card>

            <Card hover onClick={() => {}}>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">
                  Reporte de Incidencias
                </h3>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-gray-600 mb-4">
                  Resumen de incidentes laborales reportados
                </p>
                <Button size="sm" variant="primary">
                  <Download size={16} /> Descargar
                </Button>
              </CardBody>
            </Card>

            <Card hover onClick={() => {}}>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">
                  Reporte de Asistencia
                </h3>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-gray-600 mb-4">
                  Control de asistencia y ausencias mensuales
                </p>
                <Button size="sm" variant="primary">
                  <Download size={16} /> Descargar
                </Button>
              </CardBody>
            </Card>
          </div>
        )}
      </Tabs>

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Detalle de Jornada - ${selectedDetail?.agentName}`}
        size="md"
      >
        {selectedDetail && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Fecha</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedDetail.date}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Edificio</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedDetail.building}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Entrada</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedDetail.checkIn}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Salida</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedDetail.checkOut}
                </p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={18} className="text-blue-600" />
                <p className="font-semibold text-gray-900">Resumen de Horas</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Horas Normales</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedDetail.totalHours}h
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Horas Extras</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {selectedDetail.overtime}h
                  </p>
                </div>
              </div>
            </div>

            {selectedDetail.incidents > 0 && (
              <div className="bg-red-50 rounded-lg p-4 flex gap-3">
                <AlertCircle className="text-red-600 flex-shrink-0" size={18} />
                <div>
                  <p className="font-semibold text-red-900">
                    {selectedDetail.incidents} Incidencia(s) Reportada(s)
                  </p>
                  <p className="text-sm text-red-700">
                    Se requiere revisión de esta jornada
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button variant="primary" className="flex-1">
                Revisar Incidencia
              </Button>
              <Button variant="secondary">Cerrar</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
