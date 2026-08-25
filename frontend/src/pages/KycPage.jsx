import { useEffect, useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout.jsx';
import Card from '../components/common/Card.jsx';
import Button from '../components/common/Button.jsx';
import Alert from '../components/common/Alert.jsx';
import Loader from '../components/common/Loader.jsx';
import { getMyKycStatusRequest, submitKycRequest } from '../api/kycApi.js';

const ID_TYPES = [
  { value: 'passport', label: 'Passport' },
  { value: 'national_id', label: 'National ID' },
  { value: 'drivers_license', label: "Driver's License" }
];

const STATUS_COPY = {
  not_submitted: { label: 'Not started', tone: 'bg-gray-100 text-gray-700' },
  pending: { label: 'Under review', tone: 'bg-yellow-100 text-yellow-900' },
  approved: { label: 'Verified', tone: 'bg-green-100 text-green-800' },
  rejected: { label: 'Resubmission needed', tone: 'bg-red-100 text-red-800' }
};

function KycPage() {
  const [status, setStatus] = useState('not_submitted');
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ idType: 'passport', idNumber: '' });
  const [files, setFiles] = useState({ documentFront: null, documentBack: null, selfie: null });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await getMyKycStatusRequest();
      setStatus(data.status);
      setSubmission(data.submission);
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

    if (!files.documentFront) {
      setMessage({ type: 'error', text: 'Please upload a front-of-ID document image.' });
      return;
    }
    if (!form.idNumber.trim()) {
      setMessage({ type: 'error', text: 'Please enter your ID number.' });
      return;
    }

    setSubmitting(true);
    try {
      const data = new FormData();
      data.append('idType', form.idType);
      data.append('idNumber', form.idNumber);
      data.append('documentFront', files.documentFront);
      if (files.documentBack) data.append('documentBack', files.documentBack);
      if (files.selfie) data.append('selfie', files.selfie);

      await submitKycRequest(data);
      setMessage({ type: 'success', text: 'Submitted. Our team will review your documents shortly.' });
      setFiles({ documentFront: null, documentBack: null, selfie: null });
      load();
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Unable to submit right now. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <Loader label="Loading verification status..." />
      </DashboardLayout>
    );
  }

  const statusInfo = STATUS_COPY[status] || STATUS_COPY.not_submitted;
  const canSubmit = status !== 'pending' && status !== 'approved';

  return (
    <DashboardLayout>
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-white">Identity Verification</h1>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusInfo.tone}`}>
            {statusInfo.label}
          </span>
        </div>
        <p className="mt-1 text-sm text-white/50">
          Required before investing. Documents are reviewed manually by our team.
        </p>
      </div>

      {message && (
        <div className="mb-6">
          <Alert variant={message.type} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        </div>
      )}

      {status === 'approved' ? (
        <Card>
          <p className="text-sm text-white/70">
            Your identity has been verified. You're all set to invest.
          </p>
        </Card>
      ) : status === 'pending' ? (
        <Card>
          <p className="text-sm text-white/70">
            Your submission is under review. We'll notify you once it's been checked, usually
            within one to two business days.
          </p>
        </Card>
      ) : (
        <Card>
          {status === 'rejected' && submission?.adminNotes && (
            <div className="mb-5">
              <Alert variant="error">Previous submission was not approved: {submission.adminNotes}</Alert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label-field">ID type</label>
              <select
                value={form.idType}
                onChange={(e) => setForm((prev) => ({ ...prev, idType: e.target.value }))}
                className="input-field"
              >
                {ID_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-field">ID number</label>
              <input
                value={form.idNumber}
                onChange={(e) => setForm((prev) => ({ ...prev, idNumber: e.target.value }))}
                placeholder="e.g. P1234567"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="label-field">Front of ID (required)</label>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => setFiles((prev) => ({ ...prev, documentFront: e.target.files[0] }))}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="label-field">Back of ID (if applicable)</label>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => setFiles((prev) => ({ ...prev, documentBack: e.target.files[0] }))}
                className="input-field"
              />
            </div>

            <div>
              <label className="label-field">Selfie holding your ID (recommended)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFiles((prev) => ({ ...prev, selfie: e.target.files[0] }))}
                className="input-field"
              />
            </div>

            <Button type="submit" fullWidth disabled={submitting || !canSubmit}>
              {submitting ? 'Submitting...' : 'Submit for Review'}
            </Button>
          </form>
        </Card>
      )}
    </DashboardLayout>
  );
}

export default KycPage;
