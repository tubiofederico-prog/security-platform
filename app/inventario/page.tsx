'use client';

import { useState } from 'react';
import { Plus, AlertTriangle } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { inventory } from '@/data/mock-data';

export default function InventarioPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredInventory = inventory.filter(
    (item) =>
      (categoryFilter === 'all' || item.category === categoryFilter) &&
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLowStockItems = () => inventory.filter((item) => item.quantity < item.minStock);

  const columns = [
    { header: 'Nombre', accessor: 'name' },
    {
      header: 'Categoría',
      accessor: 'category',
      render: (value: string) => {
        const label = { uniform: 'Uniforme', equipment: 'Equipo', vehicle: 'Vehículo', tool: 'Herramienta', supplies: 'Suministros' }[value];
        return <Badge variant="info">{label}</Badge>;
      },
    },
    { header: 'Cantidad', accessor: 'quantity' },
    { header: 'Mínimo', accessor: 'minStock' },
    {
      header: 'Stock',
      accessor: 'quantity',
      render: (value: number, row: any) =>
        value < row.minStock ? (
          <Badge variant="danger">Bajo</Badge>
        ) : (
          <Badge variant="success">Ok</Badge>
        ),
    },
    { header: 'Asignado a', accessor: 'assignedTo', render: (v: string) => v || 'Almacén' },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => {
        const variants: { [key: string]: any } = {
          available: 'success',
          'in-use': 'info',
          damaged: 'danger',
          maintenance: 'warning',
        };
        return <Badge variant={variants[value]}>{value}</Badge>;
      },
    },
    {
      header: 'Acciones',
      accessor: 'id',
      render: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost">
            Salida
          </Button>
          <Button size="sm" variant="ghost">
            Entrada
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Inventario</h1>
        <p className="text-gray-600">Control de equipamiento y activos operativos</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-blue-600">{inventory.length}</p>
            <p className="text-sm text-gray-600">Total de Ítems</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-green-600">
              {inventory.filter((i) => i.status === 'available').length}
            </p>
            <p className="text-sm text-gray-600">Disponibles</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {inventory.filter((i) => i.status === 'in-use').length}
            </p>
            <p className="text-sm text-gray-600">En Uso</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-red-600">{getLowStockItems().length}</p>
            <p className="text-sm text-gray-600">Stock Bajo</p>
          </CardBody>
        </Card>
      </div>

      {getLowStockItems().length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
          <AlertTriangle className="text-yellow-600 flex-shrink-0" size={20} />
          <div>
            <p className="font-semibold text-yellow-900">
              {getLowStockItems().length} Ítems con Stock Bajo
            </p>
            <p className="text-sm text-yellow-700">Se requiere reposición urgente</p>
          </div>
        </div>
      )}

      <div className="flex gap-4">
        <Input
          placeholder="Buscar ítem..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <Select
          options={[
            { value: 'all', label: 'Todas las Categorías' },
            { value: 'uniform', label: 'Uniformes' },
            { value: 'equipment', label: 'Equipos' },
            { value: 'tool', label: 'Herramientas' },
            { value: 'supplies', label: 'Suministros' },
          ]}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        />
        <Button variant="primary">
          <Plus size={18} /> Nuevo Ítem
        </Button>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Control de Inventario</h3>
        </CardHeader>
        <CardBody>
          <Table columns={columns} data={filteredInventory} />
        </CardBody>
      </Card>
    </div>
  );
}
