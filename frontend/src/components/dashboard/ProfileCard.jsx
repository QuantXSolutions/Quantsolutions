export default function ProfileCard({ name, tier }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="hidden md:flex items-center gap-2.5 pb-4 border-b border-gray-300/60">
      <div className="w-9 h-9 rounded-full bg-brand-charcoal flex items-center justify-center font-display font-medium text-[13px] text-brand-yellow shrink-0">
        {initials}
      </div>
      <div>
        <p className="text-sm font-medium text-brand-black leading-tight">{name}</p>
        <p className="text-xs text-gray-500 leading-tight">{tier}</p>
      </div>
    </div>
  );
}
