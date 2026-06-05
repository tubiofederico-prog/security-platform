'use client';

import { useState } from 'react';
import { Plus, Edit, Eye, Trash2, Briefcase } from 'lucide-react';
import { Card, CardBody, CardHeader, CardFooter } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Drawer } from '@/components/ui/Drawer';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { agents } from '@/data/mock-data';

export default function RRHHPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    building: '',
    client: '',
  });

  const filteredAgents = agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.badge.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetail = (agent: any) => {
    setSelectedAgent(agent);
    setIsDetailDrawerOpen(true);
  };

  const handleCreateAgent = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: '',
      building: '',
      client: '',
    });
    setIsCreateModalOpen(true);
  };

  const columns = [
    { header: 'Nombre', accessor: 'name' },
    { header: 'Badge', accessor: 'badge' },
    { header: 'Email', accessor: 'email' },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => {
        const variant =
          value === 'active'
            ? 'success'
            : value === 'on-leave'
            ? 'warning'
            : 'danger';
        return <Badge variant={variant}>{value}</Badge>;
      },
    },
    { header: 'Edificio', accessor: 'assignedBuilding' },
    { header: 'Rol', accessor: 'role' },
    {
      header: 'Acciones',
      accessor: 'id',
      render: (_value: any, row: any) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleViewDetail(row)}
          >
            <Eye size={16} />
          </Button>
          <Button size="sm" variant="ghost">
            <Edit size={16} />
          </Button>
          <Button size="sm" variant="ghost">
            <Trash2 size={16} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Recursos Humanos
          </h1>
          <p className="text-gray-600">
            Gestión integral de colaboradores y personal
          </p>
        </div>
        <Button variant="primary" size="lg" onClick={handleCreateAgent}>
          <Plus size={20} /> Nuevo Colaborador
        </Button>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <Input
          placeholder="Buscar por nombre o badge..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <Button variant="secondary">Filtrar</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-blue-600">{agents.length}</p>
            <p className="text-sm text-gray-600">Total de Colaboradores</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-green-600">
              {agents.filter((a) => a.status === 'active').length}
            </p>
            <p className="text-sm text-gray-600">Agentes Activos</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {agents.filter((a) => a.status === 'on-leave').length}
            </p>
            <p className="text-sm text-gray-600">En Licencia</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-red-600">
              {agents.filter((a) => a.status === 'suspended').length}
            </p>
            <p className="text-sm text-gray-600">Suspendidos</p>
          </CardBody>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">
            Registro de Colaboradores
          </h3>
        </CardHeader>
        <CardBody>
          <Table columns={columns} data={filteredAgents} />
        </CardBody>
      </Card>

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Nuevo Colaborador"
        size="lg"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Nombre Completo"
              placeholder="Juan García López"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <Input
              label="Email"
              type="email"
              placeholder="juan.garcia@security.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Teléfono"
              placeholder="+34 612345678"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
            <Select
              label="Posición"
              options={[
                { value: 'guard', label: 'Agente de Seguridad' },
                { value: 'supervisor', label: 'Supervisor' },
                { value: 'senior', label: 'Agente Senior' },
              ]}
              value={formData.position}
              onChange={(e) =>
                setFormData({ ...formData, position: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Edificio Asignado"
              options={[
                { value: 'torre-madrid', label: 'Torre Madrid' },
                { value: 'centro-comercial', label: 'Centro Comercial' },
                { value: 'hospital', label: 'Hospital Central' },
              ]}
              value={formData.building}
              onChange={(e) =>
                setFormData({ ...formData, building: e.target.value })
              }
            />
            <Select
              label="Cliente"
              options={[
                { value: 'financiero', label: 'Centro Financiero SA' },
                { value: 'shopping', label: 'Shopping Center Ltd' },
                { value: 'healthcare', label: 'Healthcare Network' },
              ]}
              value={formData.client}
              onChange={(e) =>
                setFormData({ ...formData, client: e.target.value })
              }
            />
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              El colaborador recibirá un email con las credenciales de acceso
            </p>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <Button variant="primary" className="flex-1">
              Crear Colaborador
            </Button>
            <Button
              variant="secondary"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Cancelar
            </Button>
          </div>
        </div>
      </Modal>

      {/* Detail Drawer */}
      <Drawer
        isOpen={isDetailDrawerOpen}
        onClose={() => setIsDetailDrawerOpen(false)}
        title="Perfil del Colaborador"
      >
        {selectedAgent && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <h3 className="text-2xl font-bold">{selectedAgent.name}</h3>
              <p className="text-blue-100 mt-1">{selectedAgent.role}</p>
              <Badge
                variant={
                  selectedAgent.status === 'active'
                    ? 'success'
                    : selectedAgent.status === 'on-leave'
                    ? 'warning'
                    : 'danger'
                }
              >
                {selectedAgent.status}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Información de Contacto</p>
              <div className="space-y-2 bg-gray-50 rounded-lg p-4">
                <p className="text-sm">
                  <span className="font-medium">Email:</span> {selectedAgent.email}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Teléfono:</span>{' '}
                  {selectedAgent.phone}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Información Laboral</p>
              <div className="space-y-2 bg-gray-50 rounded-lg p-4">
                <p className="text-sm">
                  <span className="font-medium">Edificio:</span>{' '}
                  {selectedAgent.assignedBuilding}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Cliente:</span>{' '}
                  {selectedAgent.assignedClient}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Tipo Contrato:</span>{' '}
                  {selectedAgent.contractType}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Fecha Contratación:</span>{' '}
                  {selectedAgent.hireDate}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Documentación</p>
              <div className="space-y-2">
                {selectedAgent.documents.map((doc: string) => (
                  <div
                    key={doc}
                    className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
                  >
                    <Briefcase size={16} className="text-blue-600" />
                    <span className="text-sm text-gray-900">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button variant="primary" className="flex-1">
                Editar Perfil
              </Button>
              <Button variant="ghost">Ver Historial</Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
