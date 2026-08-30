import { AuthUser, PortalRoleConfig, UserRole } from '../types';

export const DEMO_USERS: Record<UserRole, AuthUser[]> = {
  customer: [
    {
      id: 'usr-cust-1',
      name: 'Jessica Reynolds',
      email: 'j.reynolds@example.com',
      role: 'customer',
      roleTitle: 'Vehicle Owner (Fleet VIP)',
      customerId: 'CUST-301',
      phone: '+1 (555) 234-8901',
      department: 'Individual Private Fleet',
      avatar: 'JR'
    },
    {
      id: 'usr-cust-2',
      name: 'Robert Sterling',
      email: 'r.sterling@apexlogistics.com',
      role: 'customer',
      roleTitle: 'Fleet Manager (Apex Logistics)',
      customerId: 'CUST-302',
      phone: '+1 (555) 441-9920',
      department: 'Apex Commercial Logistics',
      avatar: 'RS'
    },
    {
      id: 'usr-cust-3',
      name: 'Elena Rostova',
      email: 'elena.r@mobility.io',
      role: 'customer',
      roleTitle: 'Corporate Fleet Driver',
      customerId: 'CUST-304',
      phone: '+1 (555) 883-2019',
      department: 'Mobility.io Rideshare',
      avatar: 'ER'
    }
  ],
  service_advisor: [
    {
      id: 'usr-adv-1',
      name: 'Sarah Jenkins',
      email: 's.jenkins@urbanfleet.com',
      role: 'service_advisor',
      roleTitle: 'Senior Service Advisor',
      serviceCentreId: 'SC-CENTRAL',
      serviceCentreName: 'Central Operations Hub',
      phone: '+1 (555) 700-1102',
      department: 'Front-Desk Customer Service & Estimations',
      avatar: 'SJ'
    },
    {
      id: 'usr-adv-2',
      name: 'David Kim',
      email: 'd.kim@urbanfleet.com',
      role: 'service_advisor',
      roleTitle: 'Service Advisor & Estimator',
      serviceCentreId: 'SC-WEST',
      serviceCentreName: 'Metro West Service Centre',
      phone: '+1 (555) 700-1105',
      department: 'Intake Diagnostics & Customer Approvals',
      avatar: 'DK'
    }
  ],
  technician: [
    {
      id: 'usr-tech-1',
      name: 'Marcus Vance',
      email: 'm.vance@urbanfleet.com',
      role: 'technician',
      roleTitle: 'Master Diagnostic Technician',
      serviceCentreId: 'SC-CENTRAL',
      serviceCentreName: 'Central Operations Hub',
      bayNumber: 'Bay 02',
      phone: '+1 (555) 700-2201',
      department: 'Brake & Powertrain Mechanical Bay',
      avatar: 'MV'
    },
    {
      id: 'usr-tech-2',
      name: 'Alex Rivera',
      email: 'a.rivera@urbanfleet.com',
      role: 'technician',
      roleTitle: 'EV Powertrain & Battery Specialist',
      serviceCentreId: 'SC-CENTRAL',
      serviceCentreName: 'Central Operations Hub',
      bayNumber: 'Bay 04',
      phone: '+1 (555) 700-2204',
      department: 'High-Voltage & Electronics Bay',
      avatar: 'AR'
    },
    {
      id: 'usr-tech-3',
      name: 'Carlos Santana',
      email: 'c.santana@urbanfleet.com',
      role: 'technician',
      roleTitle: 'Suspension & Alignment Technician',
      serviceCentreId: 'SC-CENTRAL',
      serviceCentreName: 'Central Operations Hub',
      bayNumber: 'Bay 01',
      phone: '+1 (555) 700-2207',
      department: 'Chassis & Alignment Bay',
      avatar: 'CS'
    }
  ],
  manager: [
    {
      id: 'usr-mgr-1',
      name: 'Elena Vance',
      email: 'e.vance@urbanfleet.com',
      role: 'manager',
      roleTitle: 'Fleet Workshop Operations Lead',
      serviceCentreId: 'ALL',
      serviceCentreName: 'All Regional Centres',
      phone: '+1 (555) 700-9901',
      department: 'Regional Operations & Pega Workflow Governance',
      avatar: 'EV'
    },
    {
      id: 'usr-mgr-2',
      name: 'Arthur Pendelton',
      email: 'a.pendelton@urbanfleet.com',
      role: 'manager',
      roleTitle: 'Director of Service Quality & SLAs',
      serviceCentreId: 'ALL',
      serviceCentreName: 'Urban Fleet HQ',
      phone: '+1 (555) 700-9905',
      department: 'Quality Assurance & Compliance',
      avatar: 'AP'
    }
  ]
};

