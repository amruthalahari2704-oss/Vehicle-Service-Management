import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ServiceCase, 
  UserRole, 
  CaseStage, 
  CaseStatus, 
  InspectionItem, 
  EstimateLineItem, 
  TechnicianTask, 
  NotificationLog, 
  AuditLog, 
  VehicleInfo, 
  CustomerInfo, 
  ServiceCategory, 
  CasePriority 
} from '../types';
import { INITIAL_CASES } from '../data/initialCases';
import { STANDARD_INSPECTION_ITEMS } from '../data/inspectionTemplates';
import { useAuth } from './AuthContext';

interface ServiceCaseContextType {
  cases: ServiceCase[];
  selectedCase: ServiceCase | null;
  selectedCaseId: string | null;
  activeRole: UserRole;
  selectedCentreId: string;
  searchQuery: string;
  activeStageFilter: CaseStage | 'ALL';
  recentNotifications: NotificationLog[];
  showDataModelModal: boolean;
  showNewCaseModal: boolean;
  
  // Setters & Navigation
  setSelectedCaseId: (id: string | null) => void;
  setActiveRole: (role: UserRole) => void;
  setSelectedCentreId: (centreId: string) => void;
  setSearchQuery: (query: string) => void;
  setActiveStageFilter: (stage: CaseStage | 'ALL') => void;
  setShowDataModelModal: (show: boolean) => void;
  setShowNewCaseModal: (show: boolean) => void;
  
  // Case Actions
  createCase: (data: {
    customer: CustomerInfo;
    vehicle: VehicleInfo;
    serviceCategory: ServiceCategory;
    reportedIssues: string;
    customerPreferredDate: string;
    customerDropoffType: 'In-Person Drop-off' | 'Valet Pickup' | 'Towed In';
    serviceCentreId: string;
    priority: CasePriority;
  }) => string;

  updateInspection: (
    caseId: string, 
    items: InspectionItem[], 
    advisorNotes: string, 
    advisorName: string
  ) => void;

  generateEstimate: (
    caseId: string, 
    items: EstimateLineItem[], 
    discount: number
  ) => void;

  submitCustomerApproval: (
    caseId: string, 
    approvedItemIds: string[], 
    signatureName: string, 
    notes: string, 
    isApproved: boolean,
    rejectionReason?: string
  ) => void;

  assignTechnician: (
    caseId: string, 
    techName: string, 
    bayNumber: string,
    tasks?: TechnicianTask[]
  ) => void;

  updateTaskStatus: (
    caseId: string, 
    taskId: string, 
    status: 'pending' | 'in_progress' | 'completed' | 'flagged', 
    actualMinutes?: number, 
    notes?: string
  ) => void;

  completeServiceExecution: (
    caseId: string, 
    diagnosticNotes: string
  ) => void;

  passQcAndNotify: (
    caseId: string, 
    inspectorName: string
  ) => void;

  resolveAndDeliver: (
    caseId: string, 
    rating: number, 
    feedback: string
  ) => void;

