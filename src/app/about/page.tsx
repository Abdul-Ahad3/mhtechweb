import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHead";
import { COMPANY_CONTACT, COMPANY_FOUNDERS } from "@/lib/company";
import Tag from "@/components/ui/Tag";
import { SERVICES } from "@/lib/services";
import ReviewsSection from "@/components/about/Reviews";

export const metadata: Metadata = {
  title: "About",
  description:
    "MHTechFusion is a technology company working across hardware, embedded software, industrial automation, cloud, and AI.",
};

export default function AboutPage() {
  const { email, phone, addressDe, addressPk, linkedin } = COMPANY_CONTACT;
  const { names, roles, photos, expertise } = COMPANY_FOUNDERS;

  return (
    <>
      <section className="section-y border-b bg-hero">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="About"
            title="About MHTechFusion."
            description=""
          />
          <p className="mt-5 max-w-4xl text-lg text-muted whitespace-pre-line">
            MHTechFusion is a Germany-based, husband-and-wife-led <b>IoT, AI, and embedded systems startup</b> specializing in end-to-end product development, from initial concept and R&D to prototyping, testing, and production-ready solutions.
            <br />
            <br />
            Our expertise spans <b>biomedical wearables, automotive electronics, embedded firmware, custom PCB and high-speed circuit design,</b> 
            <b>Edge AI, AI/ML, LLMs, RAG-based intelligent systems, industrial automation, robotics, and wireless communication technologies.</b>
            <br />
            We deliver complete <b> IoT hardware and software solutions</b> , integrating electronics, firmware, cloud platforms, 
            mobile applications, and AI-powered intelligence. With a multidisciplinary engineering team and dedicated prototyping facilities, 
            we transform complex R&D challenges and innovative ideas into reliable, scalable, and market-ready products.
          </p>
        </Container>
      </section>

      <section id="what-we-do" className="section-y">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Eight areas of expertise."
            description="From the electronics inside a device to the software people use, here is where we work."
          />

          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {SERVICES.map(({ id, title, short }) => (
              <li key={id} className="border-t pt-5">
                <h3 className="text-lg">
                  <Link
                    href={`/services#${id}`}
                    className="hover:text-steel-dark"
                  >
                    {title}
                  </Link>
                </h3>
                <p className="mt-2 text-muted">{short}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href="/services" variant="secondary">
              Explore Our Services
            </Button>
            <Button href="/projects" variant="text">
              View our projects <span aria-hidden="true">→</span>
            </Button>
          </div>
        </Container>
      </section>

      <section id="identity" className="section-y border-y bg-hero">
        <Container>
          <SectionHeading align="center" title="Meet the Founders" />

          <ul className="mx-auto mt-16 grid max-w-4xl gap-16 sm:grid-cols-2">
            {names.map((name, index) => {
              const role = roles[index];
              const photo = photos.light[index];
              const darkPhoto = photos.dark[index];
              const personExpertise = expertise[index];
              const alt = `${name}, ${role.toLowerCase()}`;
              return (
                <li
                  key={name}
                  className="flex flex-col items-center text-center"
                >
                  <Image
                    src={photo}
                    alt={alt}
                    width={1600}
                    height={1600}
                    sizes="(min-width: 640px) 224px, 192px"
                    className="h-auto w-48 transition-[transform,filter] duration-300 ease-out hover:-translate-y-2 hover:[filter:drop-shadow(0_0_26px_rgba(110,175,240,0.95))_drop-shadow(0_28px_54px_rgba(75,126,175,0.75))] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-56 dark:hidden"
                  />
                  <Image
                    src={darkPhoto}
                    alt={alt}
                    width={1600}
                    height={1600}
                    sizes="(min-width: 640px) 224px, 192px"
                    className="hidden h-auto w-48 transition-[transform,filter] duration-300 ease-out hover:-translate-y-2 hover:[filter:drop-shadow(0_0_30px_rgba(150,205,255,0.95))_drop-shadow(0_28px_60px_rgba(134,180,224,0.7))] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-56 dark:block"
                  />

                  <p className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-steel-dark">
                    {role}
                  </p>
                  <h3 className="mt-2 text-4xl">{name}</h3>
                  <ul className="mt-4 flex flex-wrap justify-center gap-2">
                    {personExpertise.map((item) => (
                      <li key={item}>
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Container>  
      </section>

      <ReviewsSection />

      <section id="contact-details" className="section-y">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="Get in touch."
            description="Tell us about your product idea, requirements, or technical challenge."
          />

          <dl className="mt-10 grid max-w-6xl gap-8 sm:grid-cols-4">
            <div className="border-t pt-5">
              <dt className="text-sm font-medium text-muted">Email</dt>
              <dd className="mt-2 text-lg font-medium">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-11 items-center break-all hover:text-steel-dark"
                >
                  {email}
                </a>
              </dd>
            </div>
            <div className="border-t pt-5">
              <dt className="text-sm font-medium text-muted">Phone</dt>
              <dd className="mt-2 text-lg font-medium">
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex min-h-11 items-center hover:text-steel-dark"
                >
                  {phone}
                </a>
              </dd>
            </div>
            <div className="border-t pt-5 sm:col-span-2">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-muted">Address (Germany)</dt>
                  <dd className="mt-2 text-lg font-medium">
                    <a
                      href={`mailto:${addressDe}`}
                      className="block min-h-11 break-words hover:text-steel-dark"
                    >
                      {addressDe}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-muted">Address (Pakistan)</dt>
                  <dd className="mt-2 text-lg font-medium">
                    <a
                      href={`mailto:${addressPk}`}
                      className="block min-h-11 break-words hover:text-steel-dark"
                    >
                      {addressPk}
                    </a>
                  </dd>
                </div>
              </div>
            </div>
            <div className="border-t pt-5">
              <dt className="text-sm font-medium text-muted">LinkedIn</dt>
              <dd className="mt-2 text-lg font-medium">
                <a
                  href={`${linkedin}`} target="_blank"
                  className="mt-4 inline-flex items-center gap-2 font-medium hover:text-steel-dark"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn | MHTechFusion
                </a>
              </dd>
            </div>
          </dl>

          <Button href="/contact" className="mt-10">
            Contact Us
          </Button>
        </Container>
      </section>
    </>
  );
}