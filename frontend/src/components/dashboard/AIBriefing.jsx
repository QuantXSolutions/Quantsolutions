export default function AIBriefing({ message }) {
  if (!message) return null;

  return (
    <div className="mb-5">
      <p className="text-sm text-gray-500 mb-2.5">AI briefing</p>
      <div className="bg-brand-dark rounded-lg p-3">
        <p className="text-xs text-brand-offwhite leading-relaxed">{message}</p>
      </div>
    </div>
  );
}
