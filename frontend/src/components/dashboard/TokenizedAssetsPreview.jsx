import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTokenizedAssetsRequest } from '../../api/tokenizedAssetApi.js';
import { formatCurrency } from '../../utils/formatCurrency.js';

const CATEGORY_BADGES = {
  real_estate: { label: 'Real Estate', className: 'bg-brand-yellow text-brand-black' },
  ai_mining: { label: 'AI Mining', className: 'bg-navy text-white' },
  data_center: { label: 'Data Center', className: 'bg-[#B8734A] text-white' }
};

const PREVIEW_COUNT = 3;

function PreviewCard({ asset }) {
  const badge = CATEGORY_BADGES[asset.category] || { label: asset.category, className: 'bg-gray-200 text-brand-black' };

  return (
    <Link
      to={`/dashboard/tokenized-assets/${asset.slug}`}
      className="block overflow-hidden rounded-2xl bg-brand-offwhite transition-opacity hover:opacity-90"
    >
      <div className="relative h-28 bg-gray-200">
        {asset.imageUrl && (
          <img src={asset.imageUrl} alt={asset.name} className="h-full w-full object-cover" />
        )}
        <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-medium ${badge.className}`}>
          {badge.label}
        </span>
      </div>
      <div className="p-4">
        <p className="text-sm font-medium text-brand-black">{asset.name}</p>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-gray-500">Token price</span>
          <span className="font-mono font-medium text-brand-black">{formatCurrency(asset.tokenPrice)}</span>
        </div>
      </div>
    </Link>
  );
}

function TokenizedAssetsPreview() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getTokenizedAssetsRequest()
      .then(({ data }) => {
        if (isMounted) setAssets((data.assets || []).slice(0, PREVIEW_COUNT));
      })
      .catch(() => {
        if (isMounted) setAssets([]);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading || assets.length === 0) return null;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm text-gray-600">Tokenized assets</h3>
        <Link to="/dashboard/tokenized-assets" className="text-xs font-medium text-brand-yellowDark hover:underline">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {assets.map((asset) => (
          <PreviewCard key={asset.id} asset={asset} />
        ))}
      </div>
    </div>
  );
}

export default TokenizedAssetsPreview;
