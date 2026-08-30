import { InspectionItem, EstimateLineItem, TechnicianTask } from '../types';

export const STANDARD_INSPECTION_ITEMS: InspectionItem[] = [
  // Safety & Brakes
  {
    id: 'insp-1',
    category: 'Safety & Brakes',
    label: 'Front Brake Pads & Rotors Thickness',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-2',
    category: 'Safety & Brakes',
    label: 'Rear Brake Calipers & Lines Condition',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-3',
    category: 'Safety & Brakes',
    label: 'Emergency / Parking Brake Tension',
    status: 'uninspected',
    notes: '',
  },

  // Engine & Fluids
  {
    id: 'insp-4',
    category: 'Engine & Fluids',
    label: 'Engine Oil Level & Clarity',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-5',
    category: 'Engine & Fluids',
    label: 'Coolant Level & Freeze Protection Point',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-6',
    category: 'Engine & Fluids',
    label: 'Brake & Power Steering Fluid Quality',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-7',
    category: 'Engine & Fluids',
    label: 'Air Intake & Cabin Microfilters',
    status: 'uninspected',
    notes: '',
  },

  // Electrical & Lights
  {
    id: 'insp-8',
    category: 'Electrical & Lights',
    label: '12V / EV Auxiliary Battery Health & Terminals',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-9',
    category: 'Electrical & Lights',
    label: 'Exterior Headlights, High Beams & Turn Indicators',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-10',
    category: 'Electrical & Lights',
    label: 'OBD-II Diagnostic Trouble Codes (DTC) Scan',
    status: 'uninspected',
    notes: '',
  },

  // Tires & Wheels
  {
    id: 'insp-11',
    category: 'Tires & Wheels',
    label: 'Tire Tread Depth (All 4 Corners + Spare)',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-12',
    category: 'Tires & Wheels',
    label: 'Tire Inflation Pressures & TPMS Sensors',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-13',
    category: 'Tires & Wheels',
    label: 'Wheel Rim Balance & Visual Wear Inspection',
    status: 'uninspected',
    notes: '',
  },

  // Suspension & Chassis
  {
    id: 'insp-14',
    category: 'Suspension & Chassis',
    label: 'Shock Absorbers, Struts & Bushings',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-15',
    category: 'Suspension & Chassis',
    label: 'Steering Linkage, Tie Rods & Ball Joints',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-16',
    category: 'Suspension & Chassis',
    label: 'Underbody Exhaust & Heat Shield Mounts',
    status: 'uninspected',
    notes: '',
  },

  // Body & Glass
  {
    id: 'insp-17',
    category: 'Body & Glass',
    label: 'Windshield Wipers & Washer Fluid Jet Nozzles',
    status: 'uninspected',
    notes: '',
  },
  {
    id: 'insp-18',
    category: 'Body & Glass',
    label: 'Door Latches, Seals & Fuel Cap Integrity',
    status: 'uninspected',
    notes: '',
  }
];

