import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { getTokenizedAssetsRequest } from '../api/tokenizedAssetApi.js';
import DashboardShell from '../components/dashboard/DashboardShell.jsx';
import Loader from '../components/common/Loader.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';

const CATEGORY_BADGES = {
  real_estate: { label: 'Real Estate', className: 'bg-brand-yellow text-brand-black' },
  ai_mining: { label: 'AI Mining', className: 'bg-navy text-white' },
  data_center: { label: 'Data Center', className: 'bg-[#B8734A] text-white' }
};

function AssetCard({ asset }) {
  const badge = CATEGORY_BADGES[asset.category] || { label: asset.category, className: 'bg-gray-200 text-brand-black' };

  return (
    <div className="overflow-hidden rounded-2xl bg-brand-offwhite">
      <div className="relative h-40 bg-gray-200">
        {asset.imageUrl && (
          <img src={asset.imageUrl} alt={asset.name} className="h-full w-full object-cover" />
        )}
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-medium ${badge.className}`}>
          {badge.label}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-medium text-brand-black">{asset.name}</h3>
        {asset.location && <p className="mt-1 text-sm text-gray-500">{asset.location}</p>}

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-gray-500">Token price</span>
          <span className="font-mono font-medium text-brand-black">{formatCurrency(asset.tokenPrice)}</span>
        </div>

        <Link
          to={`/dashboard/tokenized-assets/${asset.slug}`}
          className="mt-5 block w-full rounded-full bg-brand-yellow py-2.5 text-center text-sm font-medium text-brand-black transition-opacity hover:opacity-90"
        >
          Explore
        </Link>
      </div>
    </div>
  );
}

function TokenizedAssetsGridPage() {
  const { user } = useAuth();
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getTokenizedAssetsRequest()
      .then(({ data }) => {
        if (isMounted) setAssets(data.assets || []);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <DashboardShell user={user}>
      <div className="px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <h1 className="font-display text-2xl font-medium text-brand-black">Tokenized Assets</h1>
        <p className="mt-1 text-sm text-gray-500">
          Fractional real world investment opportunities across real estate, AI mining, and data
          centers.
        </p>

        {loading ? (
          <div className="mt-10">
            <Loader label="Loading opportunities..." />
          </div>
        ) : assets.length === 0 ? (
          <p className="mt-10 text-sm text-gray-400">No tokenized assets are listed right now.</p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {assets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default TokenizedAssetsGridPage;
