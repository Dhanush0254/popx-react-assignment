import './Input.css'

function Input({ label, type = 'text', placeholder, value, onChange, required = false, error = '' }) {
  return (
    <div className={`input-group ${error ? 'input-error' : ''}`}>
      <label>
        {label}
        {required && <span style={{ color: '#e74c3c', marginLeft: 2 }}>*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {error && <span className="error-msg">{error}</span>}
    </div>
  )
}

export default Input
