import { Icon } from "@iconify-icon/react";
import { JobCard } from "../components/job-card";
import { experiences } from "../data/experiense";

export function Experience() {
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
          Experiência
        </h2>
      </div>

      <div className="space-y-8 relative border-l border-zinc-200 dark:border-zinc-900 ml-2 pl-6">
        {experiences.map((experience) => (
          <JobCard
            key={experience.title}
            title={experience.title}
            company={experience.company}
            startDate={experience.startDate}
            endDate={experience.endDate}
            description={experience.description}
          />
        ))}
      </div>
    </section>
  );
}