export const PORTAL_ROLE_CONFIGS: Record<UserRole, PortalRoleConfig> = {
  customer: {
    id: 'customer',
    title: 'Customer Portal',
    badge: 'Self-Service & Transparency',
    headline: 'Vehicle Owner & Fleet Client Portal',
    description: 'Raise maintenance requests, review multi-point inspection scores, authorize estimates with digital signatures, and track repair milestones in real time.',
    colorScheme: {
      primary: 'emerald-600',
      bgLight: 'bg-emerald-50/80',
      border: 'border-emerald-200',
      text: 'text-emerald-900',
      badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      gradient: 'from-emerald-600 to-teal-700'
    },
    features: [
      'Digital service request intake with priority routing',
      'Multi-point inspection breakdown with photo & test notes',
      'Line-item estimate approval & digital signature capture',
      'Live SMS / Email status tracking & pickup ready notifications'
    ],
    loginInstruction: 'Sign in with your registered customer email or use quick demo credentials.',
    defaultEmail: 'j.reynolds@example.com',
    defaultPass: 'customer123'
  },
  service_advisor: {
    id: 'service_advisor',
    title: 'Service Advisor',
    badge: 'Front-Desk & Intake Estimations',
    headline: 'Advisor Workshop Console',
    description: 'Perform vehicle walkarounds, conduct multi-point digital health inspections, generate itemized parts and labor pricing, and dispatch to customers for consent.',
    colorScheme: {
      primary: 'blue-600',
      bgLight: 'bg-blue-50/80',
      border: 'border-blue-200',
      text: 'text-blue-900',
      badgeBg: 'bg-blue-100 text-blue-800 border-blue-300',
      gradient: 'from-blue-600 to-indigo-700'
    },
    features: [
      '18-point vehicle health checklist with pass/fail tagging',
      'Automated labor matrix & parts catalog pricing engine',
      'Customer quote dispatch with automated Pega notifications',
      'Technician bay scheduling & priority work order routing'
    ],
    loginInstruction: 'Sign in with your advisor staff credentials or select a workshop station.',
    defaultEmail: 's.jenkins@urbanfleet.com',
    defaultPass: 'advisor123'
  },
  technician: {
    id: 'technician',
    title: 'Technical Bay',
    badge: 'Workshop Bay & Diagnostics Terminal',
    headline: 'Certified Technician Bay Terminal',
    description: 'Access digital work orders assigned to your bay, log diagnostic test findings, track actual wrench time against labor estimates, and submit for QC sign-off.',
    colorScheme: {
      primary: 'amber-600',
      bgLight: 'bg-amber-50/80',
      border: 'border-amber-200',
      text: 'text-amber-900',
      badgeBg: 'bg-amber-100 text-amber-800 border-amber-300',
      gradient: 'from-amber-600 to-orange-700'
    },
    features: [
      'Active Bay task checklist with live status toggles',
      'Wrench time stopwatch & labor hour discrepancy logging',
      'Diagnostic note recording & parts installation verification',
      'Automated hand-off to Quality Inspection stage'
    ],
    loginInstruction: 'Enter technician ID or select your assigned bay console to begin shift.',
    defaultEmail: 'm.vance@urbanfleet.com',
    defaultPass: 'tech123'
  },
  manager: {
    id: 'manager',
    title: 'Fleet Supervisor',
    badge: 'Operations Command & Governance',
    headline: 'Workshop Supervisor & Operations Command',
    description: 'Monitor end-to-end case lifecycles across all service centres, manage SLA compliance, audit stage transitions, resolve bottlenecks, and oversee QC releases.',
    colorScheme: {
      primary: 'purple-600',
      bgLight: 'bg-purple-50/80',
      border: 'border-purple-200',
      text: 'text-purple-900',
      badgeBg: 'bg-purple-100 text-purple-800 border-purple-300',
      gradient: 'from-purple-700 to-slate-900'
    },
    features: [
      'Global case lifecycle monitoring with SLA breach warnings',
      'Cross-centre bay capacity & technician utilization analytics',
      'Full audit trail inspection & manual lifecycle stage overrides',
      'Final invoice generation & vehicle release certification'
    ],
    loginInstruction: 'Authenticate with supervisor administrative credentials.',
    defaultEmail: 'e.vance@urbanfleet.com',
    defaultPass: 'super123'
  }
};
