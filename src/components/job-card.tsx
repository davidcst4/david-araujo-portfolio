interface JobCardProps {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export function JobCard({
  title,
  company,
  startDate,
  endDate,
  description,
}: JobCardProps) {
  return (
    <div className="relative group">
      <div className="absolute -left-[30px] top-1.5 w-3 h-3 bg-zinc-100 dark:bg-zinc-950 border border-zinc-400 dark:border-zinc-700 rounded-full group-hover:border-zinc-500 dark:group-hover:border-zinc-500 transition-colors" />
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
        <h3 className="text-zinc-950 dark:text-zinc-100 font-medium tracking-tight">
          {title}
        </h3>
        <span className="text-xs text-zinc-600 dark:text-zinc-500">
          {startDate} - {endDate}
        </span>
      </div>
      <div className="text-sm text-zinc-700 dark:text-zinc-400 mb-2">
        {company}
      </div>
      <p>{description}</p>
    </div>
  );
}
