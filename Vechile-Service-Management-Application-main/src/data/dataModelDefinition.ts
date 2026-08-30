export interface DataEntityField {
  name: string;
  type: string;
  required: boolean;
  description: string;
  pegaType: string;
}

export interface DataEntity {
  id: string;
  name: string;
  pegaClass: string;
  description: string;
  primaryKey: string;
  fields: DataEntityField[];
}

export interface CaseStageDefinition {
  id: string;
  number: number;
  name: string;
  description: string;
  pegaStageType: 'Primary' | 'Alternate' | 'Resolution';
  steps: {
    name: string;
    stepType: 'User Action' | 'Automated / Smart Action' | 'Decision / Sub-process';
    assignedTo: string;
    description: string;
    slaHours: number;
  }[];
  sla: {
    goal: string;
    deadline: string;
    passedDeadline: string;
  };
  automations: string[];
}

export const PEGA_CASE_STAGES: CaseStageDefinition[] = [
  {
    id: 'INTAKE',
    number: 1,
    name: 'Request Intake',
    description: 'Capture customer request, vehicle parameters, reported symptoms, and intake scheduling.',
    pegaStageType: 'Primary',
    steps: [
      {
        name: 'Collect Customer & Vehicle Info',
        stepType: 'User Action',
        assignedTo: 'Customer / Advisor',
        description: 'Inputs VIN, license plate, mileage, service preferences, and drop-off mode.',
        slaHours: 2,
      },
      {
        name: 'Validate Warranty & Service History',
        stepType: 'Automated / Smart Action',
        assignedTo: 'System (Pega Rule)',
        description: 'Auto-checks vehicle history database for open recalls and active warranties.',
        slaHours: 0,
      },
      {
        name: 'Route Case to Service Centre',
        stepType: 'Automated / Smart Action',
        assignedTo: 'Router (Work Queue)',
        description: 'Assigns case to nearest Urban Fleet hub advisor worklist based on geo/capacity.',
        slaHours: 1,
      }
    ],
    sla: {
      goal: '2 Hours (Advisor Intake review)',
      deadline: '4 Hours',
      passedDeadline: 'Escalate to Service Manager'
    },
    automations: [
      'Generate Unique Case Identifier (e.g. CAS-2026-XXXX)',
      'Send Instant Intake Acknowledgment SMS / Email to Customer with Case Tracking Link',
      'Create Case Audit Trail Entry'
    ]
  },
  {
    id: 'INSPECTION_ESTIMATE',
    number: 2,
    name: 'Inspection & Estimation',
    description: 'Conduct multi-point physical vehicle inspection and calculate itemized parts & labor cost estimate.',
    pegaStageType: 'Primary',
    steps: [
      {
        name: 'Conduct Multi-Point Inspection',
        stepType: 'User Action',
        assignedTo: 'Service Advisor',
        description: 'Inspects safety, fluids, brakes, electrical, tires and logs findings (Pass/Attention/Fail).',
        slaHours: 3,
      },
      {
        name: 'Calculate Parts & Labor Estimate',
        stepType: 'User Action',
        assignedTo: 'Service Advisor',
        description: 'Adds mandatory and optional line items with OEM part numbers and standard labor matrix.',
        slaHours: 2,
      },
      {
        name: 'Generate Quote Package & Pricing Verification',
        stepType: 'Automated / Smart Action',
        assignedTo: 'System (Decision Table)',
        description: 'Calculates tax, promotional fleet discounts, and environmental waste fees.',
        slaHours: 0,
      }
    ],
    sla: {
      goal: '3 Hours from vehicle arrival',
      deadline: '6 Hours',
      passedDeadline: 'Notify Service Desk Lead'
    },
    automations: [
      'Calculate Inspection Health Score (%)',
      'Generate Digital Estimate Quote PDF/Payload',
      'Notify Customer via SMS/Email: "Vehicle Estimate Ready for Review & Approval"'
    ]
  },
  {
    id: 'CUSTOMER_APPROVAL',
    number: 3,
    name: 'Customer Approval',
    description: 'Customer reviews itemized quote, selects optional repairs, and submits digital authorization.',
    pegaStageType: 'Primary',
    steps: [
      {
        name: 'Customer Review of Estimate Line Items',
        stepType: 'User Action',
        assignedTo: 'Customer Portal',
        description: 'Customer views advisor findings, toggles approved items, reviews total balance.',
        slaHours: 12,
      },
      {
        name: 'Digital Authorization & Sign-off',
        stepType: 'User Action',
        assignedTo: 'Customer',
        description: 'Customer captures electronic signature and agreement to work terms.',
        slaHours: 0,
      },
      {
        name: 'Approval Decision Branch',
        stepType: 'Decision / Sub-process',
        assignedTo: 'System (Pega When Rule)',
        description: 'If Approved -> Route to Bay Assignment. If Rejected -> Route to Advisor Negotiation.',
        slaHours: 0,
      }
    ],
    sla: {
      goal: '4 Hours (Customer prompt)',
      deadline: '24 Hours',
      passedDeadline: 'Automated Reminder SMS & Advisor Call Prompt'
    },
    automations: [
      'Lock Authorized Scope of Work',
      'If Total > $1,000 and Corporate Fleet, auto-apply Corporate Account Net-30 Billing',
      'Send Confirmation Notification to Customer & Advisor Workbasket'
    ]
  },
  {
    id: 'SERVICE_EXECUTION',
    number: 4,
    name: 'Service Execution',
    description: 'Assign certified technician, execute work order tasks in bay, log parts usage, and track progress.',
    pegaStageType: 'Primary',
    steps: [
      {
        name: 'Assign Technician & Service Bay',
        stepType: 'User Action',
        assignedTo: 'Service Advisor / System',
        description: 'Routes work order to certified tech based on skill requirements (e.g. EV certified).',
        slaHours: 1,
      },
      {
        name: 'Execute Service Bay Task Checklist',
        stepType: 'User Action',
        assignedTo: 'Assigned Technician',
        description: 'Completes repair steps, logs actual minutes, and flags any unexpected discoveries.',
        slaHours: 4,
      },
      {
        name: 'Log Diagnostic Notes & Parts Consumed',
        stepType: 'User Action',
        assignedTo: 'Technician',
        description: 'Submits technical notes and certifies all replaced parts meet manufacturer torque specs.',
        slaHours: 1,
      }
    ],
    sla: {
      goal: 'According to estimated labor hours',
      deadline: 'Same Day / Promised ETA',
      passedDeadline: 'Alert Shop Foreman'
    },
    automations: [
      'Update Customer Live Case Status to "In Progress (Bay #X)"',
      'Real-time inventory deduction for consumed parts',
      'Generate Technician Performance & Bay Efficiency metrics'
    ]
  },
  {
    id: 'QUALITY_COMPLETION',
    number: 5,
    name: 'Quality Assurance & Notification',
    description: 'Final quality control road test, cleanliness check, invoice generation, and customer notification.',
    pegaStageType: 'Primary',
    steps: [
      {
        name: 'Post-Service QC Inspection & Road Test',
        stepType: 'User Action',
        assignedTo: 'QC Lead / Advisor',
        description: 'Verifies work order completion, wheel torque, fluid levels, and vehicle cleanliness.',
        slaHours: 1,
      },
      {
        name: 'Generate Final Service Invoice & Report',
        stepType: 'Automated / Smart Action',
        assignedTo: 'System (Pega Document Generator)',
        description: 'Produces itemized invoice, warranty certificate, and updated vehicle digital logbook.',
        slaHours: 0,
      },
      {
        name: 'Trigger Automated Completion Notification',
        stepType: 'Automated / Smart Action',
        assignedTo: 'System (Notification Broker)',
        description: 'Sends automated SMS & Email: "Your vehicle is ready for pickup at [Centre]. Total: $X".',
        slaHours: 0,
      }
    ],
    sla: {
      goal: '30 Minutes after technician sign-off',
      deadline: '1 Hour',
      passedDeadline: 'Service Advisor Priority Flag'
    },
    automations: [
      'Automated SMS Broadcast with Pickup Locker Code or Service Bay Directions',
      'Email Complete Digital Vehicle Inspection & Service Summary PDF',
      'Mark Case Status: "Ready for Pickup"'
    ]
  },
  {
    id: 'RESOLVED',
    number: 6,
    name: 'Resolved & Delivered',
    description: 'Vehicle handover to customer, payment processing / fleet account charge, and CSAT rating.',
    pegaStageType: 'Resolution',
    steps: [
      {
        name: 'Vehicle Key Handover & Customer Pickup',
        stepType: 'User Action',
        assignedTo: 'Front Desk / Valet',
        description: 'Validates customer ID, issues vehicle keys, and closes physical custody.',
        slaHours: 0,
      },
      {
        name: 'Customer Feedback & CSAT Survey',
        stepType: 'User Action',
        assignedTo: 'Customer (Self-service / Automated SMS)',
        description: 'Captures 1-5 star rating and service experience comments.',
        slaHours: 24,
      },
      {
        name: 'Archive Service Case into Vehicle History',
        stepType: 'Automated / Smart Action',
        assignedTo: 'System (Data Store)',
        description: 'Permanently binds all inspection, parts, labor, and warranty records to Vehicle VIN.',
        slaHours: 0,
      }
    ],
    sla: {
      goal: 'Instant upon pickup',
      deadline: 'End of Business Day',
      passedDeadline: 'Follow-up Call Scheduled'
    },
    automations: [
      'Update Vehicle Digital Maintenance Logbook',
      'Calculate Next Recommended Service Due Date (6 Months / 5,000 Miles)',
      'Close Case Lifecycle (Status: Resolved-Completed)'
    ]
  }
];

