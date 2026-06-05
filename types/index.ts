export interface Agent {
  id: string;
  name: string;
  badge: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive' | 'on-leave' | 'suspended';
  assignedBuilding: string;
  assignedClient: string;
  hireDate: string;
  department: string;
  role: string;
  salary: number;
  contractType: 'full-time' | 'part-time' | 'contractor';
  documents: string[];
  totalHours: number;
  overtimeHours: number;
  absences: number;
}

export interface WorkLog {
  id: string;
  agentId: string;
  agentName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  totalHours: number;
  overtime: number;
  status: 'completed' | 'incomplete' | 'pending';
  building: string;
  client: string;
  incidents: number;
}

export interface PayrollPeriod {
  id: string;
  startDate: string;
  endDate: string;
  status: 'draft' | 'approved' | 'paid';
  agentCount: number;
  totalAmount: number;
  createdAt: string;
}

export interface Round {
  id: string;
  name: string;
  building: string;
  client: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'failed';
  agentAssigned: string;
  scheduledTime: string;
  actualStartTime?: string;
  actualEndTime?: string;
  totalCheckpoints: number;
  completedCheckpoints: number;
  compliance: number;
  incidentsReported: number;
}

export interface Checkpoint {
  id: string;
  roundId: string;
  name: string;
  location: string;
  sequenceOrder: number;
  qrCode: string;
  scannedAt?: string;
  scannedBy: string;
  photo?: string;
  status: 'pending' | 'completed' | 'missed';
}

export interface Alert {
  id: string;
  type: 'round-miss' | 'agent-delayed' | 'equipment-failure' | 'security-breach';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  building: string;
  client: string;
  createdAt: string;
  status: 'open' | 'in-review' | 'resolved';
  assignedTo?: string;
}

export interface Emergency {
  id: string;
  agentId: string;
  agentName: string;
  building: string;
  location: string;
  timestamp: string;
  status: 'received' | 'in-progress' | 'resolved';
  priority: 'high' | 'critical';
  description: string;
  responseTime: string;
  supervisorAssigned?: string;
  actions: string[];
}

export interface Client {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'pending';
  contactPerson: string;
  email: string;
  phone: string;
  buildings: string[];
  monthlyFee: number;
  contractStartDate: string;
  contractEndDate: string;
  agreementType: 'basic' | 'premium' | 'enterprise';
}

export interface Building {
  id: string;
  name: string;
  address: string;
  city: string;
  client: string;
  floors: number;
  securityZones: number;
  agentsAssigned: number;
  status: 'normal' | 'under-observation' | 'critical';
  lastIncident?: string;
}

export interface Inventory {
  id: string;
  name: string;
  category: 'uniform' | 'equipment' | 'vehicle' | 'tool' | 'supplies';
  quantity: number;
  minStock: number;
  assignedTo?: string;
  lastMoved: string;
  status: 'available' | 'in-use' | 'damaged' | 'maintenance';
}

export interface Vehicle {
  id: string;
  plate: string;
  model: string;
  year: number;
  status: 'available' | 'in-use' | 'maintenance' | 'retired';
  assignedAgent?: string;
  mileage: number;
  nextMaintenance: string;
  lastMaintenance: string;
  maintenanceHistory: MaintenanceRecord[];
}

export interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  type: 'preventive' | 'corrective';
  date: string;
  description: string;
  cost: number;
  mechanic: string;
}

export interface Invoice {
  id: string;
  clientId: string;
  clientName: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  paidAmount: number;
  status: 'draft' | 'sent' | 'pending' | 'paid' | 'overdue';
  services: InvoiceService[];
}

export interface InvoiceService {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Report {
  id: string;
  createdBy: string;
  createdAt: string;
  building: string;
  client: string;
  title: string;
  content: string;
  category: 'incident' | 'routine' | 'emergency' | 'compliance';
  status: 'draft' | 'review' | 'approved' | 'sent';
}

export interface DashboardMetrics {
  activeAgents: number;
  completedRounds: number;
  failedRounds: number;
  activeAlerts: number;
  availableVehicles: number;
  activeClients: number;
  pendingInvoices: number;
  operationalCompliance: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'supervisor' | 'manager' | 'agent';
  avatar?: string;
  status: 'online' | 'offline' | 'away';
  lastLogin: string;
}
