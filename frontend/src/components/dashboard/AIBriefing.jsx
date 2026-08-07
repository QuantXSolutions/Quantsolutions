// Uses the admin-set briefing text when present (see Admin > Clients).
// Falls back to a templated sentence computed from real ROI/plan data when
// no admin has set one yet — this fallback is not a genuine AI generation,
// just a plain computed sentence, kept honest in this comment.
function computedFallback({ activePlans, roiPercent }) {
  if (!activePlans) {
    return 'Once you have an active plan, you\'ll see performance commentary here.';
  }
  if (roiPercent > 0) {
    return `Your portfolio is up ${roiPercent}% since inception, tracking positively across ${activePlans} active plan${activePlans > 1 ? 's' : ''}.`;
  }
  if (roiPercent < 0) {
    return `Your portfolio is down ${Math.abs(roiPercent)}% since inception. Markets fluctuate — this reflects real recorded performance, not a projection.`;
  }
  return 'Your portfolio value is holding steady since inception.';
}

function AIBriefing({ briefingText, activePlans, roiPercent }) {
  const text = briefingText || computedFallback({ activePlans, roiPercent });
  return (
    <div className="rounded-2xl bg-brand-black p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-white/40">AI briefing</p>
      <p className="mt-2 text-sm text-brand-offwhite">{text}</p>
    </div>
  );
}

export default AIBriefing;
