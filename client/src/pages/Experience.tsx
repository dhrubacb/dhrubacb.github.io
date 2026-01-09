import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Experience() {
  const experiences = [
    {
      company: "DXC Luxoft",
      role: "Senior Software Engineer",
      period: "Mar 2025 – Present",
      location: "Kuala Lumpur, Malaysia",
      project: "CIMB Personal Loan (P-Loan)",
      client: "CIMB Bank Berhad",
      description: [
        "Delivered end-to-end features as a full-stack engineer, contributing to both backend (Spring Boot 3.5.x) and frontend (Angular 19) development within an 11-member cross-functional Agile team.",
        "Improved landing page performance by 88%+ (10s → 1.2s) and reduced ISC overhead by integrating Caffeine read-through cache.",
        "Resolved critical concurrency failures ensuring ACID properties by implementing distributed transactions (e.g., Two-Phase Commit) and strict isolation levels.",
        "Strengthened system reliability and compliance through rigorous code reviews and maintained 99%+ test coverage across all backend services."
      ],
      tech: ["Java", "Spring Boot", "Angular", "Distributed Transactions"]
    },
    {
      company: "JMA Global",
      role: "Software Engineer",
      period: "Mar 2023 – Feb 2025",
      location: "Kuala Lumpur, Malaysia",
      project: "InApp Notification & InBranch Sales",
      client: "Hong Leong Bank",
      description: [
        "Engineered and maintained a highly scalable notification service powered by Quarkus and Apache Kafka, ensuring reactive, low-latency delivery of high-volume messages across core banking workflows.",
        "Improved data efficiency by implementing JMS MQ for secure audit data migration, resulting in a 30-40% reduction in redundant writes.",
        "Served as the designated Subject Matter Expert (SME) for management, successfully delivering and maintenance of multiple side projects."
      ],
      tech: ["Quarkus", "Apache Kafka", "JMS MQ", "Microservices"]
    },
    {
      company: "TechnoNext Ltd",
      role: "Senior Software Engineer",
      period: "Jun 2020 – Feb 2023",
      location: "Dhaka, Bangladesh",
      project: "Flight Booking System(B2C) & Airline Resource Management",
      description: [
        "Led a backend development team of 5 engineers responsible for the US Bangla Airlines’ Flight Reservation System (Sales Module), driving feature delivery and technical mentorship.",
        "Designed and implemented a gRPC-based event-driven architecture, which successfully reduced inter-service communication latency by 20%."
      ],
      tech: ["gRPC", "Event-Driven Architecture", "Team Leadership"]
    },
    {
      company: "BJIT Ltd",
      role: "Software Engineer",
      period: "Jan 2018 – May 2020",
      location: "Dhaka, Bangladesh",
      project: "Ja-Ja TV, HuisTenBosch",
      description: [
        "Designed, developed, and scaled high-throughput APIs, enabling reliable operation for 2 million DAU.",
        "Elevated developer efficiency by designing and deploying reusable AWS abstraction libraries for DynamoDB and CloudSearch, estimated to have reduced development effort by 30% across multiple feature teams.",
        "Contributed to the development of a recommendation engine (Scala/Spark) that improved content personalization and relevance-based suggestion."
      ],
      tech: ["AWS", "DynamoDB", "Scala", "Spark", "High-Throughput APIs"]
    }
  ];

  return (
    <Layout>
      <section className="py-24 bg-background">
        <div className="container">
          <div className="flex items-end justify-between mb-16 border-b pb-4">
            <h1 className="text-5xl font-bold tracking-tighter">Experience</h1>
            <span className="text-muted-foreground font-mono hidden md:inline-block">02 / CAREER</span>
          </div>

          <div className="relative border-l-2 border-muted ml-4 md:ml-8 space-y-16">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-8 md:pl-16">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-4 border-primary" />
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4 space-y-2">
                    <h2 className="text-2xl font-bold">{exp.company}</h2>
                    <div className="text-primary font-medium tracking-wide uppercase text-sm">{exp.role}</div>
                    <div className="text-muted-foreground font-mono text-sm">{exp.period}</div>
                    <div className="text-muted-foreground text-sm">{exp.location}</div>
                    {exp.client && (
                      <div className="mt-2 inline-block bg-muted px-2 py-1 text-xs font-medium">
                        Client: {exp.client}
                      </div>
                    )}
                  </div>
                  
                  <div className="lg:col-span-8 space-y-6">
                    <div className="prose prose-neutral max-w-none">
                      <p className="font-medium text-lg mb-4">{exp.project}</p>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        {exp.description.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 pt-4">
                      {exp.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className="rounded-none px-3 py-1 font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
