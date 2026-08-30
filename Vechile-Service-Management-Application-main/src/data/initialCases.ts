import { ServiceCase } from '../types';
import { STANDARD_INSPECTION_ITEMS } from './inspectionTemplates';

export const INITIAL_CASES: ServiceCase[] = [
  // 1. Case in Customer Approval Stage
  {
    id: 'case-1042',
    caseNumber: 'CAS-2026-1042',
    createdAt: '2026-08-29T07:30:00Z',
    updatedAt: '2026-08-29T08:45:00Z',
    serviceCentreId: 'SC-CENTRAL',
    currentStage: 'CUSTOMER_APPROVAL',
    status: 'Pending Customer Approval',
    priority: 'Standard',
    slaTargetHours: 24,
    slaDeadline: '2026-08-30T08:45:00Z',
    isSlaBreached: false,

    customer: {
      id: 'CUST-301',
      name: 'Jessica Reynolds',
      email: 'j.reynolds@example.com',
      phone: '+1 (555) 234-8901',
      address: '742 Evergreen Terrace, Metro City',
      preferredChannel: 'Both',
      membershipTier: 'Fleet VIP'
    },
    vehicle: {
      vin: '4T1B11HK5PU928104',
      make: 'Toyota',
      model: 'RAV4 Hybrid AWD',
      year: 2023,
      licensePlate: '7XYZ892',
      mileage: 38450,
      fuelType: 'Hybrid',
      color: 'Magnetic Gray Metallic',
      transmission: 'Automatic'
    },
    serviceAdvisorName: 'Sarah Jenkins',
    assignedTechnicianName: 'Marcus Vance',
    bayNumber: 'Bay 02',

    serviceCategory: 'Brake System',
    reportedIssues: 'Squealing noise when applying moderate pressure on brakes at low speeds. Periodic warning icon on dashboard.',
    customerPreferredDate: '2026-08-29',
    customerDropoffType: 'In-Person Drop-off',

    inspectionConductedBy: 'Sarah Jenkins (Senior Service Advisor)',
    inspectionDate: '2026-08-29T08:15:00Z',
    inspectionNotes: 'Front brake pads worn down to 2mm (critical). Brake fluid shows mild moisture discoloration (3%). Rear pads at 6mm (good). Engine oil level optimal.',
    inspectionScore: 78,
    inspectionItems: STANDARD_INSPECTION_ITEMS.map((item) => {
      if (item.id === 'insp-1') {
        return { ...item, status: 'fail' as const, notes: 'Front pads 2mm remaining, rotors show minor groove ridges.', recommendedAction: 'Replace front pads & rotors' };
      }
      if (item.id === 'insp-6') {
        return { ...item, status: 'attention' as const, notes: 'Brake fluid test 3% moisture content.', recommendedAction: 'Perform DOT4 brake fluid purge' };
      }
      if (item.id === 'insp-17') {
        return { ...item, status: 'attention' as const, notes: 'Driver side wiper blade streaking.', recommendedAction: 'Replace hybrid wiper blades' };
      }
      return { ...item, status: 'pass' as const, notes: 'Within factory specifications.' };
    }),

    estimateCreatedDate: '2026-08-29T08:45:00Z',
    estimateLineItems: [
      {
        id: 'est-1',
        type: 'part',
        description: 'Toyota OEM Front Ceramic Brake Pad Set with Shims',
        quantity: 1,
        unitPrice: 128.00,
        total: 128.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'TOY-04465-42200'
      },
      {
        id: 'est-2',
        type: 'part',
        description: 'OEM Vented Front Brake Disc Rotors (Pair)',
        quantity: 2,
        unitPrice: 96.00,
        total: 192.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'TOY-43512-42100'
      },
      {
        id: 'est-3',
        type: 'labor',
        description: 'Front Brake System Overhaul, Caliper Pin Relube & Bedding',
        quantity: 1,
        unitPrice: 195.00,
        laborHours: 1.5,
        hourlyRate: 130.00,
        total: 195.00,
        isMandatory: true,
        isApproved: true
      },
      {
        id: 'est-4',
        type: 'part',
        description: 'DOT 4 High-Temp Synthetic Brake Fluid Purge & Flush',
        quantity: 1,
        unitPrice: 45.00,
        total: 45.00,
        isMandatory: false,
        isApproved: false,
        partNumber: 'FLD-DOT4-PURGE'
      },
      {
        id: 'est-5',
        type: 'part',
        description: 'All-Weather Premium Silicone Wiper Blade Pair (Optional)',
        quantity: 1,
        unitPrice: 38.00,
        total: 38.00,
        isMandatory: false,
        isApproved: false,
        partNumber: 'WIP-SIL-2616'
      }
    ],
    partsSubtotal: 320.00,
    laborSubtotal: 195.00,
    taxAmount: 42.49,
    discountAmount: 25.00, // VIP Discount
    totalEstimateAmount: 532.49,

    approvalStatus: 'Pending',
    
    technicianTasks: [
      {
        id: 't-1',
        title: 'Safely hoist vehicle and dismount front wheels',
        category: 'Safety & Brakes',
        estimatedMinutes: 15,
        status: 'pending'
      },
      {
        id: 't-2',
        title: 'Remove worn brake pads and surface rotors',
        category: 'Safety & Brakes',
        estimatedMinutes: 30,
        status: 'pending'
      },
      {
        id: 't-3',
        title: 'Install new OEM ceramic pads, rotors, and torque caliper pins',
        category: 'Safety & Brakes',
        estimatedMinutes: 35,
        status: 'pending'
      },
      {
        id: 't-4',
        title: 'Brake pedal hydraulic pressure test and road bedding test',
        category: 'Quality Check',
        estimatedMinutes: 20,
        status: 'pending'
      }
    ],

    qcChecklistComplete: false,

    notifications: [
      {
        id: 'notif-1',
        caseId: 'case-1042',
        recipient: 'j.reynolds@example.com / +1 (555) 234-8901',
        channel: 'SMS',
        triggerEvent: 'Request Intake Created',
        subject: 'Service Request Confirmed - Urban Fleet Operations',
        message: 'Hi Jessica, your Toyota RAV4 Hybrid (7XYZ892) service request has been logged as CAS-2026-1042 at Central Hub. Track status live at: https://ufo.fleet/track/CAS-1042',
        timestamp: '2026-08-29T07:31:00Z',
        status: 'Delivered'
      },
      {
        id: 'notif-2',
        caseId: 'case-1042',
        recipient: 'j.reynolds@example.com / +1 (555) 234-8901',
        channel: 'SMS',
        triggerEvent: 'Estimate Ready for Approval',
        subject: 'Inspection Complete & Estimate Ready for Review',
        message: 'Urban Fleet Operations: Sarah Jenkins has completed the multi-point inspection on your RAV4. Estimate: $532.49. Please review line items and approve to begin servicing: https://ufo.fleet/approve/CAS-1042',
        timestamp: '2026-08-29T08:46:00Z',
        status: 'Delivered'
      }
    ],
    auditTrail: [
      {
        id: 'audit-1',
        timestamp: '2026-08-29T07:30:00Z',
        actor: 'Jessica Reynolds',
        actorRole: 'customer',
        action: 'Case Created',
        stageTo: 'INTAKE',
        details: 'Customer initiated online service request for Brake System squealing.'
      },
      {
        id: 'audit-2',
        timestamp: '2026-08-29T08:15:00Z',
        actor: 'Sarah Jenkins',
        actorRole: 'service_advisor',
        action: 'Inspection Completed',
        stageFrom: 'INTAKE',
        stageTo: 'INSPECTION_ESTIMATE',
        details: 'Completed 18-point inspection. Vehicle health score: 78%. Front pads require urgent replacement.'
      },
      {
        id: 'audit-3',
        timestamp: '2026-08-29T08:45:00Z',
        actor: 'Sarah Jenkins',
        actorRole: 'service_advisor',
        action: 'Estimate Sent to Customer',
        stageFrom: 'INSPECTION_ESTIMATE',
        stageTo: 'CUSTOMER_APPROVAL',
        details: 'Generated itemized estimate ($532.49) with 3 mandatory items and 2 optional items. Triggered customer SMS notification.'
      }
    ]
  },

  // 2. Case in Service Execution Stage (Work in Progress in Bay)
  {
    id: 'case-1043',
    caseNumber: 'CAS-2026-1043',
    createdAt: '2026-08-29T06:00:00Z',
    updatedAt: '2026-08-29T09:10:00Z',
    serviceCentreId: 'SC-CENTRAL',
    currentStage: 'SERVICE_EXECUTION',
    status: 'Work in Progress',
    priority: 'Fleet Priority',
    slaTargetHours: 8,
    slaDeadline: '2026-08-29T14:00:00Z',
    isSlaBreached: false,

    customer: {
      id: 'CUST-302',
      name: 'Robert Sterling (Apex Logistics Fleet)',
      email: 'r.sterling@apexlogistics.com',
      phone: '+1 (555) 441-9920',
      address: '100 Terminal Boulevard, Dock 4',
      preferredChannel: 'Email',
      membershipTier: 'Corporate'
    },
    vehicle: {
      vin: '1FTFW1ED5NFA98122',
      make: 'Ford',
      model: 'F-150 SuperCrew Ecoboost',
      year: 2022,
      licensePlate: 'FLT-8841',
      mileage: 62100,
      fuelType: 'Gasoline',
      color: 'Oxford White',
      transmission: 'Automatic'
    },
    serviceAdvisorName: 'Michael Thorne',
    assignedTechnicianName: 'Elena Rostova',
    bayNumber: 'Bay 04 (Heavy Duty Lift)',

    serviceCategory: 'Routine Maintenance',
    reportedIssues: 'Fleet scheduled 60,000-mile major service: Full synthetic oil, transmission fluid exchange, spark plugs check, differential fluid inspection.',
    customerPreferredDate: '2026-08-29',
    customerDropoffType: 'Valet Pickup',

    inspectionConductedBy: 'Michael Thorne',
    inspectionDate: '2026-08-29T06:45:00Z',
    inspectionNotes: 'Vehicle in good mechanical order. Spark plug gap at limit, recommend replacement as part of 60k interval. Transmission fluid shows normal thermal degradation.',
    inspectionScore: 89,
    inspectionItems: STANDARD_INSPECTION_ITEMS.map((item) => ({ ...item, status: 'pass' as const })),

    estimateCreatedDate: '2026-08-29T07:05:00Z',
    estimateLineItems: [
      {
        id: 'est-11',
        type: 'part',
        description: 'Motorcraft SAE 5W-30 Full Synthetic Motor Oil (6 Qts)',
        quantity: 1,
        unitPrice: 62.00,
        total: 62.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'MC-XO-5W30-QFS'
      },
      {
        id: 'est-12',
        type: 'part',
        description: 'Ford OEM Motorcraft Oil Filter Element',
        quantity: 1,
        unitPrice: 16.50,
        total: 16.50,
        isMandatory: true,
        isApproved: true,
        partNumber: 'MC-FL-500S'
      },
      {
        id: 'est-13',
        type: 'part',
        description: 'Iridium Spark Plug Set (6 Cylinders)',
        quantity: 6,
        unitPrice: 18.00,
        total: 108.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'SP-578-IRID'
      },
      {
        id: 'est-14',
        type: 'labor',
        description: '60k Comprehensive Maintenance Labor & Spark Plug Installation',
        quantity: 1,
        unitPrice: 280.00,
        laborHours: 2.2,
        hourlyRate: 130.00,
        total: 280.00,
        isMandatory: true,
        isApproved: true
      }
    ],
    partsSubtotal: 186.50,
    laborSubtotal: 280.00,
    taxAmount: 38.48,
    discountAmount: 40.00,
    totalEstimateAmount: 464.98,

    approvalStatus: 'Approved',
    approvalTimestamp: '2026-08-29T07:20:00Z',
    customerSignature: 'R. Sterling (Apex Corp Authorized Signer)',
    customerApprovalNotes: 'Approved full package. Need vehicle returned before 3:00 PM for evening delivery routes.',

    serviceStartDate: '2026-08-29T08:00:00Z',
    technicianDiagnosticNotes: 'Old spark plugs removed; gap had expanded to 0.048 in. New plugs torqued to 15 lb-ft with anti-seize. Fresh synthetic oil filled to 6.0 qt spec.',
    technicianTasks: [
      {
        id: 't-11',
        title: 'Safety lift vehicle, drain engine oil and replace filter',
        category: 'Engine & Fluids',
        estimatedMinutes: 20,
        actualMinutes: 18,
        status: 'completed',
        completedAt: '2026-08-29T08:22:00Z',
        assignedTechnician: 'Elena Rostova'
      },
      {
        id: 't-12',
        title: 'Remove coil packs and install 6 new Iridium spark plugs',
        category: 'Engine & Fluids',
        estimatedMinutes: 45,
        actualMinutes: 40,
        status: 'completed',
        completedAt: '2026-08-29T09:05:00Z',
        assignedTechnician: 'Elena Rostova'
      },
      {
        id: 't-13',
        title: 'Check transmission & differential fluid levels; inspect universal joints',
        category: 'Drivetrain',
        estimatedMinutes: 25,
        status: 'in_progress',
        assignedTechnician: 'Elena Rostova'
      },
      {
        id: 't-14',
        title: 'ECU service reminder reset & multi-point post-service scan',
        category: 'Electronics',
        estimatedMinutes: 15,
        status: 'pending',
        assignedTechnician: 'Elena Rostova'
      }
    ],

    qcChecklistComplete: false,

    notifications: [
      {
        id: 'notif-11',
        caseId: 'case-1043',
        recipient: 'r.sterling@apexlogistics.com',
        channel: 'Email',
        triggerEvent: 'Work Authorized & Begun',
        subject: 'Service Begun - Ford F-150 (FLT-8841)',
        message: 'Your approval was received. Technician Elena Rostova has commenced work in Bay 04. Estimated completion: 12:30 PM.',
        timestamp: '2026-08-29T08:01:00Z',
        status: 'Delivered'
      }
    ],
    auditTrail: [
      {
        id: 'audit-11',
        timestamp: '2026-08-29T06:00:00Z',
        actor: 'Robert Sterling',
        actorRole: 'customer',
        action: 'Case Created',
        stageTo: 'INTAKE',
        details: 'Corporate fleet scheduled 60k maintenance.'
      },
      {
        id: 'audit-12',
        timestamp: '2026-08-29T07:20:00Z',
        actor: 'Robert Sterling',
        actorRole: 'customer',
        action: 'Customer Approval Captured',
        stageFrom: 'CUSTOMER_APPROVAL',
        stageTo: 'SERVICE_EXECUTION',
        details: 'Authorized $464.98 work order via corporate email authorization.'
      },
      {
        id: 'audit-13',
        timestamp: '2026-08-29T08:00:00Z',
        actor: 'Elena Rostova',
        actorRole: 'technician',
        action: 'Service Started in Bay 04',
        stageTo: 'SERVICE_EXECUTION',
        details: 'Vehicle positioned on Bay 04 heavy lift. Work order active.'
      }
    ]
  },

  // 3. Case in Quality & Completion Stage (Ready for Pickup, Automated notification sent)
  {
    id: 'case-1044',
    caseNumber: 'CAS-2026-1044',
    createdAt: '2026-08-28T14:00:00Z',
    updatedAt: '2026-08-29T08:30:00Z',
    serviceCentreId: 'SC-CENTRAL',
    currentStage: 'QUALITY_COMPLETION',
    status: 'Ready for Pickup',
    priority: 'Standard',
    slaTargetHours: 24,
    slaDeadline: '2026-08-29T14:00:00Z',
    isSlaBreached: false,

    customer: {
      id: 'CUST-303',
      name: 'Dr. Anita Desai',
      email: 'anita.desai@medcenter.org',
      phone: '+1 (555) 781-4320',
      address: '22 Ocean Promenade, Metro City',
      preferredChannel: 'SMS',
      membershipTier: 'Standard'
    },
    vehicle: {
      vin: '5YJ3E1EB7MF829103',
      make: 'Tesla',
      model: 'Model Y Long Range AWD',
      year: 2023,
      licensePlate: 'EV-QUIET',
      mileage: 24900,
      fuelType: 'Electric',
      color: 'Pearl White Multi-Coat',
      transmission: 'Automatic'
    },
    serviceAdvisorName: 'Sarah Jenkins',
    assignedTechnicianName: 'Samira Patel',
    bayNumber: 'Bay 06 (EV Certified Station)',

    serviceCategory: 'Climate Control / AC',
    reportedIssues: 'Musty odor coming from HVAC air vents during air conditioning operation. Wiper fluid low.',
    customerPreferredDate: '2026-08-28',
    customerDropoffType: 'In-Person Drop-off',

    inspectionConductedBy: 'Sarah Jenkins',
    inspectionDate: '2026-08-28T15:00:00Z',
    inspectionNotes: 'HVAC evaporator core inspected with borescope; biological mold buildup on coils. HEPA intake and cabin microfilters clogged with pine needles.',
    inspectionScore: 92,
    inspectionItems: STANDARD_INSPECTION_ITEMS.map((item) => ({ ...item, status: 'pass' as const })),

    estimateCreatedDate: '2026-08-28T15:30:00Z',
    estimateLineItems: [
      {
        id: 'est-21',
        type: 'part',
        description: 'OEM Dual High-Efficiency HEPA Cabin Air Filters',
        quantity: 1,
        unitPrice: 68.00,
        total: 68.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'TSL-1107681-00-A'
      },
      {
        id: 'est-22',
        type: 'part',
        description: 'Kool-It Evaporator Coil Anti-Bacterial Sanitizer Foam',
        quantity: 1,
        unitPrice: 24.50,
        total: 24.50,
        isMandatory: true,
        isApproved: true,
        partNumber: 'CHEM-KOOL-99'
      },
      {
        id: 'est-23',
        type: 'labor',
        description: 'HVAC Duct Cleanse, Evaporator Foam Treatment & Microfilter Fit',
        quantity: 1,
        unitPrice: 145.00,
        laborHours: 1.1,
        hourlyRate: 130.00,
        total: 145.00,
        isMandatory: true,
        isApproved: true
      }
    ],
    partsSubtotal: 92.50,
    laborSubtotal: 145.00,
    taxAmount: 19.59,
    discountAmount: 0,
    totalEstimateAmount: 257.09,

    approvalStatus: 'Approved',
    approvalTimestamp: '2026-08-28T16:00:00Z',
    customerSignature: 'Anita Desai',

    serviceStartDate: '2026-08-29T07:15:00Z',
    serviceCompletedDate: '2026-08-29T08:15:00Z',
    technicianDiagnosticNotes: 'HVAC evaporator foam treatment executed for 30 minutes. Airflow aroma clear and fresh. High-voltage battery health diagnostic at 97.8%.',
    technicianTasks: [
      {
        id: 't-21',
        title: 'Remove glovebox trim and extract old cabin filters',
        category: 'Cabin & Climate',
        estimatedMinutes: 20,
        actualMinutes: 18,
        status: 'completed',
        completedAt: '2026-08-29T07:35:00Z',
        assignedTechnician: 'Samira Patel'
      },
      {
        id: 't-22',
        title: 'Inject evaporator disinfectant foam through drain tube',
        category: 'Cabin & Climate',
        estimatedMinutes: 30,
        actualMinutes: 28,
        status: 'completed',
        completedAt: '2026-08-29T08:05:00Z',
        assignedTechnician: 'Samira Patel'
      },
      {
        id: 't-23',
        title: 'Install new dual HEPA filters and verify temperature drop',
        category: 'Cabin & Climate',
        estimatedMinutes: 15,
        actualMinutes: 10,
        status: 'completed',
        completedAt: '2026-08-29T08:15:00Z',
        assignedTechnician: 'Samira Patel'
      }
    ],

    qcInspectorName: 'Michael Thorne (Service Lead)',
    qcPassedDate: '2026-08-29T08:28:00Z',
    qcChecklistComplete: true,
    invoiceNumber: 'INV-2026-8812',

    notifications: [
      {
        id: 'notif-21',
        caseId: 'case-1044',
        recipient: 'anita.desai@medcenter.org / +1 (555) 781-4320',
        channel: 'SMS',
        triggerEvent: 'Vehicle Ready for Pickup',
        subject: 'Your Vehicle is Ready! - Urban Fleet Operations',
        message: 'Great news Dr. Anita! Your Tesla Model Y (EV-QUIET) service is complete and verified by QC. It is parked in Ready Bay #02 at Central Hub. Total: $257.09. Pickup anytime before 8:00 PM.',
        timestamp: '2026-08-29T08:30:00Z',
        status: 'Delivered'
      }
    ],
    auditTrail: [
      {
        id: 'audit-21',
        timestamp: '2026-08-28T14:00:00Z',
        actor: 'Dr. Anita Desai',
        actorRole: 'customer',
        action: 'Case Created',
        stageTo: 'INTAKE',
        details: 'Intake created for HVAC odor.'
      },
      {
        id: 'audit-22',
        timestamp: '2026-08-29T08:15:00Z',
        actor: 'Samira Patel',
        actorRole: 'technician',
        action: 'Service Work Completed',
        stageTo: 'QUALITY_COMPLETION',
        details: 'All work order tasks completed. Moved to Quality Assurance.'
      },
      {
        id: 'audit-23',
        timestamp: '2026-08-29T08:30:00Z',
        actor: 'System Automation',
        actorRole: 'manager',
        action: 'QC Sign-off & Automated Notification Fired',
        stageTo: 'QUALITY_COMPLETION',
        details: 'QC Passed. Generated Invoice INV-2026-8812. Sent automated SMS notification to customer.'
      }
    ]
  },

  // 4. Case in Stage 1 (New Request Intake)
  {
    id: 'case-1045',
    caseNumber: 'CAS-2026-1045',
    createdAt: '2026-08-29T09:05:00Z',
    updatedAt: '2026-08-29T09:05:00Z',
    serviceCentreId: 'SC-NORTH',
    currentStage: 'INTAKE',
    status: 'New Request',
    priority: 'Urgent',
    slaTargetHours: 2,
    slaDeadline: '2026-08-29T11:05:00Z',
    isSlaBreached: false,

    customer: {
      id: 'CUST-304',
      name: 'Carlos Mendoza',
      email: 'carlos.mendoza@quickcourier.com',
      phone: '+1 (555) 602-8819',
      address: '55 Express Way, Northport',
      preferredChannel: 'SMS',
      membershipTier: 'Standard'
    },
    vehicle: {
      vin: '1GC4YAE75MF109822',
      make: 'Chevrolet',
      model: 'Silverado 1500 V8',
      year: 2021,
      licensePlate: '9TRK420',
      mileage: 78900,
      fuelType: 'Gasoline',
      color: 'Summit White',
      transmission: 'Automatic'
    },

    serviceCategory: 'Engine & Powertrain',
    reportedIssues: 'Check Engine Light flashing with noticeable vibration and metallic clicking noise from top cylinder head under hard acceleration.',
    customerPreferredDate: '2026-08-29',
    customerDropoffType: 'Towed In',

    inspectionItems: STANDARD_INSPECTION_ITEMS.map((item) => ({ ...item })),
    estimateLineItems: [],
    partsSubtotal: 0,
    laborSubtotal: 0,
    taxAmount: 0,
    discountAmount: 0,
    totalEstimateAmount: 0,
    approvalStatus: 'Pending',
    technicianTasks: [],
    qcChecklistComplete: false,

    notifications: [
      {
        id: 'notif-31',
        caseId: 'case-1045',
        recipient: 'carlos.mendoza@quickcourier.com / +1 (555) 602-8819',
        channel: 'SMS',
        triggerEvent: 'Request Intake Created',
        subject: 'Service Request Confirmed - Urban Fleet Operations',
        message: 'Hi Carlos, we received your urgent service request for Chevy Silverado (9TRK420). A service advisor at North Express Bay will begin vehicle intake inspection shortly. Case: CAS-2026-1045.',
        timestamp: '2026-08-29T09:05:30Z',
        status: 'Delivered'
      }
    ],
    auditTrail: [
      {
        id: 'audit-31',
        timestamp: '2026-08-29T09:05:00Z',
        actor: 'Carlos Mendoza',
        actorRole: 'customer',
        action: 'Case Created',
        stageTo: 'INTAKE',
        details: 'Urgent intake case created online (Towed in delivery).'
      }
    ]
  },

  // 5. Case in Resolved & Closed Stage
  {
    id: 'case-1041',
    caseNumber: 'CAS-2026-1041',
    createdAt: '2026-08-27T09:00:00Z',
    updatedAt: '2026-08-28T17:30:00Z',
    serviceCentreId: 'SC-CENTRAL',
    currentStage: 'RESOLVED',
    status: 'Delivered & Closed',
    priority: 'Standard',
    slaTargetHours: 24,
    slaDeadline: '2026-08-28T09:00:00Z',
    isSlaBreached: false,

    customer: {
      id: 'CUST-305',
      name: 'Brandon Hughes',
      email: 'b.hughes@techcorp.io',
      phone: '+1 (555) 902-1188',
      address: '304 Silicon Row, Metro City',
      preferredChannel: 'Email',
      membershipTier: 'Fleet VIP'
    },
    vehicle: {
      vin: 'WBA5R1C56KAH82190',
      make: 'BMW',
      model: '330i xDrive M-Sport',
      year: 2022,
      licensePlate: 'BM-330X',
      mileage: 31200,
      fuelType: 'Gasoline',
      color: 'Portimao Blue Metallic',
      transmission: 'Automatic'
    },
    serviceAdvisorName: 'Sarah Jenkins',
    assignedTechnicianName: 'David Chen',
    bayNumber: 'Bay 01',

    serviceCategory: 'Tires & Wheel Alignment',
    reportedIssues: 'Vehicle pulls slightly to the right at highway speeds (65+ mph). Tire rotation and alignment check.',
    customerPreferredDate: '2026-08-27',
    customerDropoffType: 'In-Person Drop-off',

    inspectionConductedBy: 'Sarah Jenkins',
    inspectionDate: '2026-08-27T10:00:00Z',
    inspectionNotes: 'Front right toe out by +0.32 degrees. Tire tread wear even across four Michelin Pilot Sport 4S tires. Suspension components tight.',
    inspectionScore: 96,
    inspectionItems: STANDARD_INSPECTION_ITEMS.map((item) => ({ ...item, status: 'pass' as const })),

    estimateCreatedDate: '2026-08-27T10:30:00Z',
    estimateLineItems: [
      {
        id: 'est-31',
        type: 'labor',
        description: 'Computerized 4-Wheel Laser Alignment Calibration',
        quantity: 1,
        unitPrice: 149.00,
        laborHours: 1.0,
        hourlyRate: 149.00,
        total: 149.00,
        isMandatory: true,
        isApproved: true
      },
      {
        id: 'est-32',
        type: 'labor',
        description: 'Dynamic High-Speed Road-Force Wheel Balancing & Rotation',
        quantity: 1,
        unitPrice: 80.00,
        laborHours: 0.6,
        hourlyRate: 130.00,
        total: 80.00,
        isMandatory: true,
        isApproved: true
      }
    ],
    partsSubtotal: 0,
    laborSubtotal: 229.00,
    taxAmount: 18.89,
    discountAmount: 20.00,
    totalEstimateAmount: 227.89,

    approvalStatus: 'Approved',
    approvalTimestamp: '2026-08-27T11:00:00Z',
    customerSignature: 'Brandon Hughes',

    serviceStartDate: '2026-08-27T11:30:00Z',
    serviceCompletedDate: '2026-08-27T13:45:00Z',
    technicianDiagnosticNotes: 'Laser alignment aligned to BMW factory M-Sport tolerances (Toe: +0.02 deg, Camber: -0.8 deg). Test drove on highway; tracks laser straight.',
    technicianTasks: [
      {
        id: 't-31',
        title: 'Laser target mounting and steering angle sensor zero calibration',
        category: 'Suspension',
        estimatedMinutes: 30,
        actualMinutes: 28,
        status: 'completed',
        completedAt: '2026-08-27T12:15:00Z',
        assignedTechnician: 'David Chen'
      },
      {
        id: 't-32',
        title: 'Tie rod adjust and 4-wheel alignment lock',
        category: 'Suspension',
        estimatedMinutes: 30,
        actualMinutes: 32,
        status: 'completed',
        completedAt: '2026-08-27T12:55:00Z',
        assignedTechnician: 'David Chen'
      }
    ],

    qcInspectorName: 'Sarah Jenkins',
    qcPassedDate: '2026-08-27T14:00:00Z',
    qcChecklistComplete: true,
    invoiceNumber: 'INV-2026-8740',
    customerPickupDate: '2026-08-28T17:30:00Z',
    customerRating: 5,
    customerFeedback: 'Flawless turnaround! The laser alignment fixed the highway drift completely. Loving the digital approvals and SMS updates.',

    notifications: [
      {
        id: 'notif-41',
        caseId: 'case-1041',
        recipient: 'b.hughes@techcorp.io',
        channel: 'Email',
        triggerEvent: 'Handover & CSAT Survey',
        subject: 'Thank you for choosing Urban Fleet Operations!',
        message: 'Your BMW 330i has been successfully delivered. Receipt and warranty document attached.',
        timestamp: '2026-08-28T17:35:00Z',
        status: 'Read'
      }
    ],
    auditTrail: [
      {
        id: 'audit-41',
        timestamp: '2026-08-27T09:00:00Z',
        actor: 'Brandon Hughes',
        actorRole: 'customer',
        action: 'Case Created',
        stageTo: 'INTAKE',
        details: 'Intake initiated for alignment pulling.'
      },
      {
        id: 'audit-42',
        timestamp: '2026-08-28T17:30:00Z',
        actor: 'Sarah Jenkins',
        actorRole: 'service_advisor',
        action: 'Vehicle Handover & Case Closed',
        stageFrom: 'QUALITY_COMPLETION',
        stageTo: 'RESOLVED',
        details: 'Keys handed to customer. 5-star review received.'
      }
    ]
  }
];