  jumpToStage: (caseId: string, stage: CaseStage) => void;
  resetDemoData: () => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'ufo_vehicle_service_cases_v1';

const ServiceCaseContext = createContext<ServiceCaseContextType | undefined>(undefined);

export const ServiceCaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const auth = useAuth();
  const [cases, setCases] = useState<ServiceCase[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved cases from localStorage', e);
      }
    }
    return INITIAL_CASES;
  });

  const [selectedCaseId, setSelectedCaseId] = useState<string | null>('case-1042');
  const activeRole = auth.activeRole;
  const setActiveRole = (role: UserRole) => {
    auth.switchRole(role);
  };
  const [selectedCentreId, setSelectedCentreId] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeStageFilter, setActiveStageFilter] = useState<CaseStage | 'ALL'>('ALL');
  const [recentNotifications, setRecentNotifications] = useState<NotificationLog[]>([]);
  const [showDataModelModal, setShowDataModelModal] = useState<boolean>(false);
  const [showNewCaseModal, setShowNewCaseModal] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
    } catch (e) {
      console.error('Failed to persist cases', e);
    }
  }, [cases]);

  const selectedCase = cases.find((c) => c.id === selectedCaseId) || null;

  const triggerNotification = (
    caseObj: ServiceCase,
    channel: 'SMS' | 'Email' | 'Pega Push',
    triggerEvent: string,
    subject: string,
    message: string
  ): NotificationLog => {
    const notif: NotificationLog = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      caseId: caseObj.id,
      recipient: `${caseObj.customer.email} / ${caseObj.customer.phone}`,
      channel,
      triggerEvent,
      subject,
      message,
      timestamp: new Date().toISOString(),
      status: 'Delivered',
    };

    setRecentNotifications((prev) => [notif, ...prev.slice(0, 4)]);
    return notif;
  };

  const createAuditLog = (
    actor: string,
    actorRole: UserRole,
    action: string,
    details: string,
    stageFrom?: CaseStage,
    stageTo?: CaseStage
  ): AuditLog => ({
    id: `audit-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    actor,
    actorRole,
    action,
    stageFrom,
    stageTo,
    details,
  });

  const createCase = (data: {
    customer: CustomerInfo;
    vehicle: VehicleInfo;
    serviceCategory: ServiceCategory;
    reportedIssues: string;
    customerPreferredDate: string;
    customerDropoffType: 'In-Person Drop-off' | 'Valet Pickup' | 'Towed In';
    serviceCentreId: string;
    priority: CasePriority;
  }): string => {
    const caseNumInt = 1046 + cases.length;
    const caseId = `case-${caseNumInt}`;
    const caseNumber = `CAS-2026-${caseNumInt}`;
    const now = new Date().toISOString();
    
    // SLA calculation
    const slaHours = data.priority === 'Urgent' ? 4 : data.priority === 'Fleet Priority' ? 8 : 24;
    const deadline = new Date(Date.now() + slaHours * 60 * 60 * 1000).toISOString();

    const newCase: ServiceCase = {
      id: caseId,
      caseNumber,
      createdAt: now,
      updatedAt: now,
      serviceCentreId: data.serviceCentreId,
      currentStage: 'INTAKE',
      status: 'New Request',
      priority: data.priority,
      slaTargetHours: slaHours,
      slaDeadline: deadline,
      isSlaBreached: false,

      customer: data.customer,
      vehicle: data.vehicle,

      serviceCategory: data.serviceCategory,
      reportedIssues: data.reportedIssues,
      customerPreferredDate: data.customerPreferredDate,
      customerDropoffType: data.customerDropoffType,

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

      notifications: [],
      auditTrail: [
        createAuditLog(
          data.customer.name,
          'customer',
          'Service Request Created',
          `Intake request submitted for ${data.vehicle.year} ${data.vehicle.make} ${data.vehicle.model}. Priority: ${data.priority}`,
          undefined,
          'INTAKE'
        ),
      ],
    };

    // Automated intake notification
    const intakeNotif = triggerNotification(
      newCase,
      data.customer.preferredChannel === 'Email' ? 'Email' : 'SMS',
      'Request Intake Created',
      'Service Request Received - Urban Fleet Operations',
      `Hi ${data.customer.name}, your request ${caseNumber} for ${data.vehicle.make} ${data.vehicle.model} (${data.vehicle.licensePlate}) has been routed to our service centre. You will receive an inspection estimate shortly.`
    );

    newCase.notifications = [intakeNotif];

    setCases((prev) => [newCase, ...prev]);
    setSelectedCaseId(caseId);
    return caseId;
  };

  const updateInspection = (
    caseId: string, 
    items: InspectionItem[], 
    advisorNotes: string, 
    advisorName: string
  ) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        const passedCount = items.filter((i) => i.status === 'pass').length;
        const totalInspected = items.filter((i) => i.status !== 'uninspected').length;
        const healthScore = totalInspected > 0 ? Math.round((passedCount / totalInspected) * 100) : 100;

        const now = new Date().toISOString();
        const audit = createAuditLog(
          advisorName || 'Service Advisor',
          'service_advisor',
          'Vehicle Inspection Updated',
          `Multi-point inspection recorded (${passedCount}/${totalInspected} checkpoints passed). Health Score: ${healthScore}%`,
          c.currentStage,
          'INSPECTION_ESTIMATE'
        );

        return {
          ...c,
          currentStage: 'INSPECTION_ESTIMATE',
          status: 'Estimate in Progress',
          inspectionConductedBy: advisorName,
          inspectionDate: now,
          inspectionNotes: advisorNotes,
          inspectionItems: items,
          inspectionScore: healthScore,
          updatedAt: now,
          auditTrail: [audit, ...c.auditTrail],
        };
      })
    );
  };

  const generateEstimate = (
    caseId: string, 
    items: EstimateLineItem[], 
    discount: number
  ) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        const partsSubtotal = items
          .filter((i) => i.type === 'part')
          .reduce((sum, i) => sum + i.total, 0);

        const laborSubtotal = items
          .filter((i) => i.type === 'labor')
          .reduce((sum, i) => sum + i.total, 0);

        const otherSubtotal = items
          .filter((i) => i.type !== 'part' && i.type !== 'labor')
          .reduce((sum, i) => sum + i.total, 0);

        const taxableBase = Math.max(0, partsSubtotal + laborSubtotal + otherSubtotal - discount);
        const taxAmount = Math.round(taxableBase * 0.0825 * 100) / 100;
        const total = Math.round((taxableBase + taxAmount) * 100) / 100;

        const now = new Date().toISOString();
        const audit = createAuditLog(
          c.serviceAdvisorName || 'Service Advisor',
          'service_advisor',
          'Estimate Generated & Dispatched',
          `Generated itemized estimate: $${total.toFixed(2)} (${items.length} line items). Dispatched to customer for approval.`,
          c.currentStage,
          'CUSTOMER_APPROVAL'
        );

        const updatedCase: ServiceCase = {
          ...c,
          currentStage: 'CUSTOMER_APPROVAL',
          status: 'Pending Customer Approval',
          estimateCreatedDate: now,
          estimateLineItems: items,
          partsSubtotal,
          laborSubtotal,
          taxAmount,
          discountAmount: discount,
          totalEstimateAmount: total,
          approvalStatus: 'Pending',
          updatedAt: now,
          auditTrail: [audit, ...c.auditTrail],
        };

        const notif = triggerNotification(
          updatedCase,
          c.customer.preferredChannel === 'Email' ? 'Email' : 'SMS',
          'Estimate Ready for Customer Approval',
          `Vehicle Estimate Ready: ${c.vehicle.make} ${c.vehicle.model}`,
          `Urban Fleet Operations: Your service estimate of $${total.toFixed(2)} is ready for review on case ${c.caseNumber}. Please review and approve digitally to commence work.`
        );

        updatedCase.notifications = [notif, ...updatedCase.notifications];
        return updatedCase;
      })
    );
  };

  const submitCustomerApproval = (
    caseId: string, 
    approvedItemIds: string[], 
    signatureName: string, 
    notes: string, 
    isApproved: boolean,
    rejectionReason?: string
  ) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        const now = new Date().toISOString();
        const updatedItems = c.estimateLineItems.map((item) => ({
          ...item,
          isApproved: approvedItemIds.includes(item.id),
        }));

        const approvedParts = updatedItems
          .filter((i) => i.isApproved && i.type === 'part')
          .reduce((sum, i) => sum + i.total, 0);
        const approvedLabor = updatedItems
          .filter((i) => i.isApproved && i.type === 'labor')
          .reduce((sum, i) => sum + i.total, 0);
        const approvedOthers = updatedItems
          .filter((i) => i.isApproved && i.type !== 'part' && i.type !== 'labor')
          .reduce((sum, i) => sum + i.total, 0);
        
        const taxableBase = Math.max(0, approvedParts + approvedLabor + approvedOthers - c.discountAmount);
        const taxAmount = Math.round(taxableBase * 0.0825 * 100) / 100;
        const total = Math.round((taxableBase + taxAmount) * 100) / 100;

        // Auto-generate technician tasks if approving
        let tasks = c.technicianTasks;
        if (isApproved && tasks.length === 0) {
          tasks = updatedItems
            .filter((i) => i.isApproved && (i.type === 'part' || i.type === 'labor'))
            .map((item, idx) => ({
              id: `task-gen-${idx + 1}`,
              title: item.type === 'part' ? `Install: ${item.description}` : item.description,
              category: c.serviceCategory,
              estimatedMinutes: item.laborHours ? Math.round(item.laborHours * 60) : 30,
              status: 'pending' as const,
            }));

          tasks.push({
            id: `task-gen-final`,
            title: 'Comprehensive post-service diagnostic scan and torque spec check',
            category: 'Quality Check',
            estimatedMinutes: 15,
            status: 'pending' as const,
          });
        }

        const nextStage: CaseStage = isApproved ? 'SERVICE_EXECUTION' : 'CUSTOMER_APPROVAL';
        const nextStatus: CaseStatus = isApproved ? 'Estimate Approved' : 'Estimate Rejected';

        const audit = createAuditLog(
          signatureName || c.customer.name,
          'customer',
          isApproved ? 'Customer Approved Estimate' : 'Customer Rejected Estimate',
          isApproved 
            ? `Customer digitally authorized work order for $${total.toFixed(2)}. Signature: "${signatureName}".` 
            : `Customer rejected estimate. Reason: "${rejectionReason || 'Cost concerns / deferred service'}".`,
          'CUSTOMER_APPROVAL',
          nextStage
        );

        const updatedCase: ServiceCase = {
          ...c,
          currentStage: nextStage,
          status: nextStatus,
          approvalStatus: isApproved ? 'Approved' : 'Rejected',
          approvalTimestamp: now,
          customerSignature: signatureName,
          customerApprovalNotes: notes,
          rejectionReason: isApproved ? undefined : rejectionReason,
          estimateLineItems: updatedItems,
          partsSubtotal: approvedParts,
          laborSubtotal: approvedLabor,
          taxAmount,
          totalEstimateAmount: total,
          technicianTasks: tasks,
          updatedAt: now,
          auditTrail: [audit, ...c.auditTrail],
        };

        const notif = triggerNotification(
          updatedCase,
          'Pega Push',
          isApproved ? 'Customer Approval Received' : 'Estimate Rejected by Customer',
          isApproved ? `Approval Confirmed: ${c.caseNumber}` : `Estimate Declined: ${c.caseNumber}`,
          isApproved
            ? `Service Advisor: Customer ${signatureName} approved service estimate of $${total.toFixed(2)}. Case automatically routed to Service Bay Queue.`
            : `Service Advisor: Customer ${signatureName} declined estimate. Reason: ${rejectionReason || 'No notes'}. Case requires follow-up.`
        );

        updatedCase.notifications = [notif, ...updatedCase.notifications];
        return updatedCase;
      })
    );
  };

  const assignTechnician = (
    caseId: string, 
    techName: string, 
    bayNumber: string,
    tasks?: TechnicianTask[]
  ) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        const now = new Date().toISOString();
        const audit = createAuditLog(
          c.serviceAdvisorName || 'Service Advisor',
          'service_advisor',
          'Technician & Bay Assigned',
          `Assigned ${techName} to ${bayNumber}. Work order dispatched to technician station.`,
          c.currentStage,
          'SERVICE_EXECUTION'
        );

        return {
          ...c,
          assignedTechnicianName: techName,
          bayNumber,
          serviceStartDate: c.serviceStartDate || now,
          status: 'Work in Progress',
          technicianTasks: tasks || c.technicianTasks.map((t) => ({ ...t, assignedTechnician: techName })),
          updatedAt: now,
          auditTrail: [audit, ...c.auditTrail],
        };
      })
    );
  };

  const updateTaskStatus = (
    caseId: string, 
    taskId: string, 
    status: 'pending' | 'in_progress' | 'completed' | 'flagged', 
    actualMinutes?: number, 
    notes?: string
  ) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        const now = new Date().toISOString();
        let changedTaskTitle = '';

        const updatedTasks = c.technicianTasks.map((t) => {
          if (t.id !== taskId) return t;
          changedTaskTitle = t.title;
          return {
            ...t,
            status,
            actualMinutes: actualMinutes !== undefined ? actualMinutes : t.actualMinutes,
            notes: notes !== undefined ? notes : t.notes,
            completedAt: status === 'completed' ? now : t.completedAt,
          };
        });

        const audit = createAuditLog(
          c.assignedTechnicianName || 'Technician',
          'technician',
          `Task Status: ${status.toUpperCase()}`,
          `Task "${changedTaskTitle}" updated to ${status}.${notes ? ` Notes: "${notes}"` : ''}`,
          'SERVICE_EXECUTION',
          'SERVICE_EXECUTION'
        );

        return {
          ...c,
          technicianTasks: updatedTasks,
          updatedAt: now,
          auditTrail: [audit, ...c.auditTrail],
        };
      })
    );
  };

  const completeServiceExecution = (
    caseId: string, 
    diagnosticNotes: string
  ) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        const now = new Date().toISOString();
        const allTasksDone = c.technicianTasks.map((t) => ({
          ...t,
          status: 'completed' as const,
          completedAt: t.completedAt || now,
        }));

        const audit = createAuditLog(
          c.assignedTechnicianName || 'Technician',
          'technician',
          'Service Bay Work Completed',
          `Technician certified completion of all repair and maintenance steps. Diagnostic notes: "${diagnosticNotes}"`,
          'SERVICE_EXECUTION',
          'QUALITY_COMPLETION'
        );

        const updatedCase: ServiceCase = {
          ...c,
          currentStage: 'QUALITY_COMPLETION',
          status: 'Quality Check',
          serviceCompletedDate: now,
          technicianTasks: allTasksDone,
          technicianDiagnosticNotes: diagnosticNotes,
          updatedAt: now,
          auditTrail: [audit, ...c.auditTrail],
        };

        return updatedCase;
      })
    );
  };

  const passQcAndNotify = (caseId: string, inspectorName: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        const now = new Date().toISOString();
        const invoiceNum = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

        const audit = createAuditLog(
          inspectorName || 'Quality Lead',
          'service_advisor',
          'Quality Control Sign-Off & Customer Notification',
          `Post-service QC inspection passed. Generated invoice ${invoiceNum}. Automated SMS and Email notifications broadcast to customer.`,
          'QUALITY_COMPLETION',
          'QUALITY_COMPLETION'
        );

        const updatedCase: ServiceCase = {
          ...c,
          status: 'Ready for Pickup',
          qcInspectorName: inspectorName,
          qcPassedDate: now,
          qcChecklistComplete: true,
          invoiceNumber: invoiceNum,
          updatedAt: now,
          auditTrail: [audit, ...c.auditTrail],
        };

        const readyNotif = triggerNotification(
          updatedCase,
          c.customer.preferredChannel === 'Email' ? 'Email' : 'SMS',
          'Vehicle Ready for Pickup',
          `Your ${c.vehicle.make} ${c.vehicle.model} is Ready for Pickup!`,
          `Urban Fleet Operations: Good news ${c.customer.name}! All service and QC inspections are completed for your ${c.vehicle.make} ${c.vehicle.model} (${c.vehicle.licensePlate}). Total Invoice: $${c.totalEstimateAmount.toFixed(2)}. Ready for pickup at ${c.serviceCentreId}.`
        );

        updatedCase.notifications = [readyNotif, ...updatedCase.notifications];
        return updatedCase;
      })
    );
  };

  const resolveAndDeliver = (caseId: string, rating: number, feedback: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        const now = new Date().toISOString();
        const audit = createAuditLog(
          'Front Desk / Valet',
          'service_advisor',
          'Vehicle Handover & Customer Rating Captured',
          `Customer received vehicle keys and signed delivery release. Rating: ${rating}/5 Stars. Feedback: "${feedback || 'No comments'}"`,
          c.currentStage,
          'RESOLVED'
        );

        const updatedCase: ServiceCase = {
          ...c,
          currentStage: 'RESOLVED',
          status: 'Delivered & Closed',
          customerPickupDate: now,
          customerRating: rating,
          customerFeedback: feedback,
          updatedAt: now,
          auditTrail: [audit, ...c.auditTrail],
        };

        const deliveryNotif = triggerNotification(
          updatedCase,
          'Email',
          'Service Case Archived & Digital Receipt',
          `Digital Service Receipt - ${c.caseNumber}`,
          `Thank you for servicing with Urban Fleet Operations! Your invoice ${c.invoiceNumber || 'INV-FINAL'} is settled. Your digital maintenance log has been updated.`
        );

        updatedCase.notifications = [deliveryNotif, ...updatedCase.notifications];
        return updatedCase;
      })
    );
  };

  const jumpToStage = (caseId: string, targetStage: CaseStage) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;

        let newStatus: CaseStatus = c.status;
        if (targetStage === 'INTAKE') newStatus = 'New Request';
        else if (targetStage === 'INSPECTION_ESTIMATE') newStatus = 'Estimate in Progress';
        else if (targetStage === 'CUSTOMER_APPROVAL') newStatus = 'Pending Customer Approval';
        else if (targetStage === 'SERVICE_EXECUTION') newStatus = 'Work in Progress';
        else if (targetStage === 'QUALITY_COMPLETION') newStatus = 'Quality Check';
        else if (targetStage === 'RESOLVED') newStatus = 'Delivered & Closed';

        const audit = createAuditLog(
          'Workflow Controller',
          'manager',
          `Manual Lifecycle Stage Transition to ${targetStage}`,
          `Case navigated directly to stage ${targetStage} for testing / review.`,
          c.currentStage,
          targetStage
        );

        return {
          ...c,
          currentStage: targetStage,
          status: newStatus,
          updatedAt: new Date().toISOString(),
          auditTrail: [audit, ...c.auditTrail],
        };
      })
    );
  };

  const resetDemoData = () => {
    setCases(INITIAL_CASES);
    setSelectedCaseId('case-1042');
    localStorage.removeItem(STORAGE_KEY);
  };

  const dismissToast = (id: string) => {
    setRecentNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <ServiceCaseContext.Provider
      value={{
        cases,
        selectedCase,
        selectedCaseId,
        activeRole,
        selectedCentreId,
        searchQuery,
        activeStageFilter,
        recentNotifications,
        showDataModelModal,
        showNewCaseModal,
        setSelectedCaseId,
        setActiveRole,
        setSelectedCentreId,
        setSearchQuery,
        setActiveStageFilter,
        setShowDataModelModal,
        setShowNewCaseModal,
        createCase,
        updateInspection,
        generateEstimate,
        submitCustomerApproval,
        assignTechnician,
        updateTaskStatus,
        completeServiceExecution,
        passQcAndNotify,
        resolveAndDeliver,
        jumpToStage,
        resetDemoData,
        dismissToast,
      }}
    >
      {children}
    </ServiceCaseContext.Provider>
  );
};

export const useServiceCase = () => {
  const context = useContext(ServiceCaseContext);
  if (!context) {
    throw new Error('useServiceCase must be used within a ServiceCaseProvider');
  }
  return context;
};
