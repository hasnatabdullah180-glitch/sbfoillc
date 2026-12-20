export default function FeatureCard({ icon: Icon, title, children }) {
  return (
    <div className="card">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-royal/10 text-royal">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">{children}</p>
    </div>
  );
}
