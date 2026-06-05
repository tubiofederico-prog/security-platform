# 🛡️ SecurityPro - Plataforma de Gestión de Seguridad Privada

**Prototipo visual ultra premium** de una plataforma integral de gestión de seguridad privada con dashboard ejecutivo, 12 módulos completos, datos completamente mockeados y diseño corporate elegante.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🎯 Características Principales

### 📊 Dashboard Ejecutivo
- 9 KPIs en tiempo real
- 6 gráficos interactivos (Recharts)
- Actividad reciente
- Visualización de puestos de vigilancia

### 📦 12 Módulos Completos

| Módulo | Funcionalidades |
|--------|-----------------|
| **⏱️ Nómina y Planilla** | Registro de horas, cálculo automático, reportes |
| **👥 Recursos Humanos** | CRUD de colaboradores, perfiles, documentación |
| **🔄 Rondas de Seguridad** | Programación, QR, geolocalización, checkpoints |
| **⚠️ Alertas Operativas** | Centro de control, priorización, escalamiento |
| **🚨 Emergencias** | Botón de pánico, protocolo de emergencia, timeline |
| **📄 Reportes con IA** | Generación visual, corrección automática |
| **👤 Atención al Cliente** | Portal del cliente, seguimiento de casos |
| **📦 Inventario** | Control de equipamiento, alertas de stock |
| **💰 Facturación** | Gestión de facturas, seguimiento de cobros |
| **🚗 Flota de Vehículos** | Mantenimiento, historial, asignaciones |
| **📈 Analítica** | KPIs avanzados, comparativas, gráficos |
| **⚙️ Configuración** | Usuarios, roles, permisos, notificaciones |

### 🎨 Diseño Ultra Premium

- **Paleta**: Negro, Gris oscuro, Blanco, Azul profundo, Verde operativo, Rojo para alertas
- **Componentes**: Cards ejecutivas, Tablas limpias, Badges de estado, Modales, Drawers
- **Tipografía**: Moderna y legible
- **Espaciado**: Mucho espacio en blanco
- **Responsive**: Desktop-first, completamente funcional

### 💾 Datos Completamente Mockeados

- 5 agentes con información completa
- 4+ clientes activos
- 5+ edificios con diferentes estados
- 4+ alertas de diferentes severidades
- Registros de horas, rondas, emergencias
- Inventario, vehículos, facturas

---

## 🚀 Quick Start

### Requisitos
- Node.js 18+
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/federicotubio/security-pro.git
cd security-pro

# Instalar dependencias
npm install

# Ejecutar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Compilación para Producción

```bash
npm run build
npm run start
```

---

## 🔐 Credenciales de Demo

- **Email**: `admin@security.com`
- **Contraseña**: `password123`

---

## 📁 Estructura del Proyecto

```
security-pro/
├── app/
│   ├── dashboard/          # Dashboard ejecutivo
│   ├── nomina/             # Módulo de nómina
│   ├── rrhh/               # Recursos humanos
│   ├── rondas/             # Rondas de seguridad
│   ├── alertas/            # Alertas operativas
│   ├── emergencias/        # Panel de emergencias
│   ├── reportes/           # Reportes con IA
│   ├── clientes/           # Atención al cliente
│   ├── inventario/         # Control de inventario
│   ├── facturacion/        # Facturación y cobros
│   ├── flota/              # Flota de vehículos
│   ├── analitica/          # Dashboard analítico
│   ├── auth/               # Autenticación
│   ├── settings/           # Configuración
│   ├── help/               # Centro de ayuda
│   └── layout.tsx          # Layout principal
├── components/
│   ├── ui/                 # Componentes base (Button, Card, Table, etc.)
│   ├── common/             # Componentes reutilizables (StatCard, ChartCard)
│   └── layouts/            # Sidebar, Topbar, MainLayout
├── data/
│   └── mock-data.ts        # Datos mockeados
├── types/
│   └── index.ts            # Tipos TypeScript
└── public/                 # Activos estáticos
```

---

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 3
- **UI Components**: Componentes propios + Recharts
- **Icons**: Lucide React
- **Data**: Datos mockeados (sin API)
- **Deployment**: Vercel

---

## 📱 Navegación Principal

### Sidebar Menu
- 🏠 Dashboard
- ⏱️ Nómina y Planilla
- 👥 Recursos Humanos
- 🔄 Rondas de Seguridad
- ⚠️ Alertas Operativas
- 🚨 Emergencias
- 📄 Reportes
- 👤 Atención al Cliente
- 📦 Inventario
- 💰 Facturación
- 🚗 Flota
- 📈 Analítica
- ⚙️ Configuración
- ❓ Ayuda

---

## 🎯 Funcionalidades Destacadas

✅ **Todos los botones son funcionales** - Navegación, modales, drawers, cambios de estado  
✅ **Datos realistas y detallados** - Mockeados con información completa  
✅ **Componentes reutilizables** - Card, Table, Badge, Modal, Drawer, etc.  
✅ **Gráficos interactivos** - Recharts con múltiples tipos de visualización  
✅ **Responsive design** - Desktop-first, completamente adaptativo  
✅ **Navegación fluida** - Router de Next.js optimizado  
✅ **Estado visual claro** - Badges, indicadores, animaciones  

---

## 🚀 Deployment en Vercel

### Opción 1: GitHub Integration (Recomendado)

1. Pushea el código a GitHub
2. Ve a [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New" → "Project"
4. Importa `security-pro` desde GitHub
5. Click "Deploy"

### Opción 2: Via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

Tu app estará disponible en: `https://security-pro.vercel.app`

---

## 📊 Estadísticas del Proyecto

- **Líneas de código**: 5,000+
- **Componentes**: 15+
- **Páginas/Módulos**: 15
- **Datos mockeados**: 100+ registros
- **Gráficos**: 6 diferentes tipos
- **Tablas interactivas**: 10+
- **Modales/Drawers**: 20+

---

## 💡 Casos de Uso

Este prototipo es ideal para:

- ✅ Presentaciones a clientes de seguridad
- ✅ Demos de funcionalidades
- ✅ Base para desarrollo futuro
- ✅ Portfolio profesional
- ✅ Prototipado rápido
- ✅ Training y capacitación

---

## 📝 Próximas Mejoras

- [ ] Autenticación real (JWT/OAuth)
- [ ] Base de datos (PostgreSQL/MongoDB)
- [ ] APIs REST backend
- [ ] WebSocket para tiempo real
- [ ] Exportación PDF/Excel
- [ ] Notificaciones push
- [ ] Aplicación móvil (React Native)

---

## 📄 Licencia

MIT License - Ver [LICENSE](LICENSE) para más detalles.

---

## 👨‍💻 Autor

Desarrollado como prototipo visual premium con Next.js, React y Tailwind CSS.

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit los cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📞 Soporte

Para preguntas o problemas:
- Abre un issue en GitHub
- Revisa la [Guía de Deployment](DEPLOYMENT_GUIDE.md)
- Consulta la [documentación de Next.js](https://nextjs.org/docs)

---

**SecurityPro** - Gestión de seguridad privada, diseñada para la excelencia. 🛡️
