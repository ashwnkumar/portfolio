import SectionHeader from "../section-header";
import WorkCard from "../work-card";

const work = [
  {
    id: "dreams",
    company: "Dreams International",
    role: "ReactJS Intern",
    start: "Nov 2024",
    end: "May 2025",
  },
  {
    id: "ndss",
    company: "NDSofttech Solutions",
    role: "SDE Trainee",
    start: "June 2025",
    end: "Dec 2025",
  },
  {
    id: "neural",
    company: "Neural Arc Inc",
    role: "Fullstack AI Developer",
    start: "Jan 2026",
    end: "Oct 2026",
  },
];

function Work() {
  return (
    <div className="w-full flex flex-col items-start justify-center px-2">
      <SectionHeader title="Work" />
      <div className="flex flex-col items-center justify-center gap-2 w-full py-4">
        {work.toReversed().map((w, i) => (
          <WorkCard
            key={i}
            id={w.id}
            company={w.company}
            role={w.role}
            start={w.start}
            end={w.end}
          />
        ))}
      </div>
    </div>
  );
}

export default Work;
