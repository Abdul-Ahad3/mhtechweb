export type Review = {
  id: string;
  reviewer: string;
  company: string;
  website?: string;
  logo: string;
  project?: string;
  text: string;
};

export const REVIEWS: Review[] = [
  {
    id: "versarys",
    reviewer: "Lukas Shwyter",
    company: "Versarys",
    website: "http://www.versarys.ch",
    logo: "/images/clients/versarys.png",
    text: "Sardar and the MHTechFusion team demonstrated exceptional professionalism and technical expertise throughout our product development project. Their commitment to quality, attention to detail, and reliable delivery made the collaboration a great experience. I highly recommend MHTechFusion to companies looking for a dependable product development partner.",
  },
  {
    id: "skillion-vision",
    reviewer: "Pete Cooper",
    company: "Skillion Vision",
    website: "http://www.skillionvision.com",
    logo: "/images/clients/skillion-vision.png",
    text: "Working with Sardar, Maham, and their team was an excellent experience. They demonstrated outstanding technical expertise in developing our custom ultrasonic gas leak detection system for aircraft applications. From hardware development and embedded firmware to complete system integration, the team maintained a high standard of engineering and professionalism throughout the project. Their dedication, technical capabilities, and attention to detail made them a reliable development partner. I highly recommend them for complex engineering and product development projects.",
  },
  {
    id: "serensync",
    reviewer: "Mohsen Mosayebi",
    company: "SerenSync",
    website: "http://www.serensync.com",
    logo: "/images/clients/serensync.png",
    text: "Collaborating with Sardar, Maham, and the MHTechFusion team on our wearable technology and audio stimulation system has been a highly positive experience. Their expertise in electronics design, embedded firmware, and hardware integration has been instrumental in bringing our product concept to life. The team demonstrated excellent problem-solving skills, clear communication, and a strong commitment to quality throughout the development process. We highly recommend MHTechFusion for innovative wearable and embedded technology development.",
  },
  {
    id: "welch-solutions",
    reviewer: "Thomas",
    company: "Welch Solutions",
    logo: "/images/clients/welch-solutions.png",
    project: "Mobile ANPR & Edge AI System",
    text: "Working with Sardar, Maham, and their engineering team on our Mobile ANPR and Edge AI system has been an excellent experience. Their expertise in computer vision, AI integration, and embedded hardware development was highly valuable throughout the project. The team demonstrated strong problem-solving abilities, maintained clear communication, and approached technical challenges with professionalism and dedication. I highly recommend MHTechFusion for advanced AI-powered embedded systems and intelligent automotive solutions.",
  },
  {
    id: "raion-robotics",
    reviewer: "Allen",
    company: "Raion Robotics",
    website: "http://www.raionrobotics.com/en",
    logo: "/images/clients/raion-robotics.png",
    text: "Collaborating with MHTechFusion on our custom SWD programmer development was a very positive experience. Sardar, Maham, and their team demonstrated strong expertise in embedded hardware, firmware development, and debugging interfaces. They understood our technical requirements, approached engineering challenges efficiently, and maintained excellent communication throughout the project. Their professionalism, technical knowledge, and commitment to quality made them a dependable engineering partner. I would gladly recommend their services for specialized embedded systems development.",
  },
];

export function getExcerpt(text: string, max = 170) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = cut.lastIndexOf(" ");
  const trimmed = cut.slice(0, end > 0 ? end : max).replace(/[\s,;:.\-–—]+$/, "");
  return `${trimmed}…`;
}