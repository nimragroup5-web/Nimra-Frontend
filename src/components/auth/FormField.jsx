export default function FormField({
  id,
  label,
  icon: Icon,
  error,
  children,
}) {
  return (
    <div className="form-field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className={`input-wrap${error ? ' input-wrap-error' : ''}`}>
        {Icon && <Icon className="input-icon" size={17} aria-hidden="true" />}
        {children}
      </div>
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
