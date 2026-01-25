import { Icon } from "@iconify-icon/react";
import { JobCard } from "../components/job-card";

export function Experience() {
  const jobs = [
    {
      title: "Full Stack Developer & Help Desk IT",
      company: "Fatturar",
      startDate: "Jun 2025",
      endDate: "Present",
      description: "Work in progress",
    },
    {
      title: "Planning, Legislation and Risk Management Assistant",
      company: "Brazilian Army Payment Center",
      startDate: "Feb 2018",
      endDate: "Feb 2025",
      description: "Work in progress",
    },
  ];

  return (
    <section className="animate-fade-in delay-100 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Icon
          icon="solar:suitcase-bold"
          width="18"
          stroke-width="1.5"
          className="text-zinc-700 dark:text-zinc-400"
        />
        <h2 className="text-sm font-medium text-zinc-950 dark:text-zinc-100 uppercase tracking-widest">
          Experience
        </h2>
      </div>

      <div className="space-y-8 relative border-l border-zinc-200 dark:border-zinc-900 ml-2 pl-6">
        {jobs.map((job) => (
          <JobCard
            key={job.title}
            title={job.title}
            company={job.company}
            startDate={job.startDate}
            endDate={job.endDate}
            description={job.description}
          />
        ))}
      </div>
    </section>
  );
}
