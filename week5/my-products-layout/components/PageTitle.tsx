type PageTitleProps = {
  title: string;
  subtitle: string;
};

export default function PageTitle({ title, subtitle }: PageTitleProps) {
  return (
    <div>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mb-6 text-slate-500">{subtitle}</p>
    </div>
  );
}