export const SERVICE_CATALOG_PRESETS: {
  category: string;
  name: string;
  items: Omit<EstimateLineItem, 'id'>[];
  tasks: Omit<TechnicianTask, 'id'>[];
}[] = [
  {
    category: 'Routine Maintenance',
    name: 'Full Synthetic Oil Change & Filter Service',
    items: [
      {
        type: 'part',
        description: 'Full Synthetic 5W-30 Premium Engine Oil (6 Quarts)',
        quantity: 1,
        unitPrice: 58.00,
        total: 58.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'OIL-SYN-5W30',
      },
      {
        type: 'part',
        description: 'OEM High-Flow Oil Filter Element & Crush Washer',
        quantity: 1,
        unitPrice: 18.50,
        total: 18.50,
        isMandatory: true,
        isApproved: true,
        partNumber: 'FLT-OEM-882',
      },
      {
        type: 'labor',
        description: 'Lube, Oil, Filter Drain & Torque to Spec',
        quantity: 1,
        unitPrice: 65.00,
        laborHours: 0.5,
        hourlyRate: 130.00,
        total: 65.00,
        isMandatory: true,
        isApproved: true,
      },
      {
        type: 'environmental_fee',
        description: 'Eco-Waste Oil Disposal & Recycling Fee',
        quantity: 1,
        unitPrice: 8.00,
        total: 8.00,
        isMandatory: true,
        isApproved: true,
      }
    ],
    tasks: [
      {
        title: 'Drain old oil, replace filter & new drain plug gasket',
        category: 'Engine & Fluids',
        estimatedMinutes: 25,
        status: 'pending',
      },
      {
        title: 'Fill with 5W-30 Synthetic oil and verify dipstick level',
        category: 'Engine & Fluids',
        estimatedMinutes: 10,
        status: 'pending',
      },
      {
        title: 'Reset vehicle service interval reminder in ECU',
        category: 'Electronics',
        estimatedMinutes: 5,
        status: 'pending',
      }
    ]
  },
  {
    category: 'Brake System',
    name: 'Front Ceramic Brake Pads & Vented Rotors Replacement',
    items: [
      {
        type: 'part',
        description: 'Premium Ceramic Front Brake Pads Set w/ Hardware',
        quantity: 1,
        unitPrice: 125.00,
        total: 125.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'BRK-PAD-FRT-99',
      },
      {
        type: 'part',
        description: 'High-Carbon Vented Front Rotors (Pair)',
        quantity: 2,
        unitPrice: 95.00,
        total: 190.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'BRK-ROT-HC-04',
      },
      {
        type: 'labor',
        description: 'Front Brake Assembly Dismantle, Clean, Lube & Caliper Torque',
        quantity: 1,
        unitPrice: 195.00,
        laborHours: 1.5,
        hourlyRate: 130.00,
        total: 195.00,
        isMandatory: true,
        isApproved: true,
      },
      {
        type: 'part',
        description: 'DOT 4 Brake Fluid Flush & Purge (Optional Upgrade)',
        quantity: 1,
        unitPrice: 42.00,
        total: 42.00,
        isMandatory: false,
        isApproved: false,
        partNumber: 'FLD-DOT4-FLUSH',
      }
    ],
    tasks: [
      {
        title: 'Lift vehicle and remove front wheels',
        category: 'Safety & Brakes',
        estimatedMinutes: 15,
        status: 'pending',
      },
      {
        title: 'Disassemble worn front pads and rotors, clean calipers',
        category: 'Safety & Brakes',
        estimatedMinutes: 35,
        status: 'pending',
      },
      {
        title: 'Install new rotors and ceramic pads with anti-squeal grease',
        category: 'Safety & Brakes',
        estimatedMinutes: 30,
        status: 'pending',
      },
      {
        title: 'Torque wheel lug nuts to manufacturer spec and road test braking',
        category: 'Quality Check',
        estimatedMinutes: 20,
        status: 'pending',
      }
    ]
  },
  {
    category: 'Battery & Electrical',
    name: '12V AGM Heavy Duty Battery Replacement & Alternator Test',
    items: [
      {
        type: 'part',
        description: 'High-Performance 850 CCA AGM Automotive Battery',
        quantity: 1,
        unitPrice: 220.00,
        total: 220.00,
        isMandatory: true,
        isApproved: true,
        partNumber: 'BAT-AGM-850',
      },
      {
        type: 'labor',
        description: 'Battery Installation, Terminal Corrosion Clean & ECU Registration',
        quantity: 1,
        unitPrice: 97.50,
        laborHours: 0.75,
        hourlyRate: 130.00,
        total: 97.50,
        isMandatory: true,
        isApproved: true,
      },
      {
        type: 'diagnostic',
        description: 'Alternator Charging Voltage & Parasitic Draw Analysis',
        quantity: 1,
        unitPrice: 65.00,
        total: 65.00,
        isMandatory: true,
        isApproved: true,
      }
    ],
    tasks: [
      {
        title: 'Run battery load test and alternator output verification',
        category: 'Electrical',
        estimatedMinutes: 15,
        status: 'pending',
      },
      {
        title: 'Disconnect old battery safely and clean terminal clamps',
        category: 'Electrical',
        estimatedMinutes: 15,
        status: 'pending',
      },
      {
        title: 'Install new AGM battery, secure bracket, and code battery in BMS',
        category: 'Electrical',
        estimatedMinutes: 20,
        status: 'pending',
      }
    ]
  }
];
