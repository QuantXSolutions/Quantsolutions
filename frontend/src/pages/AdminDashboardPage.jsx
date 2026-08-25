import { useEffect, useState } from 'react';
import Card from '../components/common/Card.jsx';
import Loader from '../components/common/Loader.jsx';
import Alert from '../components/common/Alert.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import {
  getAllDepositsRequest,
  getAllWithdrawalsRequest,
  updateDepositStatusRequest,
  updateWithdrawalStatusRequest,
  getAllPlanSelectionsRequest,
  approvePlanSelectionRequest,
  rejectPlanSelectionRequest,
  updatePlanSelectionValueRequest,
  getAllPlanPerformanceRequest,
  applyPlanPerformanceRequest,
  getAllUsersRequest,
  updateUserBriefingRequest,
  getClientAllocationRequest,
  updateClientAllocationRequest,
  clearClientAllocationRequest,
  getAdminTokenizedAssetsRequest,
  createTokenizedAssetRequest,
  updateTokenizedAssetRequest,
  deleteTokenizedAssetRequest,
  getAdminTokenizedPurchasesRequest,
  approveTokenizedPurchaseRequest,
  rejectTokenizedPurchaseRequest,
  getAdminKycListRequest,
  getAdminKycDetailRequest,
  approveKycRequest,
  rejectKycRequest
} from '../api/adminApi.js';
import { getInvestmentsRequest } from '../api/investmentApi.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import { formatDate } from '../utils/formatDate.js';

