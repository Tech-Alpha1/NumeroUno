export default function SectionHeader({ label, title, titleAccent, subtitle, center = false }) {
  return (
    <div className={`mb-16 ${center ? "text-center" : ""} max-w-4xl ${center ? "mx-auto" : ""}`}>
      {label && (
        <div className={`inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] font-bold text-blue mb-6 ${center ? "justify-center" : ""}`}>
          <span className="w-8 h-px bg-blue/40" />
          <span className="opacity-80">{label}</span>
        </div>
      )}
      <h2 className="text-[clamp(32px,5vw,56px)] leading-[1.05] font-extrabold mb-6 tracking-tight text-white">
        {title}{" "}
        {titleAccent && (
          <span className="text-blue relative inline-block">
            {titleAccent}
            <span className="absolute -inset-x-2 inset-y-0 bg-blue/10 blur-xl -z-10 rounded-full opacity-50"></span>
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="text-lg text-white/50 leading-relaxed max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
