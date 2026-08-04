import { useState } from 'react';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import Alert from '../components/common/Alert.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import { isRequired, isValidEmail } from '../utils/validators.js';

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!isRequired(form.name)) newErrors.name = 'Name is required.';
    if (!isValidEmail(form.email)) newErrors.email = 'A valid email is required.';
    if (!isRequired(form.subject)) newErrors.subject = 'Subject is required.';
    if (!isRequired(form.message)) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-app-bg font-sans text-white antialiased">
      <PageHero eyebrow="Contact Us" heading="Speak with our team." />

      <section className="bg-white/[0.03] px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium text-white">Get in Touch</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/60">
              Fill out the form and a member of our team will respond within one business day.
            </p>

            <div className="mt-10 space-y-6 text-[14px] text-white/65">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold">
                  Office Address
                </p>
                <p className="mt-1.5">Strickstrasse 65</p>
                <p>8002 Zürich, Switzerland</p>
              </div>
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold">
                  Email
                </p>
                <p className="mt-1.5">support@quantsolutions.xyz</p>
              </div>
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold">
                  Phone
                </p>
                <p className="mt-1.5">+1 (508) 964-3322</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 p-6 sm:p-8">
            {submitted && (
              <div className="mb-5">
                <Alert variant="success" onClose={() => setSubmitted(false)}>
                  Your message has been submitted. Our team will be in touch shortly.
                </Alert>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                error={errors.name}
                required
              />
              <Input
                label="Email Address"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                error={errors.email}
                required
              />
              <Input
                label="Subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                error={errors.subject}
                required
              />
              <div>
                <label htmlFor="message" className="label-field">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your investment goals..."
                  className={`input-field resize-none ${errors.message ? 'border-red-500' : ''}`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>
              <Button type="submit" fullWidth>
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
