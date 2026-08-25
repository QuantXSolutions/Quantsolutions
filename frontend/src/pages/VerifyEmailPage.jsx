import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { resendOtpRequest } from '../api/authApi.js';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import Alert from '../components/common/Alert.jsx';

const RESEND_COOLDOWN = 60;

function VerifyEmailPage() {
  const { verifyEmail } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [serverError, setServerError] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');
    if (!email || code.length !== 6) {
      setServerError('Enter your email and the 6-digit code sent to it.');
      return;
    }

    setLoading(true);
    try {
      await verifyEmail(email, code);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setServerError(error.response?.data?.message || 'Unable to verify that code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email || cooldown > 0) return;
    setResending(true);
    setServerError('');
    setInfo('');
    try {
      await resendOtpRequest({ email });
      setInfo('A new code has been sent, if that email needs verification.');
      setCooldown(RESEND_COOLDOWN);
    } catch (error) {
      setServerError(error.response?.data?.message || 'Unable to resend a code right now.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-app-bg px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-app-surface p-8">
        <h1 className="text-2xl font-medium text-white">Verify your email</h1>
        <p className="mt-2 text-sm text-white/60">
          We sent a 6-digit code to your email. Enter it below to finish setting up your account.
        </p>

        {serverError && (
          <div className="mt-5">
            <Alert variant="error" onClose={() => setServerError('')}>
              {serverError}
            </Alert>
          </div>
        )}
        {info && (
          <div className="mt-5">
            <Alert variant="success" onClose={() => setInfo('')}>
              {info}
            </Alert>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
          <Input
            label="Verification code"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="123456"
            inputMode="numeric"
            maxLength={6}
            required
          />
          <Button type="submit" fullWidth loading={loading}>
            Verify Email
          </Button>
        </form>

        <button
          type="button"
          onClick={handleResend}
          disabled={resending || cooldown > 0}
          className="mt-4 w-full text-center text-sm font-medium text-brand-yellow hover:underline disabled:opacity-40"
        >
          {cooldown > 0 ? `Resend code in ${cooldown}s` : resending ? 'Sending...' : 'Resend code'}
        </button>

        <p className="mt-6 text-center text-sm text-white/40">
          Already verified?{' '}
          <Link to="/login" className="font-medium text-white hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default VerifyEmailPage;
