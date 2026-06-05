'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Shield,
  BarChart3,
  Users,
  Clock,
  AlertTriangle,
  Zap,
  FileText,
  User,
  Package,
  Truck,
  CreditCard,
  Activity,
  Settings,
  HelpCircle,
  LogOut,
} from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', icon: BarChart3, href: '/dashboard' },
  { label: 'Nómina y Planilla', icon: Clock, href: '/nomina' },
  { label: 'Recursos Humanos', icon: Users, href: '/rrhh' },
  { label: 'Rondas de Seguridad', icon: Shield, href: '/rondas' },
  { label: 'Alertas Operativas', icon: AlertTriangle, href: '/alertas' },
  { label: 'Emergencias', icon: Zap, href: '/emergencias' },
  { label: 'Reportes', icon: FileText, href: '/reportes' },
  { label: 'Atención al Cliente', icon: User, href: '/clientes' },
  { label: 'Inventario', icon: Package, href: '/inventario' },
  { label: 'Facturación', icon: CreditCard, href: '/facturacion' },
  { label: 'Flota de Vehículos', icon: Truck, href: '/flota' },
  { label: 'Analítica', icon: Activity, href: '/analitica' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col shadow-lg sticky top-0">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Shield size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg">SecurityPro</h1>
            <p className="text-xs text-gray-400">Enterprise Suite</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white font-medium'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800 space-y-2">
        <Link
          href="/settings"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-all duration-200"
        >
          <Settings size={20} />
          <span className="text-sm">Configuración</span>
        </Link>
        <Link
          href="/help"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-all duration-200"
        >
          <HelpCircle size={20} />
          <span className="text-sm">Ayuda</span>
        </Link>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-all duration-200">
          <LogOut size={20} />
          <span className="text-sm">Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
}
