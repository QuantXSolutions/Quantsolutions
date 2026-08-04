import PageHero from '../components/ui/PageHero.jsx';
import Accordion from '../components/ui/Accordion.jsx';

const faqs = [
  {
    question: 'What is QuantX?',
    answer:
      'QuantX is a technology platform designed to power AI-driven digital asset portfolio management. The platform combines artificial intelligence, portfolio analytics, market intelligence, and rules-based risk management to make digital asset investing more accessible and manageable.'
  },
  {
    question: 'Is QuantX a bank?',
    answer: 'No. QuantX is a technology platform and is not a bank.'
  },
  {
    question: 'Is QuantX a traditional investment fund?',
    answer:
      'No. QuantX is not a traditional investment fund or conventional trading platform. It is a technology platform designed to support digital asset portfolio management.'
  },
  {
    question: 'How does QuantX manage risk?',
    answer:
      'QuantX uses rules-based risk controls, portfolio constraints, diversification principles, and continuous monitoring of relevant market and portfolio indicators. These tools are designed to help manage risk, but they cannot eliminate the possibility of investment losses.'
  },
  {
    question: 'Does QuantX guarantee returns?',
    answer:
      'No. QuantX does not guarantee investment returns. Digital assets can be highly volatile, and you may lose some or all of your investment.'
  },
  {
    question: 'How does QuantX use AI?',
    answer:
      'QuantX uses artificial intelligence and machine learning to support market analysis, portfolio management, risk monitoring, and investment decision processes. AI is used as part of a broader technology and investment framework that includes predefined rules, risk controls, and human oversight.'
  },
  {
    question: 'Who can use QuantX?',
    answer:
      'QuantX is designed to serve individual investors, financial advisors, investment professionals, and institutional investors. Access to specific products and services depends on eligibility, jurisdiction, regulatory requirements, and availability.'
  },
  {
    question: 'What types of digital assets does QuantX support?',
    answer:
      'The availability of digital assets and investment strategies depends on the products and services offered in each jurisdiction. Please contact QuantX or refer to the relevant product documentation for current availability.'
  },
  {
    question: 'Is QuantX regulated?',
    answer:
      'QuantX operates under Swiss law. Licensing and regulatory requirements vary depending on the services provided and the jurisdiction in which users are located. Please refer to our Regulatory Status page for current information.'
  },
  {
    question: 'Are digital assets safe?',
    answer:
      'Digital assets involve significant risks, including market volatility, liquidity risk, technology risk, regulatory risk, and the potential loss of capital. QuantX provides technology and risk management tools designed to help users manage digital asset portfolios, but no platform can eliminate investment risk.'
  },
  {
    question: 'How does QuantX protect my information?',
    answer:
      'QuantX is designed with security and operational resilience in mind. Our approach includes secure infrastructure, controlled access, multi-factor authentication, secure key management, monitoring, and audit trails.'
  },
  {
    question: 'Can I withdraw my investments at any time?',
    answer:
      'Withdrawal availability and terms depend on the specific product, custody arrangements, and applicable regulatory requirements. Please refer to the relevant product terms or contact our support team for more information.'
  },
  {
    question: 'Where is QuantX available?',
    answer:
      'QuantX services and products are available only in jurisdictions where they can be legally offered. Availability, eligibility, and regulatory permissions vary by jurisdiction.'
  }
];

function FAQPage() {
  return (
    <div className="bg-app-bg font-sans text-white antialiased">
      <PageHero eyebrow="Support" heading="Frequently Asked Questions" />
      <section className="bg-white/[0.03] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </section>
    </div>
  );
}

export default FAQPage;
