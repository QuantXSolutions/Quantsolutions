import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import PageHero from '../components/ui/PageHero.jsx';
import PillButton from '../components/ui/PillButton.jsx';

const categories = [
  {
    title: 'Real Estate',
    description:
      'Fractional ownership in residential and commercial developments, opening a traditionally high-minimum asset class to a wider range of investors.'
  },
  {
    title: 'AI Mining Facilities',
    description:
      'Tokenized participation in AI compute and mining infrastructure, positioned around the growing demand for processing capacity.'
  },
  {
    title: 'Data Centers',
    description:
      'Fractional exposure to data center developments, an asset class tied directly to the infrastructure behind digital and AI growth.'
  }
];

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function TokenizedAssetsPage() {
  return (
    <div className="bg-app-bg font-sans text-white antialiased">
      <PageHero eyebrow="Tokenized Assets" heading="Fractional Ownership, Made Accessible">
        <p>
          QuantX offers tokenized access to real world asset categories that have traditionally
          required significant capital and specialized relationships to enter.
        </p>
        <p>
          Real estate, AI mining facilities, and data centers can now be accessed in fractional
          form, each purchase reviewed and confirmed through the same disciplined process used
          across the rest of the platform.
        </p>
      </PageHero>

      <section className="border-b border-white/10 bg-white/[0.03] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[88rem]">
          <Reveal>
            <h2 className="text-2xl font-medium text-white sm:text-3xl">Asset Categories</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 p-6"
              >
                <h3 className="text-lg font-medium text-white">{cat.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/65">{cat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-app-bg px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[88rem]">
          <Reveal>
            <h2 className="text-2xl font-medium text-white sm:text-3xl">How It Works</h2>
            <div className="mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-white/70">
              <p>
                Each opportunity is listed with a token price, minimum investment, funding
                progress, and a full offering document available for download, so the on page
                summary and the complete terms are always aligned.
              </p>
              <p>
                Purchases can be funded from an existing account balance or a new dedicated
                deposit, and every purchase request is reviewed by our team before it is
                confirmed, nothing is auto approved.
              </p>
              <p className="text-white/50">
                Tokenized asset offerings involve real world assets and carry risks distinct from
                cash based investment plans, including illiquidity and the potential loss of
                capital. Full terms, risk factors, and disclosures are included in each asset's
                offering document.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-black px-6 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="text-2xl font-medium text-white sm:text-3xl">
              Explore Current Opportunities
            </h2>
            <p className="mt-4 text-[15px] text-white/60">
              Sign in to browse available tokenized assets and review offering details.
            </p>
            <div className="mt-8 flex justify-center">
              <PillButton to="/login">Sign In to Explore</PillButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default TokenizedAssetsPage;
