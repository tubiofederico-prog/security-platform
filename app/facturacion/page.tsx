'use client';

import { useState } from 'react';
import { DollarSign, Download, Eye } from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { Tabs } from '@/components/ui/Tabs';
import { invoices, clients } from '@/data/mock-data';

export default function FacturacionPage() {
  const [activeTab, setActiveTab] = useState('facturas');
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  const handleViewDetail = (invoice: any) => {
    setSelectedInvoice(invoice);
    setIsDetailDrawerOpen(true);
  };

  const getStatusVariant = (status: string) => {
    const variants: { [key: string]: any } = {
      paid: 'success',
      pending: 'warning',
      overdue: 'danger',
      draft: 'secondary',
      sent: 'info',
    };
    return variants[status] || 'default';
  };

  const totalFacturado = invoices.reduce((sum, i) => sum + i.amount, 0);
  const totalPagado = invoices.reduce((sum, i) => sum + i.paidAmount, 0);
  const totalPendiente = totalFacturado - totalPagado;

  const columns = [
    { header: 'Número', accessor: 'invoiceNumber' },
    { header: 'Cliente', accessor: 'clientName' },
    { header: 'Fecha', accessor: 'issueDate' },
    { header: 'Vencimiento', accessor: 'dueDate' },
    {
      header: 'Monto',
      accessor: 'amount',
      render: (value: number) => `$${value.toLocaleString()}`,
    },
    {
      header: 'Pagado',
      accessor: 'paidAmount',
      render: (value: number) => `$${value.toLocaleString()}`,
    },
    {
      header: 'Estado',
      accessor: 'status',
      render: (value: string) => <Badge variant={getStatusVariant(value)}>{value}</Badge>,
    },
    {
      header: 'Acciones',
      accessor: 'id',
      render: (_value: any, row: any) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => handleViewDetail(row)}>
            <Eye size={16} />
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
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Facturación</h1>
        <p className="text-gray-600">Gestión de facturas, cobros y contabilidad</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-blue-600">${totalFacturado.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total Facturado</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-green-600">${totalPagado.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total Pagado</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-orange-600">${totalPendiente.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Pendiente de Cobro</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-3xl font-bold text-red-600">
              {invoices.filter((i) => i.status === 'overdue').length}
            </p>
            <p className="text-sm text-gray-600">Facturas Vencidas</p>
          </CardBody>
        </Card>
      </div>

      <Tabs
        tabs={[
          { label: 'Facturas', id: 'facturas' },
          { label: 'Clientes', id: 'clientes' },
          { label: 'Reportes', id: 'reportes' },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        {activeTab === 'facturas' && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Todas las Facturas</h3>
                <Button variant="primary">Generar Factura</Button>
              </div>
            </CardHeader>
            <CardBody>
              <Table columns={columns} data={invoices} />
            </CardBody>
          </Card>
        )}

        {activeTab === 'clientes' && (
          <div className="grid grid-cols-2 gap-6">
            {clients.map((client) => (
              <Card key={client.id} hover>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">{client.name}</h3>
                </CardHeader>
                <CardBody className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Tarifa Mensual</p>
                    <p className="text-lg font-bold text-blue-600">
                      ${client.monthlyFee.toLocaleString()}
                    </p>
                  </div>
                  <Button variant="primary" className="w-full">
                    Generar Factura
                  </Button>
                </CardBody>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'reportes' && (
          <div className="grid grid-cols-3 gap-6">
            {[
              { title: 'Reporte de Cobros', icon: '💰' },
              { title: 'Reporte por Cliente', icon: '👥' },
              { title: 'Análisis de Ingresos', icon: '📊' },
            ].map((report) => (
              <Card key={report.title} hover>
                <CardBody className="text-center">
                  <p className="text-4xl mb-3">{report.icon}</p>
                  <p className="font-semibold text-gray-900 mb-3">{report.title}</p>
                  <Button variant="primary" size="sm">
                    Generar
                  </Button>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </Tabs>

      <Drawer
        isOpen={isDetailDrawerOpen}
        onClose={() => setIsDetailDrawerOpen(false)}
        title="Detalle de Factura"
      >
        {selectedInvoice && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <p className="text-sm text-blue-100">Factura</p>
              <h3 className="text-2xl font-bold">{selectedInvoice.invoiceNumber}</h3>
              <Badge variant={getStatusVariant(selectedInvoice.status)} className="mt-3">
                {selectedInvoice.status}
              </Badge>
            </div>

            <div className="space-y-3 bg-gray-50 rounded-lg p-4">
              <p className="text-sm">
                <span className="font-medium">Cliente:</span> {selectedInvoice.clientName}
              </p>
              <p className="text-sm">
                <span className="font-medium">Fecha Emisión:</span> {selectedInvoice.issueDate}
              </p>
              <p className="text-sm">
                <span className="font-medium">Fecha Vencimiento:</span> {selectedInvoice.dueDate}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-900 mb-3">Detalles de Servicios</p>
              {selectedInvoice.services.map((service: any, i: number) => (
                <div key={i} className="flex justify-between p-3 bg-gray-50 rounded-lg mb-2">
                  <div>
                    <p className="font-medium text-gray-900">{service.description}</p>
                    <p className="text-sm text-gray-600">
                      {service.quantity} x ${service.unitPrice.toLocaleString()}
                    </p>
                  </div>
                  <p className="font-bold text-gray-900">${service.total.toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex justify-between mb-3">
                <span className="font-medium">Total:</span>
                <span className="text-2xl font-bold text-blue-600">
                  ${selectedInvoice.amount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Pagado:</span>
                <span>${selectedInvoice.paidAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button variant="primary" className="flex-1">
                <DollarSign size={18} /> Registrar Pago
              </Button>
              <Button variant="ghost">
                <Download size={18} /> Descargar
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
