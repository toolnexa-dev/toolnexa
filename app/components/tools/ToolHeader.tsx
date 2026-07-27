interface ToolHeaderProps {
  title: string;
  description: string;
}

export default function ToolHeader({
  title,
  description,
}: ToolHeaderProps) {
  return (
    <div className="mb-10 text-center">

      <div className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-400">
        ⚡ Free Online Tool
      </div>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
        {title}
      </h1>

      <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-400">
        {description}
      </p>

      <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-cyan-500" />

    </div>
  );
}