export default function Select({ label, value, options, onChange, disabled }) {
  return (
    <label>{label}{' '}
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  );
}
