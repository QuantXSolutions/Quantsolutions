import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import {
  getTokenizedAssetBySlugRequest,
  createTokenizedPurchaseRequest
} from '../api/tokenizedAssetApi.js';
import DashboardShell from '../components/dashboard/DashboardShell.jsx';
import Loader from '../components/common/Loader.jsx';
import Alert from '../components/common/Alert.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';

const CATEGORY_LABELS = {
  real_estate: 'Real Estate',
  ai_mining: 'AI Mining',
  data_center: 'Data Center'
};

function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(
    new Date(value)
  );
}

function TokenizedAssetDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState('');
  const [fundingSource, setFundingSource] = useState('balance');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let isMounted = true;
    getTokenizedAssetBySlugRequest(slug)
      .then(({ data }) => {
        if (isMounted) setAsset(data.asset);
      })
      .catch(() => {
        if (isMounted) setAsset(null);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      setMessage({ type: 'error', text: 'Enter a valid investment amount.' });
      return;
    }

    setSubmitting(true);
    try {
      await createTokenizedPurchaseRequest({
        assetId: asset.id,
        amount: numericAmount,
        fundingSource
      });
      setMessage({
        type: 'success',
        text: 'Purchase request submitted. Our team will review and confirm shortly.'
      });
      setAmount('');
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Unable to submit purchase request right now.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <DashboardShell user={user}>
        <div className="px-4 py-10 md:px-10">
          <Loader label="Loading project details..." />
        </div>
      </DashboardShell>
    );
  }

  if (!asset) {
    return (
      <DashboardShell user={user}>
        <div className="px-4 py-10 md:px-10">
          <p className="text-sm text-brand-black">Tokenized asset not found.</p>
          <Link to="/dashboard/tokenized-assets" className="mt-3 inline-block text-sm text-brand-yellowDark hover:underline">
            Back to Tokenized Assets
          </Link>
        </div>
      </DashboardShell>
    );
  }

  const fundedPercent = asset.totalRaiseTarget > 0
    ? Math.min(Math.round((asset.amountRaised / asset.totalRaiseTarget) * 100), 100)
    : 0;

  return (
    <DashboardShell user={user}>
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-medium text-brand-black">{asset.name}</h1>
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                Tokenized
              </span>
            </div>
            {asset.location && <p className="mt-1 text-sm text-gray-500">{asset.location}</p>}
            {asset.tagline && <p className="mt-2 text-base text-gray-600">{asset.tagline}</p>}
          </div>

          <div className="sm:text-right">
            <p className="text-sm text-gray-500">Token price</p>
            <p className="font-mono text-3xl font-medium text-brand-black">
              {formatCurrency(asset.tokenPrice)}
            </p>
            <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-gray-200 sm:ml-auto">
              <div className="h-full bg-brand-yellow" style={{ width: `${fundedPercent}%` }} />
            </div>
            <p className="mt-1 text-xs text-gray-500">{fundedPercent}% funded</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#purchase"
            className="rounded-full bg-brand-yellow px-6 py-2.5 text-sm font-medium text-brand-black hover:opacity-90"
          >
            Invest Now
          </a>
          {asset.pdfUrl && (
            <a
              href={asset.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand-black px-6 py-2.5 text-sm font-medium text-white hover:opacity-90"
            >
              Download Offer PDF
            </a>
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6 border-y border-gray-200 py-6 sm:grid-cols-4">
          <div>
            <p className="text-sm text-brand-black">{CATEGORY_LABELS[asset.category] || asset.category}</p>
            <p className="text-xs text-gray-500">Asset category</p>
          </div>
          <div>
            <p className="text-sm text-brand-black">{formatDate(asset.projectLaunched)}</p>
            <p className="text-xs text-gray-500">Project launched</p>
          </div>
          <div>
            <p className="text-sm text-brand-black">{formatCurrency(asset.totalRaiseTarget)}</p>
            <p className="text-xs text-gray-500">Total raise target</p>
          </div>
          <div>
            <p className="text-sm capitalize text-brand-black">{asset.developmentStatus}</p>
            <p className="text-xs text-gray-500">Development status</p>
          </div>
        </div>

        {asset.description && (
          <div className="mt-8">
            <h2 className="text-lg font-medium text-brand-black">Project Description</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{asset.description}</p>
          </div>
        )}

        {Array.isArray(asset.highlights) && asset.highlights.length > 0 && (
          <ul className="mt-6 space-y-2">
            {asset.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div id="purchase" className="mt-10 rounded-2xl bg-brand-black p-6">
          <p className="text-sm font-medium text-brand-yellow">Purchase Tokens</p>

          {message && (
            <div className="mt-4">
              <Alert variant={message.type} onClose={() => setMessage(null)}>
                {message.text}
              </Alert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="number"
              min={asset.minInvestment || 1}
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={`Min ${formatCurrency(asset.minInvestment || 0)}`}
              className="flex-1 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:border-brand-yellow focus:outline-none"
            />
            <select
              value={fundingSource}
              onChange={(e) => setFundingSource(e.target.value)}
              className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-brand-yellow focus:outline-none"
            >
              <option value="balance">Available balance</option>
              <option value="new_deposit">New deposit</option>
            </select>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-brand-yellow px-8 py-2.5 text-sm font-medium text-brand-black hover:opacity-90 disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>
          <p className="mt-3 text-xs text-white/40">
            Purchases are reviewed by our team before confirmation, nothing is auto approved.
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}

export default TokenizedAssetDetailPage;
