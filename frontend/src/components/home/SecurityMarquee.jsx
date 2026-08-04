import Marquee from '../ui/Marquee.jsx';

const infrastructure = [
  'Secure Infrastructure',
  'Multi-Factor Authentication',
  'Hardware-Backed Key Management',
  'Continuous Monitoring',
  'Audit Trails',
  'Role-Based Access Control',
  'Swiss Regulatory Framework'
];

function SecurityMarquee() {
  return (
    <section className="bg-app-bg px-6 py-16">
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 items-center gap-8 md:grid-cols-4">
        <p className="whitespace-pre-line text-base leading-relaxed text-black/70 md:col-span-1">
          {'Built on secure,\ncompliant infrastructure.'}
        </p>
        <div className="md:col-span-3">
          <Marquee items={infrastructure} duration={30} />
        </div>
      </div>
    </section>
  );
}

export default SecurityMarquee;
