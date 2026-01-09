import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Linkedin, Github, Code } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      <section className="py-24 bg-background min-h-[80vh] flex flex-col justify-center">
        <div className="container">
          <div className="flex items-end justify-between mb-16 border-b pb-4">
            <h1 className="text-5xl font-bold tracking-tighter">Get in Touch</h1>
            <span className="text-muted-foreground font-mono hidden md:inline-block">04 / CONTACT</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <p className="text-2xl font-light leading-relaxed text-muted-foreground">
                I'm currently open to new opportunities in backend engineering and distributed systems architecture. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-6 pt-8">
                <a href="mailto:dhrubachakraborty1995@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 border-2 border-muted group-hover:border-primary flex items-center justify-center transition-colors">
                    <Mail className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground uppercase tracking-widest">Email</div>
                    <div className="text-lg font-medium">dhrubachakraborty1995@gmail.com</div>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 border-2 border-muted flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground uppercase tracking-widest">Location</div>
                    <div className="text-lg font-medium">Kuala Lumpur, Malaysia</div>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <a href="mailto:dhrubachakraborty1995@gmail.com">
                  <Button size="lg" className="rounded-none h-16 px-10 text-lg w-full md:w-auto">
                    Say Hello
                  </Button>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group">
                <Card className="h-full rounded-none border-2 shadow-none hover:border-primary transition-colors">
                  <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4 h-full">
                    <Linkedin className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                    <h3 className="font-bold text-xl">LinkedIn</h3>
                    <p className="text-sm text-muted-foreground">Professional Profile</p>
                  </CardContent>
                </Card>
              </a>

              <a href="https://github.com/dhrubacb" target="_blank" rel="noopener noreferrer" className="group">
                <Card className="h-full rounded-none border-2 shadow-none hover:border-primary transition-colors">
                  <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4 h-full">
                    <Github className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                    <h3 className="font-bold text-xl">GitHub</h3>
                    <p className="text-sm text-muted-foreground">Code Repositories</p>
                  </CardContent>
                </Card>
              </a>

              <a href="#" className="group sm:col-span-2">
                <Card className="h-full rounded-none border-2 shadow-none hover:border-primary transition-colors">
                  <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4 h-full">
                    <Code className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                    <h3 className="font-bold text-xl">LeetCode</h3>
                    <p className="text-sm text-muted-foreground">Problem Solving</p>
                  </CardContent>
                </Card>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
