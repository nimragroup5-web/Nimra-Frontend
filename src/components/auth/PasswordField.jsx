import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import FormField from './FormField.jsx';

export default function PasswordField({ value, onChange, error }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <FormField id="password" label="Password" icon={LockKeyhole} error={error}>
      <input
        id="password"
        name="password"
        type={isVisible ? 'text' : 'password'}
        autoComplete="current-password"
        placeholder="Enter your password"
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'password-error' : undefined}
        required
      />
      <button
        className="visibility-toggle"
        type="button"
        onClick={() => setIsVisible((visible) => !visible)}
        aria-label={isVisible ? 'Hide password' : 'Show password'}
      >
        {isVisible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </FormField>
  );
}
