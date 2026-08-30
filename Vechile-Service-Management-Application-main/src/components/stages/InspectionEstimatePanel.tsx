import React, { useState } from 'react';
import { ServiceCase, InspectionItem, EstimateLineItem } from '../../types';
import { useServiceCase } from '../../context/ServiceCaseContext';
import { 
  ClipboardCheck, 
  Plus, 
  Trash2, 
  Send, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  DollarSign, 
  Sparkles,
  Calculator,
  ShieldCheck,
  UserCheck,
  PackageCheck
} from 'lucide-react';
import { SERVICE_CATALOG_PRESETS } from '../../data/inspectionTemplates';
import { SERVICE_ADVISORS } from '../../data/serviceCentres';

interface InspectionEstimatePanelProps {
  serviceCase: ServiceCase;
}

export const InspectionEstimatePanel: React.FC<InspectionEstimatePanelProps> = ({ serviceCase }) => {
  const { updateInspection, generateEstimate } = useServiceCase();

  // Local state for interactive editing
  const [inspectionItems, setInspectionItems] = useState<InspectionItem[]>(
    serviceCase.inspectionItems && serviceCase.inspectionItems.length > 0
      ? serviceCase.inspectionItems
      : []
  );
  const [advisorNotes, setAdvisorNotes] = useState<string>(serviceCase.inspectionNotes || '');
  const [selectedAdvisor, setSelectedAdvisor] = useState<string>(
    serviceCase.serviceAdvisorName || SERVICE_ADVISORS[0].name
  );

  const [lineItems, setLineItems] = useState<EstimateLineItem[]>(
    serviceCase.estimateLineItems && serviceCase.estimateLineItems.length > 0
      ? serviceCase.estimateLineItems
      : []
  );
  const [discount, setDiscount] = useState<number>(serviceCase.discountAmount || 0);

  // New item draft state
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemType, setNewItemType] = useState<'part' | 'labor' | 'diagnostic' | 'environmental_fee'>('part');
  const [newItemPrice, setNewItemPrice] = useState<string>('50');
  const [newItemLaborHours, setNewItemLaborHours] = useState<string>('1.0');
  const [newItemIsMandatory, setNewItemIsMandatory] = useState<boolean>(true);

  // Inspection stats
  const totalItems = inspectionItems.length;
  const passedCount = inspectionItems.filter((i) => i.status === 'pass').length;
  const attentionCount = inspectionItems.filter((i) => i.status === 'attention').length;
  const failCount = inspectionItems.filter((i) => i.status === 'fail').length;
  const healthScore = totalItems > 0 ? Math.round((passedCount / totalItems) * 100) : 100;

  // Calculation totals
  const partsSubtotal = lineItems
    .filter((i) => i.type === 'part')
    .reduce((sum, i) => sum + i.total, 0);
  const laborSubtotal = lineItems
    .filter((i) => i.type === 'labor')
    .reduce((sum, i) => sum + i.total, 0);
  const otherSubtotal = lineItems
    .filter((i) => i.type !== 'part' && i.type !== 'labor')
    .reduce((sum, i) => sum + i.total, 0);

  const rawSubtotal = partsSubtotal + laborSubtotal + otherSubtotal;
  const taxableBase = Math.max(0, rawSubtotal - discount);
  const taxAmount = Math.round(taxableBase * 0.0825 * 100) / 100;
  const totalAmount = Math.round((taxableBase + taxAmount) * 100) / 100;

  // Handlers
  const handleSetItemStatus = (id: string, status: 'pass' | 'attention' | 'fail') => {
    const updated = inspectionItems.map((item) => {
      if (item.id !== id) return item;
      return {
        ...item,
        status,
        notes: status === 'pass' ? 'Meets OEM specifications' : item.notes || 'Requires maintenance attention',
      };
    });
    setInspectionItems(updated);
    updateInspection(serviceCase.id, updated, advisorNotes, selectedAdvisor);
  };

  const handleMarkAllPass = () => {
    const updated = inspectionItems.map((item) => ({
      ...item,
      status: 'pass' as const,
      notes: 'Meets OEM specifications',
    }));
    setInspectionItems(updated);
    updateInspection(serviceCase.id, updated, advisorNotes, selectedAdvisor);
  };

  const handleSaveInspection = () => {
    updateInspection(serviceCase.id, inspectionItems, advisorNotes, selectedAdvisor);
  };

  const handleAddLineItem = () => {
    if (!newItemDesc) return;
    const price = parseFloat(newItemPrice) || 0;
    const hours = parseFloat(newItemLaborHours) || 0;
    const total = newItemType === 'labor' ? hours * 130 : price;

    const newItem: EstimateLineItem = {
      id: `item-${Date.now()}`,
      type: newItemType,
      description: newItemDesc,
      quantity: 1,
      unitPrice: price,
      laborHours: newItemType === 'labor' ? hours : undefined,
      hourlyRate: newItemType === 'labor' ? 130 : undefined,
      total,
      isMandatory: newItemIsMandatory,
      isApproved: true,
    };

    const updated = [...lineItems, newItem];
    setLineItems(updated);
    setNewItemDesc('');
    setNewItemPrice('50');
  };

  const handleRemoveLineItem = (id: string) => {
    setLineItems(lineItems.filter((i) => i.id !== id));
  };

  const handleLoadPreset = (presetName: string) => {
    const preset = SERVICE_CATALOG_PRESETS.find((p) => p.name === presetName);
    if (!preset) return;

    const formattedItems: EstimateLineItem[] = preset.items.map((item, idx) => ({
      ...item,
      id: `preset-${Date.now()}-${idx}`,
    }));

    setLineItems([...lineItems, ...formattedItems]);
  };

  const handleDispatchEstimate = () => {
    if (lineItems.length === 0) {
      alert('Please add at least one line item to the estimate before dispatching to customer.');
      return;
    }
    handleSaveInspection();
    generateEstimate(serviceCase.id, lineItems, discount);
  };

  return (
    <div className="space-y-6">
      {/* Advisor Inspection Control Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-200 text-xs font-bold uppercase tracking-wider">
            <UserCheck className="w-4 h-4" />
            <span>Stage 2: Service Advisor Inspection & Cost Estimation</span>
          </div>
          <h2 className="text-xl font-black mt-1">Vehicle Multi-Point Diagnostic & Quoting</h2>
          <p className="text-xs text-blue-100 mt-0.5">
            Inspect physical condition, calculate parts and labor charges, and generate quote for customer authorization.
          </p>
        </div>

        {/* Health Score Pill */}
        <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-xl p-3 text-center min-w-[130px]">
          <span className="text-[10px] uppercase font-bold text-blue-200 block">Inspection Health</span>
          <span className="text-2xl font-black">{healthScore}%</span>
          <span className="text-[10px] text-blue-100 block">
            {passedCount} Pass / {attentionCount} Alert / {failCount} Fail
          </span>
        </div>
      </div>

      {/* Part 1: Interactive 18-Point Vehicle Inspection */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center space-x-2">
            <ClipboardCheck className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="font-bold text-sm text-slate-900">18-Point Multi-Point Inspection Checklist</h3>
              <p className="text-xs text-slate-500">Record component status across critical vehicle subsystems</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleMarkAllPass}
              className="text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mark All Pass</span>
            </button>

            <select
              value={selectedAdvisor}
              onChange={(e) => setSelectedAdvisor(e.target.value)}
              className="text-xs font-medium bg-slate-100 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-700 focus:ring-blue-500"
            >
              {SERVICE_ADVISORS.map((sa) => (
                <option key={sa.id} value={sa.name}>
                  Advisor: {sa.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Inspection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {inspectionItems.map((item) => {
            const isPass = item.status === 'pass';
            const isAttention = item.status === 'attention';
            const isFail = item.status === 'fail';

            return (
              <div
                key={item.id}
                className={`p-3 rounded-lg border text-xs transition-all ${
                  isFail
                    ? 'bg-rose-50/70 border-rose-300 text-rose-950'
                    : isAttention
                    ? 'bg-amber-50/70 border-amber-300 text-amber-950'
                    : isPass
                    ? 'bg-emerald-50/40 border-emerald-200 text-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      {item.category}
                    </span>
                    <span className="font-semibold text-xs leading-snug">{item.label}</span>
                  </div>
                </div>

                {/* Status selector buttons */}
                <div className="flex items-center space-x-1 mt-2">
                  <button
                    onClick={() => handleSetItemStatus(item.id, 'pass')}
                    className={`flex-1 py-1 rounded text-[11px] font-bold flex items-center justify-center gap-1 border transition-colors ${
                      isPass
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Pass</span>
                  </button>

                  <button
                    onClick={() => handleSetItemStatus(item.id, 'attention')}
                    className={`flex-1 py-1 rounded text-[11px] font-bold flex items-center justify-center gap-1 border transition-colors ${
                      isAttention
                        ? 'bg-amber-500 text-white border-amber-600 shadow-2xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <AlertTriangle className="w-3 h-3" />
                    <span>Alert</span>
                  </button>

                  <button
                    onClick={() => handleSetItemStatus(item.id, 'fail')}
                    className={`flex-1 py-1 rounded text-[11px] font-bold flex items-center justify-center gap-1 border transition-colors ${
                      isFail
                        ? 'bg-rose-600 text-white border-rose-700 shadow-2xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <XCircle className="w-3 h-3" />
                    <span>Fail</span>
                  </button>
                </div>

                {/* Notes if attention or fail */}
                {(isAttention || isFail) && (
                  <div className="mt-2 pt-2 border-t border-slate-200/60">
                    <input
                      type="text"
                      placeholder="Note defect / recommended fix..."
                      value={item.notes || ''}
                      onChange={(e) => {
                        const updated = inspectionItems.map((it) =>
                          it.id === item.id ? { ...it, notes: e.target.value } : it
                        );
                        setInspectionItems(updated);
                      }}
                      className="w-full text-[11px] bg-white border border-slate-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Advisor Diagnostic Summary Notes */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Service Advisor Inspection Summary & Recommendation:
          </label>
          <textarea
            rows={2}
            value={advisorNotes}
            onChange={(e) => setAdvisorNotes(e.target.value)}
            placeholder="e.g. Front brake pads at 2mm threshold. Fluid moisture elevated. Recommend front brake overhaul and oil service..."
            className="w-full text-xs p-2.5 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Part 2: Parts & Labor Cost Estimator */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="font-bold text-sm text-slate-900">Service Cost & Labor Estimate Builder</h3>
              <p className="text-xs text-slate-500">Add parts, labor hours, diagnostic rates, and optional upgrades</p>
            </div>
          </div>

          {/* Quick Preset Loader */}
          <div className="flex items-center space-x-1.5">
            <span className="text-xs text-slate-500 font-medium">Quick Catalog Presets:</span>
            {SERVICE_CATALOG_PRESETS.map((preset) => (
              <button
                key={preset.name}
                onClick={() => handleLoadPreset(preset.name)}
                className="text-[11px] font-semibold bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 hover:border-blue-300 px-2.5 py-1 rounded transition-colors"
              >
                + {preset.name.split(' ')[0]} {preset.name.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Line Items Table */}
        {lineItems.length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-300 text-xs text-slate-500">
            <PackageCheck className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="font-semibold text-slate-700">No estimate line items yet</p>
            <p className="mt-0.5">Click a quick catalog preset above or add custom parts and labor below.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold">
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Description & Part #</th>
                  <th className="py-2.5 px-3">Qty / Hours</th>
                  <th className="py-2.5 px-3">Rate / Unit Price</th>
                  <th className="py-2.5 px-3">Total ($)</th>
                  <th className="py-2.5 px-3">Scope</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lineItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 font-semibold">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          item.type === 'part'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : item.type === 'labor'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : item.type === 'diagnostic'
                            ? 'bg-purple-50 text-purple-700 border border-purple-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-medium text-slate-900">
                      {item.description}
                      {item.partNumber && (
                        <span className="block font-mono text-[10px] text-slate-400">
                          PN: {item.partNumber}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">
                      {item.type === 'labor' ? `${item.laborHours} hrs` : item.quantity}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono">
                      ${item.type === 'labor' ? item.hourlyRate?.toFixed(2) + '/hr' : item.unitPrice.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900 font-mono">
                      ${item.total.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          item.isMandatory
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        }`}
                      >
                        {item.isMandatory ? 'Mandatory' : 'Optional Rec'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => handleRemoveLineItem(item.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add Line Item Sub-Form */}
        <div className="mt-4 pt-4 border-t border-slate-100 bg-slate-50/80 p-3 rounded-lg border border-slate-200 flex flex-wrap items-center gap-2 text-xs">
          <select
            value={newItemType}
            onChange={(e: any) => setNewItemType(e.target.value)}
            className="bg-white border border-slate-300 rounded px-2 py-1.5 font-medium text-slate-700"
          >
            <option value="part">Part / Material</option>
            <option value="labor">Labor</option>
            <option value="diagnostic">Diagnostic Scan</option>
            <option value="environmental_fee">Environmental / Fee</option>
          </select>

          <input
            type="text"
            placeholder="Item Description (e.g. Brake Caliper Kit, Engine Filter)"
            value={newItemDesc}
            onChange={(e) => setNewItemDesc(e.target.value)}
            className="flex-1 min-w-[200px] bg-white border border-slate-300 rounded px-2.5 py-1.5"
          />

          {newItemType === 'labor' ? (
            <div className="flex items-center space-x-1">
              <input
                type="number"
                step="0.1"
                placeholder="Hours"
                value={newItemLaborHours}
                onChange={(e) => setNewItemLaborHours(e.target.value)}
                className="w-18 bg-white border border-slate-300 rounded px-2 py-1.5 font-mono"
              />
              <span className="text-slate-500 text-[11px]">hrs @ $130/hr</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1">
              <span className="text-slate-400">$</span>
              <input
                type="number"
                step="0.01"
                placeholder="Price"
                value={newItemPrice}
                onChange={(e) => setNewItemPrice(e.target.value)}
                className="w-20 bg-white border border-slate-300 rounded px-2 py-1.5 font-mono"
              />
            </div>
          )}

          <label className="flex items-center space-x-1 text-[11px] text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={newItemIsMandatory}
              onChange={(e) => setNewItemIsMandatory(e.target.checked)}
              className="rounded text-blue-600"
            />
            <span>Mandatory</span>
          </label>

          <button
            onClick={handleAddLineItem}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded flex items-center space-x-1 shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Item</span>
          </button>
        </div>

        {/* Calculation Summary Card & Dispatch Action */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <span className="text-slate-500">Fleet VIP Discount ($):</span>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-20 font-mono text-xs border border-slate-300 rounded px-2 py-0.5 bg-white"
              />
            </div>
            <p className="text-[11px] text-slate-400">
              Tax calculated automatically at 8.25% standard municipal rate.
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 min-w-[280px] text-xs space-y-1.5">
            <div className="flex justify-between text-slate-600">
              <span>Parts Subtotal:</span>
              <span className="font-mono font-semibold">${partsSubtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Labor Subtotal:</span>
              <span className="font-mono font-semibold">${laborSubtotal.toFixed(2)}</span>
            </div>
            {otherSubtotal > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>Fees / Diagnostics:</span>
                <span className="font-mono font-semibold">${otherSubtotal.toFixed(2)}</span>
              </div>
            )}
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Discount Applied:</span>
                <span className="font-mono">-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Estimated Tax (8.25%):</span>
              <span className="font-mono font-semibold">${taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-900 font-bold text-sm pt-2 border-t border-slate-200">
              <span>Total Estimated Quote:</span>
              <span className="font-mono text-blue-600 text-base">${totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Generate and Send to Customer Button */}
        <div className="mt-5 flex items-center justify-end space-x-3">
          <button
            onClick={handleSaveInspection}
            className="px-4 py-2 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Save Draft
          </button>
          
          <button
            onClick={handleDispatchEstimate}
            className="flex items-center space-x-2 px-5 py-2 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all active:scale-95"
          >
            <Send className="w-4 h-4" />
            <span>Generate & Send Estimate to Customer</span>
          </button>
        </div>
      </div>
    </div>
  );
};
