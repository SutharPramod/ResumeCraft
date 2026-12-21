import { InputField } from '../InputField.jsx';

export function PersonalSection({ data, onChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <InputField
        label="Full Name"
        value={data.fullName}
        onChange={(v) => onChange('fullName', v)}
        placeholder="e.g. Elena Vance"
      />
      <InputField
        label="Job Title / Target Role"
        value={data.jobTitle}
        onChange={(v) => onChange('jobTitle', v)}
        placeholder="e.g. Senior Full-Stack Engineer"
      />
      <InputField
        label="Email Address"
        type="email"
        value={data.email}
        onChange={(v) => onChange('email', v)}
        placeholder="elena@example.com"
      />
      <InputField
        label="Phone Number"
        type="tel"
        value={data.phone}
        onChange={(v) => onChange('phone', v)}
        placeholder="+1 (415) 555-0142"
      />
      <InputField
        label="Location"
        value={data.location}
        onChange={(v) => onChange('location', v)}
        placeholder="San Francisco, CA"
      />
      <InputField
        label="Portfolio / Website"
        type="url"
        value={data.website}
        onChange={(v) => onChange('website', v)}
        placeholder="https://elenavance.dev"
      />
    </div>
  );
}
