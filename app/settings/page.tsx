'use client';

import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Tabs } from '@/components/ui/Tabs';
import { useState } from 'react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('cuenta');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Configuración</h1>
        <p className="text-gray-600">Gestiona tu cuenta y preferencias</p>
      </div>

      <Tabs
        tabs={[
          { label: 'Cuenta', id: 'cuenta' },
          { label: 'Usuarios', id: 'usuarios' },
          { label: 'Roles y Permisos', id: 'roles' },
          { label: 'Notificaciones', id: 'notificaciones' },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        {activeTab === 'cuenta' && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Información de Cuenta</h3>
              </CardHeader>
              <CardBody className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Nombre Completo"
                    value="Juan García"
                    readOnly
                  />
                  <Input
                    label="Email"
                    type="email"
                    value="juan@security.com"
                    readOnly
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Cambiar Contraseña</h4>
                  <div className="space-y-4">
                    <Input
                      label="Contraseña Actual"
                      type="password"
                      placeholder="••••••••"
                    />
                    <Input
                      label="Nueva Contraseña"
                      type="password"
                      placeholder="••••••••"
                    />
                    <Input
                      label="Confirmar Contraseña"
                      type="password"
                      placeholder="••••••••"
                    />
                    <Button variant="primary">Actualizar Contraseña</Button>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <Button variant="danger">Eliminar Cuenta</Button>
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === 'usuarios' && (
          <div>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Usuarios de la Plataforma</h3>
                  <Button variant="primary">Agregar Usuario</Button>
                </div>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 text-center py-8">
                  Gestión de usuarios internos del sistema
                </p>
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === 'roles' && (
          <div>
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Roles y Permisos</h3>
              </CardHeader>
              <CardBody className="space-y-4">
                {['Admin', 'Supervisor', 'Manager', 'Agente'].map((role) => (
                  <div key={role} className="p-4 border border-gray-200 rounded-lg">
                    <p className="font-semibold text-gray-900">{role}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Acceso a todas las funcionalidades correspondientes
                    </p>
                  </div>
                ))}
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === 'notificaciones' && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Preferencias de Notificación</h3>
              </CardHeader>
              <CardBody className="space-y-4">
                {[
                  { label: 'Alertas Críticas', enabled: true },
                  { label: 'Rondas Completadas', enabled: true },
                  { label: 'Reportes Pendientes', enabled: true },
                  { label: 'Noticiario Semanal', enabled: false },
                ].map((notification) => (
                  <div key={notification.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-900">{notification.label}</span>
                    <input
                      type="checkbox"
                      defaultChecked={notification.enabled}
                      className="w-4 h-4"
                    />
                  </div>
                ))}
              </CardBody>
            </Card>
          </div>
        )}
      </Tabs>
    </div>
  );
}
