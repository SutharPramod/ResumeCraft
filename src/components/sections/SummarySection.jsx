import { InputField } from '../InputField.jsx';

export function SummarySection({ value, onChange }) {
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-2">
      <InputField
        label="Career Summary"
        value={value}
        onChange={onChange}
        multiline
        rows={4}
        placeholder="Highlight your years of experience, core specialization, and a measurable career achievement..."
        hint={`Aim for 40–70 words for optimal readability. Current: ${words} words.`}
      />
    </div>
  );
}
