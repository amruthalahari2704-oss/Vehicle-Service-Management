export type CaseStage = 
  | 'INTAKE'
  | 'INSPECTION_ESTIMATE'
  | 'CUSTOMER_APPROVAL'
  | 'SERVICE_EXECUTION'
  | 'QUALITY_COMPLETION'
  | 'RESOLVED';

export type CaseStatus =
  | 'New Request'
  | 'Awaiting Inspection'
  | 'Estimate in Progress'
  | 'Pending Customer Approval'
  | 'Estimate Approved'
  | 'Estimate Rejected'
  | 'Technician Assigned'
  | 'Work in Progress'
  | 'Quality Check'
  | 'Ready for Pickup'
  | 'Delivered & Closed'
  | 'Cancelled';

export type UserRole = 'customer' | 'service_advisor' | 'technician' | 'manager';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleTitle: string;
  serviceCentreId?: string;
  serviceCentreName?: string;
  bayNumber?: string;
  customerId?: string;
  avatar?: string;
  phone?: string;
  department?: string;
}

export interface PortalRoleConfig {
  id: UserRole;
  title: string;
  badge: string;
  headline: string;
  description: string;
  colorScheme: {
    primary: string;
    bgLight: string;
    border: string;
    text: string;
    badgeBg: string;
    gradient: string;
  };
  features: string[];
  loginInstruction: string;
  defaultEmail: string;
  defaultPass: string;
}

export type CasePriority = 'Standard' | 'Urgent' | 'Fleet Priority';

export type ServiceCategory =
  | 'Routine Maintenance'
  | 'Brake System'
  | 'Engine & Powertrain'
  | 'Battery & Electrical'
  | 'Tires & Wheel Alignment'
  | 'Suspension & Steering'
  | 'Climate Control / AC'
  | 'Transmission & Drivetrain'
  | 'Comprehensive 50-Point Inspection';

export interface VehicleInfo {
  vin: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  mileage: number;
  fuelType: 'Gasoline' | 'Diesel' | 'Hybrid' | 'Electric';
  color: string;
  transmission: 'Automatic' | 'Manual';
}

export interface CustomerInfo {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  preferredChannel: 'SMS' | 'Email' | 'Both';
  membershipTier: 'Standard' | 'Fleet VIP' | 'Corporate';
}

export interface ServiceCentre {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  phone: string;
  advisorCount: number;
  bayCount: number;
  operatingHours: string;
}

export interface InspectionItem {
  id: string;
  category: 'Safety & Brakes' | 'Engine & Fluids' | 'Electrical & Lights' | 'Tires & Wheels' | 'Suspension & Chassis' | 'Body & Glass';
  label: string;
  status: 'pass' | 'attention' | 'fail' | 'uninspected';
  notes?: string;
  recommendedAction?: string;
}

export interface EstimateLineItem {
  id: string;
  type: 'labor' | 'part' | 'diagnostic' | 'environmental_fee';
  description: string;
  quantity: number;
  unitPrice: number;
  laborHours?: number;
  hourlyRate?: number;
  total: number;
  isMandatory: boolean;
  isApproved: boolean;
  partNumber?: string;
}

export interface TechnicianTask {
  id: string;
  title: string;
  category: string;
  estimatedMinutes: number;
  actualMinutes?: number;
  status: 'pending' | 'in_progress' | 'completed' | 'flagged';
  assignedTechnician?: string;
  notes?: string;
  completedAt?: string;
}

export interface NotificationLog {
  id: string;
  caseId: string;
  recipient: string;
  channel: 'SMS' | 'Email' | 'Pega Push';
  triggerEvent: string;
  subject: string;
  message: string;
  timestamp: string;
  status: 'Sent' | 'Delivered' | 'Read';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: UserRole;
  action: string;
  stageFrom?: CaseStage;
  stageTo?: CaseStage;
  details: string;
}

export interface ServiceCase {
  id: string;
  caseNumber: string; // e.g. "CAS-2026-1082"
  createdAt: string;
  updatedAt: string;
  serviceCentreId: string;
  
  // Lifecycle Management
  currentStage: CaseStage;
  status: CaseStatus;
  priority: CasePriority;
  slaTargetHours: number;
  slaDeadline: string;
  isSlaBreached: boolean;

  // Actors
  customer: CustomerInfo;
  vehicle: VehicleInfo;
  serviceAdvisorName?: string;
  assignedTechnicianName?: string;
  bayNumber?: string;

  // Request Data
  serviceCategory: ServiceCategory;
  reportedIssues: string;
  customerPreferredDate: string;
  customerDropoffType: 'In-Person Drop-off' | 'Valet Pickup' | 'Towed In';
  
  // Inspection Data
  inspectionConductedBy?: string;
  inspectionDate?: string;
  inspectionNotes?: string;
  inspectionItems: InspectionItem[];
  inspectionScore?: number; // 0-100%

  // Estimate & Cost Data
  estimateCreatedDate?: string;
  estimateLineItems: EstimateLineItem[];
  partsSubtotal: number;
  laborSubtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalEstimateAmount: number;
  
  // Customer Approval
  approvalStatus: 'Pending' | 'Approved' | 'Rejected' | 'Not Required';
  approvalTimestamp?: string;
  customerSignature?: string;
  customerApprovalNotes?: string;
  rejectionReason?: string;

  // Execution & Work Orders
  serviceStartDate?: string;
  serviceCompletedDate?: string;
  technicianTasks: TechnicianTask[];
  technicianDiagnosticNotes?: string;

  // Quality Assurance & Handover
  qcInspectorName?: string;
  qcPassedDate?: string;
  qcChecklistComplete: boolean;
  customerPickupDate?: string;
  customerRating?: number;
  customerFeedback?: string;
  invoiceNumber?: string;

  // Communication & Audit
  notifications: NotificationLog[];
  auditTrail: AuditLog[];
}