const statusStyles = {
  approved: 'bg-green-100 text-green-800',
  active: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-900',
  rejected: 'bg-red-100 text-red-800',
  closed: 'bg-gray-100 text-gray-700'
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
        statusStyles[status] || 'bg-gray-100 text-gray-700'
      }`}
    >
      {status}
    </span>
  );
}

function RequestTable({ rows, type, onUpdateStatus, updatingId }) {
  if (rows.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-500">
        No {type} requests to review.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-500">
            <th className="py-3 pr-4">Reference</th>
            <th className="py-3 pr-4">Client</th>
            <th className="py-3 pr-4">Amount</th>
            {type === 'deposit' && <th className="py-3 pr-4">Method</th>}
            {type === 'withdrawal' && <th className="py-3 pr-4">Payout Details</th>}
            <th className="py-3 pr-4">Status</th>
            <th className="py-3 pr-4">Date</th>
            <th className="py-3 pr-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-gray-100 align-top">
              <td className="py-3 pr-4 font-mono text-xs text-gray-600">{row.reference}</td>
              <td className="py-3 pr-4">
                <p className="font-medium text-white">
                  {row.clientFirstName} {row.clientLastName}
                </p>
                <p className="text-xs text-gray-500">{row.clientEmail}</p>
              </td>
              <td className="py-3 pr-4 font-medium text-white">
                {formatCurrency(row.amount)}
              </td>
              {type === 'deposit' && (
                <td className="py-3 pr-4 capitalize text-gray-600">
                  <p>{row.method?.replace('_', ' ')}</p>
                  {row.txHash && (
                    <p className="mt-0.5 max-w-[220px] truncate text-xs normal-case text-gray-400" title={row.txHash}>
                      tx: {row.txHash}
                    </p>
                  )}
                  {row.walletAddress && (
                    <p className="mt-0.5 max-w-[220px] truncate text-xs normal-case text-gray-400" title={row.walletAddress}>
                      from: {row.walletAddress}
                    </p>
                  )}
                </td>
              )}
              {type === 'withdrawal' && (
                <td className="py-3 pr-4 text-gray-600">
                  {row.method === 'bank_transfer' ? (
                    <>
                      <p>{row.bankName}</p>
                      <p className="text-xs text-gray-400">
                        {row.accountName} — {row.accountNumber}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="capitalize">{row.method}</p>
                      <p className="text-xs text-gray-400">
                        {row.walletAddress || 'No address provided — contact client by email'}
                      </p>
                    </>
                  )}
                </td>
              )}
              <td className="py-3 pr-4">
                <StatusBadge status={row.status} />
              </td>
              <td className="py-3 pr-4 text-gray-500">{formatDate(row.createdAt)}</td>
              <td className="py-3 pr-4">
                {row.status === 'pending' ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => onUpdateStatus(row.id, 'approved')}
                      disabled={updatingId === row.id}
                      className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => onUpdateStatus(row.id, 'rejected')}
                      disabled={updatingId === row.id}
                      className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <span className="text-xs text-gray-400">No actions available</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlanSelectionsTab() {
  const [selections, setSelections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [valueInput, setValueInput] = useState('');
  const [notesInput, setNotesInput] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await getAllPlanSelectionsRequest();
      setSelections(data.selections || []);
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Unable to load plan selections.'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleApprove = async (id) => {
    setBusyId(id);
    try {
      await approvePlanSelectionRequest(id);
      setMessage({ type: 'success', text: 'Plan selection approved.' });
      await load();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Unable to approve.' });
    } finally {
      setBusyId(null);
    }
  };

  const handleReject = async (id) => {
    setBusyId(id);
    try {
      await rejectPlanSelectionRequest(id);
      setMessage({ type: 'success', text: 'Plan selection rejected.' });
      await load();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Unable to reject.' });
    } finally {
      setBusyId(null);
    }
  };

  const startEditingValue = (selection) => {
    setEditingId(selection.id);
    setValueInput(String(selection.currentValue));
    setNotesInput('');
  };

  const submitValue = async (id) => {
    setBusyId(id);
    try {
      await updatePlanSelectionValueRequest(id, Number(valueInput), notesInput);
      setMessage({ type: 'success', text: "Client's portfolio value updated." });
      setEditingId(null);
      await load();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Unable to update value.' });
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <Loader label="Loading plan selections..." />;

  return (
    <div>
      {message && (
        <div className="mb-4">
          <Alert variant={message.type} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        </div>
      )}
      {selections.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">No plan selections yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-500">
                <th className="py-3 pr-4">Client</th>
                <th className="py-3 pr-4">Plan</th>
                <th className="py-3 pr-4">Invested</th>
                <th className="py-3 pr-4">Current Value</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {selections.map((s) => (
                <tr key={s.id} className="border-b border-gray-100 align-top">
                  <td className="py-3 pr-4">
                    <p className="font-medium text-white">
                      {s.clientFirstName} {s.clientLastName}
                    </p>
                    <p className="text-xs text-gray-500">{s.clientEmail}</p>
                  </td>
                  <td className="py-3 pr-4 font-medium text-white">{s.planName}</td>
                  <td className="py-3 pr-4">{formatCurrency(s.investedAmount)}</td>
                  <td className="py-3 pr-4">
                    {editingId === s.id ? (
                      <input
                        type="number"
                        step="0.01"
                        value={valueInput}
                        onChange={(e) => setValueInput(e.target.value)}
                        className="w-28 rounded border border-gray-300 px-2 py-1 text-sm"
                      />
                    ) : (
                      formatCurrency(s.currentValue)
                    )}
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge status={s.status} />
                  </td>
                  <td className="py-3 pr-4">
                    {s.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(s.id)}
                          disabled={busyId === s.id}
                          className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(s.id)}
                          disabled={busyId === s.id}
                          className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                    {s.status === 'active' &&
                      (editingId === s.id ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => submitValue(s.id)}
                            disabled={busyId === s.id}
                            className="rounded-md bg-brand-black px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-200"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => startEditingValue(s)}
                          className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-200"
                        >
                          Adjust Value
                        </button>
                      ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function PlanPerformanceTab() {
  const [plans, setPlans] = useState([]);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ investmentId: '', periodLabel: '', returnPercent: '', notes: '' });

  const load = async () => {
    setLoading(true);
    try {
      const [plansRes, entriesRes] = await Promise.allSettled([
        getInvestmentsRequest(),
        getAllPlanPerformanceRequest()
      ]);
      if (plansRes.status === 'fulfilled') setPlans(plansRes.value.data.investments || []);
      if (entriesRes.status === 'fulfilled') setEntries(entriesRes.value.data.entries || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    if (!form.investmentId || !form.periodLabel || form.returnPercent === '') {
      setMessage({ type: 'error', text: 'Plan, period label, and return percent are required.' });
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await applyPlanPerformanceRequest({
        investmentId: form.investmentId,
        periodLabel: form.periodLabel,
        returnPercent: Number(form.returnPercent),
        notes: form.notes
      });
      setMessage({ type: 'success', text: data.message });
      setForm({ investmentId: '', periodLabel: '', returnPercent: '', notes: '' });
      await load();
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Unable to apply this period return.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading plan performance..." />;

  return (
    <div>
      {message && (
        <div className="mb-4">
          <Alert variant={message.type} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">
            Plan
          </label>
          <select
            value={form.investmentId}
            onChange={(e) => setForm({ ...form, investmentId: e.target.value })}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Select a plan</option>
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <Input
          label="Period label"
          name="periodLabel"
          placeholder="e.g. July 2026"
          value={form.periodLabel}
          onChange={(e) => setForm({ ...form, periodLabel: e.target.value })}
        />
        <Input
          label="Return % (real, reported)"
          name="returnPercent"
          type="number"
          step="0.01"
          placeholder="e.g. 2.3 or -1.5"
          value={form.returnPercent}
          onChange={(e) => setForm({ ...form, returnPercent: e.target.value })}
        />
        <Input
          label="Notes (optional)"
          name="notes"
          placeholder="Internal note"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />
        <div className="flex items-end">
          <Button type="submit" loading={submitting} fullWidth>
            Apply to All Active Accounts
          </Button>
        </div>
      </form>

      <p className="mb-6 text-xs text-gray-400">
        This applies the entered return to every currently active client account in the selected
        plan, in one action. Only use this to report a real, actual result for that period — this
        never runs automatically.
      </p>

      <h3 className="mb-3 text-sm font-semibold text-white">History</h3>
      {entries.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500">No performance entries yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-500">
                <th className="py-3 pr-4">Plan</th>
                <th className="py-3 pr-4">Period</th>
                <th className="py-3 pr-4">Return</th>
                <th className="py-3 pr-4">Accounts Applied</th>
                <th className="py-3 pr-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id} className="border-b border-gray-100">
                  <td className="py-3 pr-4 font-medium text-white">{e.planName}</td>
                  <td className="py-3 pr-4">{e.periodLabel}</td>
                  <td
                    className={`py-3 pr-4 font-semibold ${
                      Number(e.returnPercent) >= 0 ? 'text-green-700' : 'text-red-700'
                    }`}
                  >
                    {Number(e.returnPercent) >= 0 ? '+' : ''}
                    {Number(e.returnPercent).toFixed(2)}%
                  </td>
                  <td className="py-3 pr-4">{e.accountsApplied}</td>
                  <td className="py-3 pr-4 text-gray-500">{formatDate(e.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const ALLOCATION_CATEGORIES = ['Real Estate', 'Crypto', 'Stocks', 'Renewable Energy', 'Private Credit'];

function ClientDetailsTab() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [allocationInputs, setAllocationInputs] = useState({});
  const [loadingAllocation, setLoadingAllocation] = useState(false);
  const [savingId, setSavingId] = useState(null);
  const [search, setSearch] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    try {
      const { data } = await getAllUsersRequest();
      setUsers(data.users || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Unable to load clients.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const emptyAllocationInputs = () =>
    ALLOCATION_CATEGORIES.reduce((acc, c) => ({ ...acc, [c]: '' }), {});

  const startEditing = async (user) => {
    setEditingId(user.id);
    setTextInput(user.aiBriefing || '');
    setAllocationInputs(emptyAllocationInputs());
    setMessage(null);
    setLoadingAllocation(true);
    try {
      const { data } = await getClientAllocationRequest(user.id);
      const filled = emptyAllocationInputs();
      (data.allocations || []).forEach((a) => {
        filled[a.category] = String(a.percentage);
      });
      setAllocationInputs(filled);
    } catch (err) {
      // Leave inputs blank — client just has no override set yet.
    } finally {
      setLoadingAllocation(false);
    }
  };

  const totalAllocation = ALLOCATION_CATEGORIES.reduce(
    (sum, c) => sum + (Number(allocationInputs[c]) || 0),
    0
  );

  const handleSave = async (userId) => {
    setSavingId(userId);
    try {
      await updateUserBriefingRequest(userId, textInput.trim());

      const hasAnyAllocationInput = ALLOCATION_CATEGORIES.some((c) => allocationInputs[c] !== '');
      if (hasAnyAllocationInput) {
        const allocations = ALLOCATION_CATEGORIES.map((category) => ({
          category,
          percentage: Number(allocationInputs[category]) || 0
        }));
        await updateClientAllocationRequest(userId, allocations);
      }

      setMessage({ type: 'success', text: 'Client details updated.' });
      setEditingId(null);
      await loadUsers();
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Unable to update client details.'
      });
    } finally {
      setSavingId(null);
    }
  };

  const handleClearAllocation = async (userId) => {
    setSavingId(userId);
    try {
      await clearClientAllocationRequest(userId);
      setAllocationInputs(emptyAllocationInputs());
      setMessage({ type: 'success', text: 'Allocation override cleared — showing computed values again.' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Unable to clear allocation override.' });
    } finally {
      setSavingId(null);
    }
  };

  const filteredUsers = users.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.email.toLowerCase().includes(q) ||
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(q)
    );
  });

  if (loading) return <Loader label="Loading clients..." />;

  return (
    <div>
      <p className="mb-4 text-sm text-gray-500">
        Set the AI briefing sentence and asset allocation breakdown shown on a client's
        dashboard. Leave the briefing blank to fall back to a computed sentence based on real
        ROI. Leave allocation percentages blank to fall back to the real, investment-derived
        breakdown.
      </p>

      {message && (
        <div className="mb-4">
          <Alert variant={message.type} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        </div>
      )}

      <Input
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4"
      />

      <div className="space-y-3">
        {filteredUsers.map((user) => (
          <div key={user.id} className="rounded-lg border border-white/10 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-white">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              {editingId !== user.id && (
                <Button variant="outline" onClick={() => startEditing(user)}>
                  Edit
                </Button>
              )}
            </div>

            {user.aiBriefing && editingId !== user.id && (
              <p className="mt-3 rounded-md bg-black/20 p-3 text-sm text-gray-300">
                {user.aiBriefing}
              </p>
            )}

            {editingId === user.id && (
              <div className="mt-4 space-y-5">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                    AI briefing
                  </label>
                  <textarea
                    rows={3}
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="e.g. Growth Plan tracking 1.4pts above model target this period."
                    className="input-field resize-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Asset allocation (%)
                  </label>
                  {loadingAllocation ? (
                    <p className="text-sm text-gray-500">Loading current allocation...</p>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {ALLOCATION_CATEGORIES.map((category) => (
                          <div key={category}>
                            <label className="mb-1 block text-xs text-gray-500">{category}</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              step="0.1"
                              value={allocationInputs[category] ?? ''}
                              onChange={(e) =>
                                setAllocationInputs((prev) => ({
                                  ...prev,
                                  [category]: e.target.value
                                }))
                              }
                              placeholder="0"
                              className="input-field"
                            />
                          </div>
                        ))}
                      </div>
                      <p
                        className={`mt-2 text-xs ${
                          totalAllocation === 0 || totalAllocation === 100
                            ? 'text-gray-500'
                            : 'text-yellow-500'
                        }`}
                      >
                        Total: {totalAllocation}%
                        {totalAllocation !== 0 && totalAllocation !== 100 && ' — should usually add up to 100%'}
                      </p>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => handleSave(user.id)} disabled={savingId === user.id}>
                    {savingId === user.id ? 'Saving...' : 'Save'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleClearAllocation(user.id)}
                    disabled={savingId === user.id}
                  >
                    Reset allocation to computed
                  </Button>
                  <Button variant="outline" onClick={() => setEditingId(null)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const ASSET_CATEGORIES = [
  { value: 'real_estate', label: 'Real estate' },
  { value: 'ai_mining', label: 'AI mining' },
  { value: 'data_center', label: 'Data center' }
];
const DEV_STATUSES = ['open', 'funded', 'closed'];

function TokenizedAssetForm({ initial, onSaved, onCancel }) {
  const [form, setForm] = useState({
    name: initial?.name || '',
    category: initial?.category || 'real_estate',
    location: initial?.location || '',
    tagline: initial?.tagline || '',
    description: initial?.description || '',
    highlights: initial?.highlights?.length ? initial.highlights : [''],
    tokenPrice: initial?.tokenPrice || '',
    minInvestment: initial?.minInvestment || '',
    totalRaiseTarget: initial?.totalRaiseTarget || '',
    expectedRoi: initial?.expectedRoi || '',
    projectLaunched: initial?.projectLaunched ? initial.projectLaunched.slice(0, 10) : '',
    developmentStatus: initial?.developmentStatus || 'open'
  });
  const [imageFile, setImageFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const updateHighlight = (index, value) => {
    const next = [...form.highlights];
    next[index] = value;
    setForm((prev) => ({ ...prev, highlights: next }));
  };
  const addHighlight = () =>
    setForm((prev) => ({ ...prev, highlights: [...prev.highlights, ''] }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === 'highlights') {
          data.append('highlights', JSON.stringify(value.filter((h) => h.trim())));
        } else if (value !== '') {
          data.append(key, value);
        }
      });
      if (imageFile) data.append('image', imageFile);
      if (pdfFile) data.append('pdf', pdfFile);

      if (initial) {
        await updateTokenizedAssetRequest(initial.id, data);
      } else {
        await createTokenizedAssetRequest(data);
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save this asset.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-white/10 p-5">
      <h3 className="text-lg font-medium text-white">
        {initial ? 'Edit tokenized asset' : 'Add tokenized asset'}
      </h3>
      {error && (
        <Alert variant="error" onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Input
        label="Project name"
        value={form.name}
        onChange={(e) => updateField('name', e.target.value)}
        placeholder="Danube Heights"
        required
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label-field">Category</label>
          <select
            value={form.category}
            onChange={(e) => updateField('category', e.target.value)}
            className="input-field"
          >
            {ASSET_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label-field">Development status</label>
          <select
            value={form.developmentStatus}
            onChange={(e) => updateField('developmentStatus', e.target.value)}
            className="input-field"
          >
            {DEV_STATUSES.map((s) => (
              <option key={s} value={s} className="capitalize">
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Input
        label="Location"
        value={form.location}
        onChange={(e) => updateField('location', e.target.value)}
        placeholder="Dubai Sports City"
      />
      <Input
        label="Tagline"
        value={form.tagline}
        onChange={(e) => updateField('tagline', e.target.value)}
        placeholder="Your gateway to modern living, tokenized for global investors."
      />

      <div>
        <label className="label-field">
          Short description, keep this brief, full detail belongs in the PDF
        </label>
        <textarea
          rows={3}
          maxLength={2000}
          value={form.description}
          onChange={(e) => updateField('description', e.target.value)}
          placeholder="A residential development in Dubai Sports City..."
          className="input-field resize-none"
        />
        <p className="mt-1 text-xs text-gray-500">{form.description.length}/2000</p>
      </div>

      <div>
        <label className="label-field">Highlights</label>
        {form.highlights.map((h, i) => (
          <input
            key={i}
            value={h}
            onChange={(e) => updateHighlight(i, e.target.value)}
            placeholder="Target 7.5% return over 9 month term"
            className="input-field mb-2"
          />
        ))}
        <button type="button" onClick={addHighlight} className="text-sm text-brand-yellow hover:underline">
          + Add highlight
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Token price (USD)"
          type="number"
          step="0.01"
          value={form.tokenPrice}
          onChange={(e) => updateField('tokenPrice', e.target.value)}
          required
        />
        <Input
          label="Min investment (USD)"
          type="number"
          step="0.01"
          value={form.minInvestment}
          onChange={(e) => updateField('minInvestment', e.target.value)}
        />
        <Input
          label="Total raise target (USD)"
          type="number"
          step="0.01"
          value={form.totalRaiseTarget}
          onChange={(e) => updateField('totalRaiseTarget', e.target.value)}
        />
        <Input
          label="Expected ROI (%)"
          type="number"
          step="0.01"
          value={form.expectedRoi}
          onChange={(e) => updateField('expectedRoi', e.target.value)}
        />
        <Input
          label="Project launched"
          type="date"
          value={form.projectLaunched}
          onChange={(e) => updateField('projectLaunched', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label-field">Listing image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            className="input-field"
          />
        </div>
        <div>
          <label className="label-field">Offer PDF</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setPdfFile(e.target.files[0])}
            className="input-field"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : initial ? 'Save changes' : 'Create asset'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

function TokenizedAssetsTab() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState(null);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const { data } = await getAdminTokenizedAssetsRequest();
      setAssets(data.assets || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this tokenized asset? This cannot be undone.')) return;
    try {
      await deleteTokenizedAssetRequest(id);
      setMessage({ type: 'success', text: 'Asset deleted.' });
      loadAssets();
    } catch (err) {
      setMessage({ type: 'error', text: 'Unable to delete this asset.' });
    }
  };

  if (loading) return <Loader label="Loading tokenized assets..." />;

  return (
    <div>
      {message && (
        <div className="mb-4">
          <Alert variant={message.type} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        </div>
      )}

      {showForm ? (
        <TokenizedAssetForm
          initial={editing}
          onSaved={() => {
            setShowForm(false);
            setEditing(null);
            loadAssets();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      ) : (
        <>
          <Button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
            className="mb-5"
          >
            + Add tokenized asset
          </Button>

          <div className="space-y-3">
            {assets.map((asset) => (
              <div
                key={asset.id}
                className="flex flex-col gap-3 rounded-lg border border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-white">{asset.name}</p>
                  <p className="text-xs text-gray-500 capitalize">
                    {asset.category.replace('_', ' ')} &middot; {formatCurrency(asset.tokenPrice)} per
                    token &middot; {asset.developmentStatus}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEditing(asset);
                      setShowForm(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button variant="outline" onClick={() => handleDelete(asset.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
            {assets.length === 0 && (
              <p className="text-sm text-gray-500">No tokenized assets listed yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function TokenizedPurchasesTab() {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const loadPurchases = async () => {
    setLoading(true);
    try {
      const { data } = await getAdminTokenizedPurchasesRequest();
      setPurchases(data.purchases || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPurchases();
  }, []);

  const handleDecision = async (id, action) => {
    try {
      if (action === 'approve') await approveTokenizedPurchaseRequest(id);
      else await rejectTokenizedPurchaseRequest(id);
      setMessage({ type: 'success', text: `Purchase ${action}d.` });
      loadPurchases();
    } catch (err) {
      setMessage({ type: 'error', text: 'Unable to update this purchase.' });
    }
  };

  if (loading) return <Loader label="Loading purchase requests..." />;

  return (
    <div>
      {message && (
        <div className="mb-4">
          <Alert variant={message.type} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-500">
              <th className="py-3 pr-4">Client</th>
              <th className="py-3 pr-4">Asset</th>
              <th className="py-3 pr-4">Amount</th>
              <th className="py-3 pr-4">Funding</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((p) => (
              <tr key={p.id} className="border-b border-white/10">
                <td className="py-3 pr-4">
                  <p className="text-white">{p.clientFirstName} {p.clientLastName}</p>
                  <p className="text-xs text-gray-500">{p.clientEmail}</p>
                </td>
                <td className="py-3 pr-4 text-white">{p.assetName}</td>
                <td className="py-3 pr-4 font-mono text-white">{formatCurrency(p.amountInvested)}</td>
                <td className="py-3 pr-4 capitalize text-gray-400">{p.fundingSource.replace('_', ' ')}</td>
                <td className="py-3 pr-4 capitalize text-gray-400">{p.status}</td>
                <td className="py-3 pr-4">
                  {p.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button onClick={() => handleDecision(p.id, 'approve')}>Approve</Button>
                      <Button variant="outline" onClick={() => handleDecision(p.id, 'reject')}>
                        Reject
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {purchases.length === 0 && (
          <p className="py-6 text-center text-sm text-gray-500">No purchase requests yet.</p>
        )}
      </div>
    </div>
  );
}

function KycReviewTab() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [notes, setNotes] = useState('');
  const [acting, setActing] = useState(false);
  const [message, setMessage] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await getAdminKycListRequest();
      setSubmissions(data.submissions || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openDetail = async (submission) => {
    setSelected(submission);
    setDetail(null);
    setNotes('');
    try {
      const { data } = await getAdminKycDetailRequest(submission.id);
      setDetail(data.submission);
    } catch (err) {
      setMessage({ type: 'error', text: 'Unable to load submission documents.' });
    }
  };

  const handleDecision = async (action) => {
    setActing(true);
    try {
      if (action === 'approve') await approveKycRequest(selected.id, notes);
      else await rejectKycRequest(selected.id, notes);
      setMessage({ type: 'success', text: `KYC ${action}d.` });
      setSelected(null);
      setDetail(null);
      load();
    } catch (err) {
      setMessage({ type: 'error', text: 'Unable to update this submission.' });
    } finally {
      setActing(false);
    }
  };

  if (loading) return <Loader label="Loading KYC submissions..." />;

  if (selected) {
    return (
      <div>
        <button onClick={() => setSelected(null)} className="mb-4 text-sm text-gray-400 hover:underline">
          &larr; Back to list
        </button>
        {message && (
          <div className="mb-4">
            <Alert variant={message.type} onClose={() => setMessage(null)}>
              {message.text}
            </Alert>
          </div>
        )}
        {!detail ? (
          <Loader label="Loading documents..." />
        ) : (
          <div className="space-y-5">
            <div>
              <p className="text-sm font-medium text-white">
                {detail.clientFirstName} {detail.clientLastName}
              </p>
              <p className="text-xs text-gray-500">{detail.clientEmail}</p>
              <p className="mt-2 text-sm text-gray-400 capitalize">
                {detail.idType?.replace('_', ' ')} &middot; {detail.idNumber}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="mb-2 text-xs text-gray-500">Front of ID</p>
                <a href={detail.documentFrontUrl} target="_blank" rel="noreferrer">
                  <img src={detail.documentFrontUrl} alt="Front of ID" className="rounded-lg border border-white/10" />
                </a>
              </div>
              {detail.documentBackUrl && (
                <div>
                  <p className="mb-2 text-xs text-gray-500">Back of ID</p>
                  <a href={detail.documentBackUrl} target="_blank" rel="noreferrer">
                    <img src={detail.documentBackUrl} alt="Back of ID" className="rounded-lg border border-white/10" />
                  </a>
                </div>
              )}
              {detail.selfieUrl && (
                <div>
                  <p className="mb-2 text-xs text-gray-500">Selfie</p>
                  <a href={detail.selfieUrl} target="_blank" rel="noreferrer">
                    <img src={detail.selfieUrl} alt="Selfie" className="rounded-lg border border-white/10" />
                  </a>
                </div>
              )}
            </div>

            <div>
              <label className="label-field">Notes (shown to client if rejected)</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-field resize-none"
                placeholder="Optional"
              />
            </div>

            {detail.status === 'pending' && (
              <div className="flex gap-2">
                <Button onClick={() => handleDecision('approve')} disabled={acting}>
                  Approve
                </Button>
                <Button variant="outline" onClick={() => handleDecision('reject')} disabled={acting}>
                  Reject
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      {message && (
        <div className="mb-4">
          <Alert variant={message.type} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        </div>
      )}
      <div className="space-y-3">
        {submissions.map((s) => (
          <button
            key={s.id}
            onClick={() => openDetail(s)}
            className="flex w-full items-center justify-between rounded-lg border border-white/10 p-4 text-left hover:bg-white/5"
          >
            <div>
              <p className="text-sm text-white">{s.clientFirstName} {s.clientLastName}</p>
              <p className="text-xs text-gray-500">{s.clientEmail}</p>
            </div>
            <span className="text-xs capitalize text-gray-400">{s.status}</span>
          </button>
        ))}
        {submissions.length === 0 && (
          <p className="text-sm text-gray-500">No KYC submissions yet.</p>
        )}
      </div>
    </div>
  );
}

function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('deposits');
  const [deposits, setDeposits] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [depositsRes, withdrawalsRes] = await Promise.allSettled([
        getAllDepositsRequest(),
        getAllWithdrawalsRequest()
      ]);

      if (depositsRes.status === 'fulfilled') {
        setDeposits(depositsRes.value.data.deposits || []);
      } else {
        setDeposits([]);
      }

      if (withdrawalsRes.status === 'fulfilled') {
        setWithdrawals(withdrawalsRes.value.data.withdrawals || []);
      } else {
        setWithdrawals([]);
      }

      if (depositsRes.status === 'rejected' && withdrawalsRes.status === 'rejected') {
        setError('Unable to load requests at this time. Please try again shortly.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'deposits' || activeTab === 'withdrawals') {
      loadData();
    }
  }, [activeTab]);

  const handleUpdateDeposit = async (id, status) => {
    setUpdatingId(id);
    setActionMessage(null);
    try {
      await updateDepositStatusRequest(id, status);
      setActionMessage({ type: 'success', text: `Deposit request ${status}.` });
      await loadData();
    } catch (err) {
      setActionMessage({
        type: 'error',
        text: err.response?.data?.message || 'Unable to update deposit status.'
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleUpdateWithdrawal = async (id, status) => {
    setUpdatingId(id);
    setActionMessage(null);
    try {
      await updateWithdrawalStatusRequest(id, status);
      setActionMessage({ type: 'success', text: `Withdrawal request ${status}.` });
      await loadData();
    } catch (err) {
      setActionMessage({
        type: 'error',
        text: err.response?.data?.message || 'Unable to update withdrawal status.'
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingDepositsCount = deposits.filter((d) => d.status === 'pending').length;
  const pendingWithdrawalsCount = withdrawals.filter((w) => w.status === 'pending').length;

  const tabs = [
    { key: 'deposits', label: 'Deposit Requests', badge: pendingDepositsCount },
    { key: 'withdrawals', label: 'Withdrawal Requests', badge: pendingWithdrawalsCount },
    { key: 'plan-selections', label: 'Plan Selections' },
    { key: 'plan-performance', label: 'Plan Performance' },
    { key: 'client-briefings', label: 'Client Details' },
    { key: 'tokenized-assets', label: 'Tokenized Assets' },
    { key: 'tokenized-purchases', label: 'Tokenized Purchases' },
    { key: 'kyc-review', label: 'KYC Review' }
  ];

  return (
    <div className="container-page section">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Review client requests, manage plan selections, and report plan performance.
        </p>
      </div>

      {error && (
        <div className="mb-6">
          <Alert variant="error">{error}</Alert>
        </div>
      )}

      {actionMessage && (
        <div className="mb-6">
          <Alert variant={actionMessage.type} onClose={() => setActionMessage(null)}>
            {actionMessage.text}
          </Alert>
        </div>
      )}

      <Card>
        <div className="mb-6 flex flex-wrap gap-3 border-b border-white/10 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-md px-4 py-2 text-sm font-semibold ${
                activeTab === tab.key
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
              {!!tab.badge && (
                <span className="ml-2 rounded-full bg-brand-yellow px-2 py-0.5 text-xs font-bold text-white">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
          {(activeTab === 'deposits' || activeTab === 'withdrawals') && (
            <Button variant="outline" onClick={loadData} className="ml-auto">
              Refresh
            </Button>
          )}
        </div>

        {activeTab === 'deposits' &&
          (loading ? (
            <Loader label="Loading requests..." />
          ) : (
            <RequestTable
              rows={deposits}
              type="deposit"
              onUpdateStatus={handleUpdateDeposit}
              updatingId={updatingId}
            />
          ))}
        {activeTab === 'withdrawals' &&
          (loading ? (
            <Loader label="Loading requests..." />
          ) : (
            <RequestTable
              rows={withdrawals}
              type="withdrawal"
              onUpdateStatus={handleUpdateWithdrawal}
              updatingId={updatingId}
            />
          ))}
        {activeTab === 'plan-selections' && <PlanSelectionsTab />}
        {activeTab === 'plan-performance' && <PlanPerformanceTab />}
        {activeTab === 'client-briefings' && <ClientDetailsTab />}
        {activeTab === 'tokenized-assets' && <TokenizedAssetsTab />}
        {activeTab === 'tokenized-purchases' && <TokenizedPurchasesTab />}
        {activeTab === 'kyc-review' && <KycReviewTab />}
      </Card>
    </div>
  );
}

export default AdminDashboardPage;
