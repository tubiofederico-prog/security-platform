'use client';

import { useState } from 'react';
import { Truck, Wrench, AlertTriangle, Eye } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { vehicles } from '@/data/mock-data';

export default function FlotaPage() {
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);

  const handleViewDetail = (vehicle: any) => {
    setSelectedVehicle(vehicle);
    setIsDetailDrawerOpen(true);
  };

  const getStatusVariant = (status: string) => {
    const variants: { [key: string]: any } = {
      available: 'success',
      'in-use': 'info',
      maintenance: 'warning',
      retired: 'danger',
    };
    return variants[status] || 'default';
  };

  const columns = [
    { header: 'Placa', accessor: 'plate' },
    { header: 'Modelo', accessor: 'model' },
    { header: 'Año', accessor: 'year' },
    { header: 'Asignado a', accessor: 'assignedAgent', render: (v: string) => v || 'Disponible' },
    { header: 'Kilometraje', accessor: 'mileage', render: (v: number) => `${v.toLocaleString()} km` },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => <Badge variant={getStatusVariant(value)}>{value}</Badge>,
    },
    {
      header: 'Próximo Mantenimiento',
      accessor: 'nextMaintenance',
    },
    {
      header: 'Acciones',
      accessor: 'id',
      render: (_value: any, row: any) => (
        <Button size="sm" variant="ghost" onClick={() => handleViewDetail(row)}>
          <Eye size={16} />
        </Button>
      ),
    },
  ];

  const maintenanceNeeded = vehicles.filter((v) => {
    const nextDate = new Date(v.nextMaintenance);
    const today = new Date();
    return nextDate <= new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Flota de Vehículos</h1>
        <p className="text-gray-600">Gestión de vehículos y control de mantenimiento</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-blue-600">{vehicles.length}</p>
            <p className="text-sm text-gray-600">Total de Vehículos</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-green-600">
              {vehicles.filter((v) => v.status === 'available').length}
            </p>
            <p className="text-sm text-gray-600">Disponibles</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {vehicles.filter((v) => v.status === 'in-use').length}
            </p>
            <p className="text-sm text-gray-600">En Uso</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-orange-600">
              {maintenanceNeeded.length}
            </p>
            <p className="text-sm text-gray-600">Mantenimiento Próximo</p>
          </CardBody>
        </Card>
      </div>

      {maintenanceNeeded.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex gap-3">
          <AlertTriangle className="text-orange-600 flex-shrink-0" size={20} />
          <div>
            <p className="font-semibold text-orange-900">
              {maintenanceNeeded.length} Vehículos Requieren Mantenimiento
            </p>
            <p className="text-sm text-orange-700">En los próximos 30 días</p>
          </div>
        </div>
      )}

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Gestión de Flota</h3>
        </CardHeader>
        <CardBody>
          <Table columns={columns} data={vehicles} />
        </CardBody>
      </Card>

      <Drawer
        isOpen={isDetailDrawerOpen}
        onClose={() => setIsDetailDrawerOpen(false)}
        title="Detalle del Vehículo"
      >
        {selectedVehicle && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <h3 className="text-2xl font-bold">{selectedVehicle.plate}</h3>
              <p className="text-blue-100 mt-1">
                {selectedVehicle.model} {selectedVehicle.year}
              </p>
              <Badge variant={getStatusVariant(selectedVehicle.status)} className="mt-3">
                {selectedVehicle.status}
              </Badge>
            </div>

            <div className="space-y-3 bg-gray-50 rounded-lg p-4">
              <p className="text-sm">
                <span className="font-medium">Kilometraje:</span>{' '}
                {selectedVehicle.mileage.toLocaleString()} km
              </p>
              <p className="text-sm">
                <span className="font-medium">Próximo Mantenimiento:</span>{' '}
                {selectedVehicle.nextMaintenance}
              </p>
              <p className="text-sm">
                <span className="font-medium">Último Mantenimiento:</span>{' '}
                {selectedVehicle.lastMaintenance}
              </p>
            </div>

            {selectedVehicle.assignedAgent && (
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Asignado a</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedVehicle.assignedAgent}
                </p>
              </div>
            )}

            <div>
              <p className="text-sm font-semibold text-gray-900 mb-3">
                Historial de Mantenimiento
              </p>
              <div className="space-y-2">
                {selectedVehicle.maintenanceHistory.map((record: any) => (
                  <div key={record.id} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-gray-900">{record.description}</p>
                      <p className="text-sm text-gray-600">${record.cost.toLocaleString()}</p>
                    </div>
                    <p className="text-xs text-gray-600">
                      {record.date} - {record.mechanic}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button variant="primary" className="flex-1">
                <Wrench size={18} /> Registrar Mantenimiento
              </Button>
              <Button variant="secondary">Asignar Agente</Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
