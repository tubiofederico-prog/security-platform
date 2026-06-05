'use client';

import { useState } from 'react';
import { Eye, Mail, Phone, Building2 } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { clients } from '@/data/mock-data';

export default function ClientesPage() {
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<any>(null);

  const handleViewDetail = (client: any) => {
    setSelectedClient(client);
    setIsDetailDrawerOpen(true);
  };

  const columns = [
    { header: 'Nombre', accessor: 'name' },
    { header: 'Contacto', accessor: 'contactPerson' },
    { header: 'Email', accessor: 'email' },
    { header: 'Teléfono', accessor: 'phone' },
    { header: 'Edificios', accessor: 'buildings', render: (value: string[]) => value.length },
    { header: 'Tarifa Mensual', accessor: 'monthlyFee', render: (value: number) => `$${value.toLocaleString()}` },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => (
        <Badge variant={value === 'active' ? 'success' : 'warning'}>{value}</Badge>
      ),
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Atención al Cliente
        </h1>
        <p className="text-gray-600">Portal de cliente y gestión de cuentas</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-blue-600">{clients.length}</p>
            <p className="text-sm text-gray-600">Total de Clientes</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-green-600">
              {clients.filter((c) => c.status === 'active').length}
            </p>
            <p className="text-sm text-gray-600">Clientes Activos</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-yellow-600">
              ${clients.reduce((sum, c) => sum + c.monthlyFee, 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">Ingresos Mensuales</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-purple-600">12</p>
            <p className="text-sm text-gray-600">Casos Pendientes</p>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Cartera de Clientes</h3>
        </CardHeader>
        <CardBody>
          <Table columns={columns} data={clients} />
        </CardBody>
      </Card>

      <Drawer
        isOpen={isDetailDrawerOpen}
        onClose={() => setIsDetailDrawerOpen(false)}
        title="Perfil del Cliente"
      >
        {selectedClient && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <h3 className="text-2xl font-bold">{selectedClient.name}</h3>
              <Badge variant={selectedClient.status === 'active' ? 'success' : 'warning'} className="mt-3">
                {selectedClient.status}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-3">Información de Contacto</p>
              <div className="space-y-3 bg-gray-50 rounded-lg p-4">
                <p className="flex items-center gap-2 text-sm">
                  <Mail size={16} className="text-blue-600" />
                  {selectedClient.email}
                </p>
                <p className="flex items-center gap-2 text-sm">
                  <Phone size={16} className="text-blue-600" />
                  {selectedClient.phone}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-3">Edificios Asignados</p>
              <div className="space-y-2">
                {selectedClient.buildings.map((building: string) => (
                  <div key={building} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <Building2 size={16} className="text-blue-600" />
                    <span className="text-sm">{building}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Tarifa Mensual</p>
              <p className="text-2xl font-bold text-blue-600">
                ${selectedClient.monthlyFee.toLocaleString()}
              </p>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button variant="primary" className="flex-1">
                Ver Reportes
              </Button>
              <Button variant="secondary">Editar Contrato</Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
