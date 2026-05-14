interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="text-sm text-slate-500">
        Updated {new Date().toLocaleDateString()}
      </div>
    </header>
  );
}
