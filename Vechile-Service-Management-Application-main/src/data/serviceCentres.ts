import { ServiceCentre } from '../types';

export const SERVICE_CENTRES: ServiceCentre[] = [
  {
    id: 'SC-CENTRAL',
    name: 'Urban Fleet - Central Hub',
    code: 'UFO-HUB-01',
    address: '450 Industrial Parkway, Metro Central',
    city: 'Metro City',
    phone: '+1 (555) 839-4401',
    advisorCount: 6,
    bayCount: 16,
    operatingHours: 'Mon-Sat: 7:00 AM - 8:00 PM',
  },
  {
    id: 'SC-NORTH',
    name: 'Urban Fleet - North Express Bay',
    code: 'UFO-NO-02',
    address: '1208 Airport Boulevard, North Logistics Zone',
    city: 'Northport',
    phone: '+1 (555) 839-4402',
    advisorCount: 4,
    bayCount: 10,
    operatingHours: 'Mon-Sat: 7:30 AM - 7:00 PM',
  },
  {
    id: 'SC-WEST',
    name: 'Urban Fleet - West Gateway Centre',
    code: 'UFO-WE-03',
    address: '89 Commercial Ridge, West Hills',
    city: 'Westbridge',
    phone: '+1 (555) 839-4403',
    advisorCount: 5,
    bayCount: 12,
    operatingHours: 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 8:00 AM - 4:00 PM',
  },
  {
    id: 'SC-EAST',
    name: 'Urban Fleet - Eastport Tech Depot',
    code: 'UFO-EA-04',
    address: '772 Harbor Way, Eastport Industrial Park',
    city: 'Eastport',
    phone: '+1 (555) 839-4404',
    advisorCount: 3,
    bayCount: 8,
    operatingHours: 'Mon-Sat: 8:00 AM - 6:30 PM',
  }
];

export const TECHNICIANS = [
  { id: 'T1', name: 'Marcus Vance', title: 'Master Automotive Technician (EV & Hybrid Specialist)', status: 'Available', rating: 4.9 },
  { id: 'T2', name: 'Elena Rostova', title: 'Senior Drivetrain & Diagnostics Tech', status: 'In Bay', rating: 4.8 },
  { id: 'T3', name: 'David Chen', title: 'Brakes & Suspension Specialist', status: 'Available', rating: 4.9 },
  { id: 'T4', name: 'Samira Patel', title: 'Electrical & Sensor Diagnostics Lead', status: 'In Bay', rating: 5.0 },
  { id: 'T5', name: 'James Rodriguez', title: 'General Service & Fast-Lube Specialist', status: 'Available', rating: 4.7 }
];

export const SERVICE_ADVISORS = [
  { id: 'SA1', name: 'Sarah Jenkins', role: 'Senior Service Advisor', phone: '+1 (555) 839-4411' },
  { id: 'SA2', name: 'Michael Thorne', role: 'Fleet & Customer Service Specialist', phone: '+1 (555) 839-4412' },
  { id: 'SA3', name: 'Aaliyah Washington', role: 'Technical Service Advisor', phone: '+1 (555) 839-4413' }
];
