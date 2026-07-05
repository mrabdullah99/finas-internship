// Sections.jsx
// Contains: Consult Best Doctors | Search by Condition

const SPECIALTIES = [
  { label: "Dermatologist", emoji: "🖐️" },
  { label: "Gynecologist", emoji: "🤰" },
  { label: "Urologist", emoji: "🫀" },
  { label: "Gastroenterologist", emoji: "🫃" },
  { label: "Dentist", emoji: "🦷" },
  { label: "Obesity Specialist", emoji: "⚖️" },
  { label: "ENT Specialist", emoji: "👂" },
  { label: "Orthopedic Surgeon", emoji: "🦴" },
  { label: "Sexologist", emoji: "🧬" },
  { label: "Neurologist", emoji: "🧠" },
  { label: "Child Specialist", emoji: "👶" },
  { label: "Pulmonologist", emoji: "🩺" },
  { label: "Eye Specialist", emoji: "👓" },
  { label: "General Physician", emoji: "💊" },
];

const CONDITIONS = [
  { label: "Fever", emoji: "🤒" },
  { label: "Heart Attack", emoji: "❤️" },
  { label: "Pregnancy", emoji: "🤰" },
  { label: "High Blood Pressure", emoji: "🩸" },
  { label: "Piles", emoji: "🩹" },
  { label: "Diarrhea", emoji: "🤢" },
  { label: "Acne", emoji: "😣" },
];

function SectionHeader({ title }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      <a href="#" className="text-sm font-semibold underline text-[#1a237e]">
        View All
      </a>
    </div>
  );
}

function RoundButton({ emoji, label, bgColor }) {
  return (
    <button className="flex flex-col items-center gap-3 group">
      <div
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-3xl sm:text-4xl group-hover:scale-105 transition-transform"
        style={{ background: bgColor }}
      >
        {emoji}
      </div>
      <span className="text-xs text-gray-600 text-center leading-snug">
        {label}
      </span>
    </button>
  );
}

export default function Sections() {
  return (
    <div className="bg-white max-w-5xl mx-auto">
      {/* Consult Best Doctors Online */}
      <div className="px-4 sm:px-8 py-8">
        <SectionHeader title="Consult best doctors online" />
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-y-8 gap-x-2">
          {SPECIALTIES.map((s) => (
            <RoundButton
              key={s.label}
              emoji={s.emoji}
              label={s.label}
              bgColor="#dfe8f5"
            />
          ))}
        </div>
      </div>

      <hr className="border-gray-100 mx-4 sm:mx-8" />

      {/* Search Doctor by Condition */}
      <div className="px-4 sm:px-8 py-8">
        <SectionHeader title="Search doctor by condition" />
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-y-8 gap-x-2">
          {CONDITIONS.map((c) => (
            <RoundButton
              key={c.label}
              emoji={c.emoji}
              label={c.label}
              bgColor="#f0f0f0"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
