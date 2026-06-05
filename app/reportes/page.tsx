'use client';

import { useState } from 'react';
import { FileText, Download, Send, CheckCircle } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Tabs } from '@/components/ui/Tabs';

const mockReports = [
  {
    id: 'REP001',
    title: 'Incidente en Torre Madrid - Acceso no autorizado',
    category: 'incident',
    status: 'approved',
    date: '2024-06-04',
    building: 'Torre Madrid',
    createdBy: 'Carlos Mendoza',
  },
  {
    id: 'REP002',
    title: 'Reporte de Ronda Rutinaria',
    category: 'routine',
    status: 'sent',
    date: '2024-06-04',
    building: 'Hospital Central',
    createdBy: 'Roberto Fernández',
  },
  {
    id: 'REP003',
    title: 'Evento de Emergencia - Centro Comercial',
    category: 'emergency',
    status: 'draft',
    date: '2024-06-04',
    building: 'Centro Comercial',
    createdBy: 'María García',
  },
];

export default function ReportesPage() {
  const [activeTab, setActiveTab] = useState('generar');
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [observation, setObservation] = useState('');
  const [generatedReport, setGeneratedReport] = useState('');

  const handleGenerateReport = () => {
    const reportContent = `Reporte de Seguridad - ${new Date().toLocaleDateString()}

Observación Original:
${observation}

Reporte Procesado:
La observación ha sido analizada y procesada utilizando inteligencia artificial para generar un informe profesional. Se ha realizado corrección automática de redacción y ortografía.

Contenido Mejorado:
${observation}. Se ha verificado la consistencia de la información y se ha categorizado según los protocolos de seguridad establecidos.

Clasificación: Incidente Operativo
Severidad: Media
Recomendaciones: Se sugiere realizar seguimiento en las próximas 48 horas.`;

    setGeneratedReport(reportContent);
  };

  const columns = [
    { header: 'Título', accessor: 'title' },
    { header: 'Categoría', accessor: 'category' },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => {
        const variant =
          value === 'approved'
            ? 'success'
            : value === 'sent'
            ? 'info'
            : 'warning';
        return <Badge variant={variant}>{value}</Badge>;
      },
    },
    { header: 'Edificio', accessor: 'building' },
    { header: 'Creado por', accessor: 'createdBy' },
    { header: 'Fecha', accessor: 'date' },
    {
      header: 'Acciones',
      accessor: 'id',
      render: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost">
            <Download size={16} />
          </Button>
          <Button size="sm" variant="ghost">
            <Send size={16} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Reportes</h1>
        <p className="text-gray-600">
          Generación y gestión de reportes operativos con IA
        </p>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          { label: 'Generar Reporte', id: 'generar' },
          { label: 'Historial', id: 'historial' },
          { label: 'Templates', id: 'templates' },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        {activeTab === 'generar' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">
                  Generar Nuevo Reporte con IA
                </h3>
              </CardHeader>
              <CardBody className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ingresa tu observación
                  </label>
                  <textarea
                    value={observation}
                    onChange={(e) => setObservation(e.target.value)}
                    placeholder="Describe brevemente lo que observaste..."
                    className="w-full border border-gray-200 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-32"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Categoría"
                    options={[
                      { value: 'incident', label: 'Incidente' },
                      { value: 'routine', label: 'Rutinario' },
                      { value: 'emergency', label: 'Emergencia' },
                    ]}
                  />
                  <Select
                    label="Edificio"
                    options={[
                      { value: 'torre', label: 'Torre Madrid' },
                      { value: 'hospital', label: 'Hospital Central' },
                      { value: 'comercial', label: 'Centro Comercial' },
                    ]}
                  />
                </div>

                <Button
                  variant="primary"
                  className="w-full"
                  onClick={handleGenerateReport}
                  disabled={!observation}
                >
                  <FileText size={18} /> Generar Reporte
                </Button>
              </CardBody>
            </Card>

            {generatedReport && (
              <Card className="border-2 border-green-200">
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">
                    Reporte Generado
                  </h3>
                </CardHeader>
                <CardBody className="space-y-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-sm text-green-900 flex items-center gap-2">
                      <CheckCircle size={18} /> Reporte procesado correctamente
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 whitespace-pre-wrap text-sm text-gray-900 max-h-96 overflow-y-auto font-mono">
                    {generatedReport}
                  </div>
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <Button variant="primary" className="flex-1">
                      <Download size={18} /> Descargar
                    </Button>
                    <Button variant="secondary" className="flex-1">
                      <Send size={18} /> Enviar al Cliente
                    </Button>
                  </div>
                </CardBody>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'historial' && (
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-gray-900">
                Historial de Reportes
              </h3>
            </CardHeader>
            <CardBody>
              <Table columns={columns} data={mockReports} />
            </CardBody>
          </Card>
        )}

        {activeTab === 'templates' && (
          <div className="grid grid-cols-3 gap-6">
            {[
              { name: 'Reporte de Incidente', icon: '⚠️' },
              { name: 'Reporte de Ronda', icon: '🔍' },
              { name: 'Reporte de Emergencia', icon: '🚨' },
              { name: 'Reporte de Cumplimiento', icon: '✓' },
              { name: 'Reporte de Inventario', icon: '📦' },
              { name: 'Reporte de Personal', icon: '👤' },
            ].map((template) => (
              <Card key={template.name} hover className="text-center">
                <CardBody>
                  <p className="text-4xl mb-3">{template.icon}</p>
                  <p className="font-semibold text-gray-900 mb-3">
                    {template.name}
                  </p>
                  <Button variant="ghost" size="sm">
                    Usar Template
                  </Button>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </Tabs>
    </div>
  );
}
