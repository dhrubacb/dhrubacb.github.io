import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Download, Terminal, Server, Database, Cloud } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-muted/10">
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Abstract Geometric Background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block border-l-4 border-primary pl-4">
              <h2 className="text-xl font-medium text-primary tracking-widest uppercase mb-2">
                Senior Software Engineer
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
                Building Resilient <br />
                <span className="text-muted-foreground">Distributed Systems</span>
              </h1>
            </div>
            
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              8+ years of experience engineering low-latency, high-scale platforms for banking and fintech. Specialized in Java, Spring Boot, and AWS.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/projects">
                <Button size="lg" className="rounded-none h-14 px-8 text-lg gap-2">
                  View Projects <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="/Dhruba-Chakraborty-Resume(2).pdf" download>
                <Button variant="outline" size="lg" className="rounded-none h-14 px-8 text-lg gap-2 border-2">
                  Download CV <Download className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>
          
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4"></div>
              <img 
                src="/images/profile.png" 
                alt="Dhruba Chakraborty" 
                className="relative w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 border-4 border-background"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Competencies Grid */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="flex items-end justify-between mb-16 border-b pb-4">
            <h2 className="text-4xl font-bold tracking-tighter">Core Competencies</h2>
            <span className="text-muted-foreground font-mono hidden md:inline-block">01 / EXPERTISE</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="rounded-none border-2 shadow-none hover:border-primary transition-colors group">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <Terminal className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Backend Engineering</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Java (21), Kotlin, TypeScript. Expert in Spring Boot, Quarkus, and RESTful APIs.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-none border-2 shadow-none hover:border-primary transition-colors group">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <Cloud className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Cloud & DevOps</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  AWS (Lambda, DynamoDB), Docker, Kubernetes. Building scalable infrastructure.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-none border-2 shadow-none hover:border-primary transition-colors group">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <Server className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Distributed Systems</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Microservices, Event-driven architecture (Kafka), Distributed Transactions.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-none border-2 shadow-none hover:border-primary transition-colors group">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Data & Performance</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  MySQL, PostgreSQL, Redis. Optimization, Caching, and Sharding strategies.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Stats */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-2">
              <div className="text-6xl font-bold tracking-tighter">88%</div>
              <div className="text-lg opacity-80 uppercase tracking-widest">Performance Boost</div>
              <p className="text-sm opacity-70 max-w-xs">Reduced API and page load times significantly for high-traffic platforms.</p>
            </div>
            <div className="space-y-2">
              <div className="text-6xl font-bold tracking-tighter">2M+</div>
              <div className="text-lg opacity-80 uppercase tracking-widest">Daily Active Users</div>
              <p className="text-sm opacity-70 max-w-xs">Scaled systems to handle massive concurrent user loads reliably.</p>
            </div>
            <div className="space-y-2">
              <div className="text-6xl font-bold tracking-tighter">8+</div>
              <div className="text-lg opacity-80 uppercase tracking-widest">Years Experience</div>
              <p className="text-sm opacity-70 max-w-xs">Deep expertise in regulated banking and large-scale consumer tech.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
