/** Einheitlicher Rahmen für Inhaltsseiten (Formulare, Rechtliches, Bestätigungen) */
export default function PageShell({
  title,
  intro,
  width = "max-w-3xl",
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  width?: string;
  children: React.ReactNode;
}) {
  return (
    <main className={`mx-auto ${width} px-4 py-10`}>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      {intro && <div className="mt-3 text-lg opacity-80">{intro}</div>}
      <div className="mt-8">{children}</div>
    </main>
  );
}
