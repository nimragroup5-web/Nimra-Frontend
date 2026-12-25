import { Mail } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import { signInSchema } from '../../schemas/authSchemas.js';
import FormField from './FormField.jsx';
import PasswordField from './PasswordField.jsx';

const demoCredentials = {
  email: 'admin@plotline.in',
  password: 'admin123',
};

export default function SignInForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [values, setValues] = useState({ email: demoCredentials.email, password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setFormError('');
  }

  function autofillDemoCredentials() {
    setValues(demoCredentials);
    setErrors({});
    setFormError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    const validation = signInSchema.safeParse(values);
    if (!validation.success) {
      setErrors(validation.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await login(validation.data);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Unable to sign in. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="sign-in-form" onSubmit={handleSubmit} noValidate>
      <FormField
        id="email"
        label="Admin Email"
        icon={Mail}
        error={errors.email?.[0]}
      >
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="admin@plotline.in"
          value={values.email}
          onChange={updateField}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          required
        />
      </FormField>

      <PasswordField
        value={values.password}
        onChange={updateField}
        error={errors.password?.[0]}
      />

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <button className="sign-in-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in…' : 'Sign In'}
      </button>

      <div className="demo-credentials">
        <div className="demo-heading">
          <span>Demo admin credentials</span>
          <button type="button" onClick={autofillDemoCredentials}>
            Autofill
          </button>
        </div>
        <div className="demo-values">
          <span>Email: {demoCredentials.email}</span>
          <span>Password: {demoCredentials.password}</span>
        </div>
      </div>
    </form>
  );
}