export const PEGA_DATA_MODEL_ENTITIES: DataEntity[] = [
  {
    id: 'ServiceCase',
    name: 'Vehicle Service Case',
    pegaClass: 'UrbanFleet-Work-VehicleService',
    description: 'Primary Case Type orchestrating the full vehicle service lifecycle from intake to resolution.',
    primaryKey: 'pyID (e.g. CAS-2026-1042)',
    fields: [
      { name: 'pyID', type: 'String', required: true, description: 'Unique generated case identifier', pegaType: 'Text' },
      { name: 'pyStatusWork', type: 'String', required: true, description: 'Current lifecycle status string', pegaType: 'Text' },
      { name: 'currentStage', type: 'CaseStage', required: true, description: 'Active chevron stage pointer', pegaType: 'Text' },
      { name: 'serviceCentreId', type: 'String', required: true, description: 'Foreign key to selected Service Centre', pegaType: 'Text' },
      { name: 'priority', type: 'CasePriority', required: true, description: 'Case urgency / fleet priority flag', pegaType: 'Text' },
      { name: 'slaDeadline', type: 'DateTime', required: true, description: 'Calculated milestone target deadline', pegaType: 'DateTime' },
      { name: 'totalEstimateAmount', type: 'Decimal', required: true, description: 'Aggregated total cost including tax', pegaType: 'Currency' }
    ]
  },
  {
    id: 'Customer',
    name: 'Customer Profile',
    pegaClass: 'UrbanFleet-Data-Customer',
    description: 'Data entity modeling customer contact details, preferences, and fleet account tier.',
    primaryKey: 'CustomerID (e.g. CUST-901)',
    fields: [
      { name: 'CustomerID', type: 'String', required: true, description: 'Unique customer identifier', pegaType: 'Text' },
      { name: 'FullName', type: 'String', required: true, description: 'First and last name', pegaType: 'Text' },
      { name: 'EmailAddress', type: 'String', required: true, description: 'Verified email for quote & invoice dispatch', pegaType: 'Email' },
      { name: 'PhoneNumber', type: 'String', required: true, description: 'Mobile phone for automated SMS status alerts', pegaType: 'Phone' },
      { name: 'PreferredChannel', type: 'String', required: true, description: 'SMS, Email, or Both', pegaType: 'Text' },
      { name: 'MembershipTier', type: 'String', required: true, description: 'Standard, Fleet VIP, or Corporate', pegaType: 'Text' }
    ]
  },
  {
    id: 'Vehicle',
    name: 'Vehicle Record',
    pegaClass: 'UrbanFleet-Data-Vehicle',
    description: 'Vehicle asset data structure capturing VIN, model specs, current odometer, and technical attributes.',
    primaryKey: 'VIN (Vehicle Identification Number)',
    fields: [
      { name: 'VIN', type: 'String', required: true, description: '17-character standardized VIN', pegaType: 'Text' },
      { name: 'Make', type: 'String', required: true, description: 'Manufacturer (e.g. Ford, Toyota, Tesla)', pegaType: 'Text' },
      { name: 'Model', type: 'String', required: true, description: 'Vehicle model name', pegaType: 'Text' },
      { name: 'Year', type: 'Integer', required: true, description: 'Manufacture model year', pegaType: 'Integer' },
      { name: 'LicensePlate', type: 'String', required: true, description: 'State registration plate', pegaType: 'Text' },
      { name: 'OdometerMileage', type: 'Integer', required: true, description: 'Current odometer at service intake', pegaType: 'Integer' },
      { name: 'FuelType', type: 'String', required: true, description: 'Gasoline, Diesel, Hybrid, or Electric', pegaType: 'Text' }
    ]
  },
  {
    id: 'InspectionReport',
    name: 'Multi-Point Inspection',
    pegaClass: 'UrbanFleet-Data-InspectionReport',
    description: 'Structured vehicle diagnostic evaluation containing categorized checklist items and health scoring.',
    primaryKey: 'InspectionID',
    fields: [
      { name: 'InspectionID', type: 'String', required: true, description: 'Unique inspection identifier', pegaType: 'Text' },
      { name: 'ConductedByAdvisor', type: 'String', required: true, description: 'Service advisor name/ID', pegaType: 'Text' },
      { name: 'InspectionTimestamp', type: 'DateTime', required: true, description: 'Date and time of evaluation', pegaType: 'DateTime' },
      { name: 'OverallHealthScore', type: 'Decimal', required: true, description: 'Calculated percentage score', pegaType: 'Percentage' },
      { name: 'InspectionItemsList', type: 'PageList', required: true, description: 'List of 18 standard checkpoints with Pass/Attention/Fail', pegaType: 'PageList' }
    ]
  },
  {
    id: 'EstimateQuote',
    name: 'Service Cost Estimate',
    pegaClass: 'UrbanFleet-Data-ServiceEstimate',
    description: 'Itemized financial estimate breakdown with labor rates, parts catalogue pricing, and approvals.',
    primaryKey: 'EstimateID',
    fields: [
      { name: 'EstimateID', type: 'String', required: true, description: 'Unique quote identifier', pegaType: 'Text' },
      { name: 'PartsSubtotal', type: 'Decimal', required: true, description: 'Sum of all approved parts', pegaType: 'Currency' },
      { name: 'LaborSubtotal', type: 'Decimal', required: true, description: 'Sum of labor hours x hourly rate', pegaType: 'Currency' },
      { name: 'TaxAmount', type: 'Decimal', required: true, description: 'Calculated sales/service tax (8.25%)', pegaType: 'Currency' },
      { name: 'CustomerSignature', type: 'String', required: false, description: 'Cryptographic or base64 drawn approval signature', pegaType: 'Text' },
      { name: 'ApprovalStatus', type: 'String', required: true, description: 'Pending, Approved, or Rejected', pegaType: 'Text' }
    ]
  },
  {
    id: 'WorkOrderExecution',
    name: 'Work Order & Tasks',
    pegaClass: 'UrbanFleet-Data-WorkOrder',
    description: 'Technician bay assignment, interactive task checklist, actual repair time logs, and completion certifications.',
    primaryKey: 'WorkOrderID',
    fields: [
      { name: 'WorkOrderID', type: 'String', required: true, description: 'Unique work order identifier', pegaType: 'Text' },
      { name: 'AssignedTechnician', type: 'String', required: true, description: 'Tech specialist assigned to bay', pegaType: 'Text' },
      { name: 'BayNumber', type: 'String', required: true, description: 'Designated service bay slot (e.g. Bay 04)', pegaType: 'Text' },
      { name: 'TaskList', type: 'PageList', required: true, description: 'Embedded array of repair tasks with execution states', pegaType: 'PageList' },
      { name: 'DiagnosticNotes', type: 'Text', required: false, description: 'Technical notes and sensor measurements', pegaType: 'Text' }
    ]
  },
  {
    id: 'NotificationLog',
    name: 'Customer Notification Event',
    pegaClass: 'UrbanFleet-Data-Notification',
    description: 'Delivery log recording all automated omnichannel messages triggered across the case lifecycle.',
    primaryKey: 'NotificationID',
    fields: [
      { name: 'NotificationID', type: 'String', required: true, description: 'Unique message identifier', pegaType: 'Text' },
      { name: 'Channel', type: 'String', required: true, description: 'SMS, Email, or Pega Push', pegaType: 'Text' },
      { name: 'TriggerEvent', type: 'String', required: true, description: 'e.g. StageChange: READY_FOR_PICKUP', pegaType: 'Text' },
      { name: 'MessagePayload', type: 'String', required: true, description: 'Full delivered text body', pegaType: 'Text' },
      { name: 'DeliveryStatus', type: 'String', required: true, description: 'Delivered / Read', pegaType: 'Text' }
    ]
  }
];
