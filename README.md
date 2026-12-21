# ResumeCraft — Smart Resume Builder

A responsive, client-side resume builder tailored for Indian ATS-friendly resumes on A4 (`210 × 297 mm`), featuring live click-to-edit preview, automatic browser saving, undo/redo history, light/dark/system themes, and clickable PDF/HTML export.

## Key Features

- **Indian Classic ATS (A4) Layout**: Clean single-column black-and-white A4 format with CGPA/percentage formatting and selectable text density (`Compact`, `Standard`, `Spacious`).
- **Real-Time Live Preview & Inline Editing**: Edit core fields directly on the A4 preview sheet or through structured sidebar form sections, with zoom (`Fit`, `+`, `-`) and live word/page counts.
- **8 Structured Resume Sections**:
  - Personal Details
  - Social & Links (LinkedIn, GitHub, custom profile URLs)
  - Professional Summary
  - Work Experience (with current-role toggle and multi-bullet achievements)
  - Education (CGPA / percentage support)
  - Projects (tech stack, links, and highlights)
  - Skills & Languages (technical skills, core competencies, proficiency levels)
  - Certifications (issuer, credential ID, verification URL)
- **Automatic Saving**: Debounced `localStorage` persistence with live save-status feedback (`Saved`, `Saving...`, `Unsaved changes`, `Save error`) and schema migration/normalization.
- **Undo / Redo History**: Keyboard shortcuts (`Ctrl/Cmd + Z` to undo, `Ctrl/Cmd + Y` or `Ctrl/Cmd + Shift + Z` to redo) and toolbar controls with typing-burst coalescing.
- **Light / Dark / System Theme**: Instant theme switching across the workspace UI while keeping the A4 resume sheet consistently styled on white paper.
- **Vector PDF & Standalone HTML Export**:
  - **PDF (`jsPDF`)**: Generates crisp A4 PDFs with clickable hyperlink annotations for email (`mailto:`), website, LinkedIn, GitHub, project links, and certification verification URLs.
  - **HTML**: Exports a self-contained, print-ready HTML file.
- **Sample Data & Safe Reset**: One-click Indian sample resume loader and confirmation-protected reset (reversible via Undo).

## Tech Stack

- **Framework**: React 19 + JavaScript (JSX)
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: `lucide-react`
- **PDF Generation**: `jspdf`

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation & Local Development

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port `3000` |
| `npm run build` | Create a production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run syntax and JS/JSX checks (`tsc --noEmit`) |
| `npm run clean` | Remove build artifacts |

### Running Unit Tests

```bash
node --test src/utils/storage.test.js src/utils/history.test.js src/components/ResumePDF.test.js
```

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── ConfirmDialog.jsx
    │   ├── ExportButtons.jsx
    │   ├── FormSection.jsx
    │   ├── Header.jsx
    │   ├── InlineEditText.jsx
    │   ├── InputField.jsx
    │   ├── Preview.jsx
    │   ├── PreviewPanel.jsx
    │   ├── ResumePDF.js
    │   ├── ResumePDF.test.js
    │   ├── SettingsModal.jsx
    │   ├── Sidebar.jsx
    │   ├── exportHTML.js
    │   ├── sections/
    │   │   ├── CertificationsSection.jsx
    │   │   ├── EducationSection.jsx
    │   │   ├── ExperienceSection.jsx
    │   │   ├── PersonalSection.jsx
    │   │   ├── ProjectsSection.jsx
    │   │   ├── SkillsSection.jsx
    │   │   ├── SocialSection.jsx
    │   │   └── SummarySection.jsx
    │   └── templates/
    │       └── ClassicATSTemplate.jsx
    ├── data/
    │   └── sampleData.js
    ├── hooks/
    │   ├── useAutosave.js
    │   ├── useResumeHistory.js
    │   └── useTheme.js
    └── utils/
        ├── history.js
        ├── history.test.js
        ├── storage.js
        ├── storage.test.js
        └── url.js
```
