import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHead";
import Tag from "@/components/ui/Tag";

type Project = {
  title: string;
  name: string;
  description: string;
  category: string;
};

const PROJECTS: Project[] = [
  {
    title: "Embedded Systems",
    name: "Aircraft Ultrasonic Gas Leak Detection",
    description:
      "A custom embedded detection system developed for aircraft applications, combining ultrasonic sensing, embedded firmware, and hardware integration to identify gas leaks.",
    category: "Embedded Systems",
  },
  {
    title: "Hardware Design Project",
    name: "Custom SWD Programmer Development",
    description:
      "Development of a custom Serial Wire Debug (SWD) programmer, involving electronics design and embedded hardware development for microcontroller programming and debugging.",
    category: "Hardware",
  },
  {
    title: "AI & Computer Vision Project",
    name: "Mobile ANPR & Edge AI System",
    description:
      "An edge-AI vehicle recognition system using camera-based number plate recognition and NVIDIA Jetson processing, complemented by a mobile application for monitoring, alerts, and detection history.",
    category: "AI & Computer Vision",
  },
  {
    title: "Software Project",
    name: "ARIS TalkAI",
    description:
      "A mobile application designed for real-time speech recognition and translation, with conversational communication features and offline translation support.",
    category: "Software",
  },
];

export default function SelectedWork() {
  return (
    <section id="work" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Selected Work"
          title="Engineering projects delivered for clients."
          description="A selection of projects across hardware, firmware, AI, and software."
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map(({ title, name, description, category }) => (
            <li
              key={title}
              className="flex flex-col rounded-lg border bg-white p-8 transition-colors hover:border-steel"
            >
              <Tag className="self-start">{category}</Tag>
              <h3 className="mt-6">{title}</h3>
              <p className="mt-3 font-semibold text-navy">{name}</p>
              <p className="mt-2 text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}