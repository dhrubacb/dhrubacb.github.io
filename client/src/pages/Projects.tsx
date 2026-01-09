import Layout from "@/components/Layout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Convay",
      role: "Full-stack Developer",
      period: "Aug 2020 - Apr 2022",
      description: "Spearheaded the greenfield development of the Convay video platform (UserSettings Layer), implementing scheduling and gatekeeping for customer access and enabling 5000+ participants in a single meeting.",
      tech: ["Video Streaming", "Scheduling", "High Concurrency"],
      image: "/images/project-placeholder.jpg"
    },
    {
      title: "Ja-Ja TV",
      role: "Backend Developer",
      period: "Oct 2018 - Nov 2019",
      description: "Served as a key backend member developing a tourism app offering travel guides, video content, and booking services, successfully scaling services to handle traffic targeting the Japan Olympic 2020 event.",
      tech: ["Tourism Tech", "Video Content", "Booking System"],
      image: "/images/project-placeholder.jpg"
    },
    {
      title: "CIMB Personal Loan",
      role: "Senior Software Engineer",
      period: "Mar 2025 - Present",
      description: "Delivered end-to-end features for CIMB Bank. Improved landing page performance by 88%+ and resolved critical concurrency failures ensuring ACID properties.",
      tech: ["Fintech", "Banking", "Performance Optimization"],
      image: "/images/project-placeholder.jpg"
    },
    {
      title: "Flight Booking System",
      role: "Team Lead",
      period: "Jun 2020 - Feb 2023",
      description: "Led backend development for US Bangla Airlines’ Flight Reservation System. Designed gRPC-based event-driven architecture reducing latency by 20%.",
      tech: ["Aviation", "gRPC", "Event-Driven"],
      image: "/images/project-placeholder.jpg"
    }
  ];

  return (
    <Layout>
      <section className="py-24 bg-background">
        <div className="container">
          <div className="flex items-end justify-between mb-16 border-b pb-4">
            <h1 className="text-5xl font-bold tracking-tighter">Key Projects</h1>
            <span className="text-muted-foreground font-mono hidden md:inline-block">03 / WORK</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group rounded-none border-2 shadow-none hover:border-primary transition-all duration-300 overflow-hidden flex flex-col h-full">
                <div className="relative h-64 overflow-hidden bg-muted">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                  />
                </div>
                
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl font-bold mb-1">{project.title}</CardTitle>
                      <p className="text-sm text-primary font-medium uppercase tracking-wide">{project.role}</p>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground border px-2 py-1">{project.period}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardContent>
                
                <CardFooter className="pt-0 flex flex-col items-start gap-4">
                  <div className="flex flex-wrap gap-2 w-full border-t pt-4">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="outline" className="rounded-none font-normal text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
