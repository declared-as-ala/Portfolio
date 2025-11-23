"use client"

import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// NOTE: Please update the Company/University names and descriptions with details from your CV.
const experience = [
    {
        type: "work",
        title: "Full Stack Developer",
        company: "Iberis",
        location: "Sousse, Tunisia",
        period: "06/2024 – Present",
        description: "Built a dynamic React interface for exam upload/review. Built NestJS APIs, Firestore & Cloud Storage. Integrated AI for automated exam correction. Hosted AI on Google Cloud Platform (GCP).",
        skills: ["React", "NestJS", "GCP", "AI Integration"]
    },
    {
        type: "work",
        title: "Full Stack Developer",
        company: "Wamia",
        location: "Sousse, Tunisia",
        period: "06/2023 – 06/2024",
        description: "Redesigned marketplace with Next.js + Node.js + MySQL. Improved performance by 40%. Built REST & GraphQL APIs. Developed mobile app using Expo.",
        skills: ["Next.js", "Node.js", "MySQL", "Expo", "GraphQL"]
    },
    {
        type: "work",
        title: "Full Stack Developer",
        company: "Solyntek | Canada",
        location: "Remote",
        period: "08/2022 – 05/2023",
        description: "AI-powered workplace safety system. Integrated ML models for real-time hazard detection. Optimized SQL + Redis caching. Built FastAPI + React monitoring system. Developed mobile health app with AI + IoT.",
        skills: ["AI/ML", "FastAPI", "React", "Redis", "IoT"]
    },
    {
        type: "education",
        title: "Master’s in Data Science",
        company: "University",
        location: "Tunisia",
        period: "2022 – 2024",
        description: "Specialized in advanced data analytics, machine learning, and big data technologies.",
        skills: ["Data Science", "Machine Learning"]
    },
    {
        type: "education",
        title: "Bachelor in Software Engineering",
        company: "University",
        location: "Tunisia",
        period: "2019 – 2022",
        description: "Comprehensive study of software development lifecycles, algorithms, and system architecture.",
        skills: ["Software Engineering", "Algorithms"]
    },
    {
        type: "education",
        title: "Baccalaureate in Experimental Sciences",
        company: "High School",
        location: "Tunisia",
        period: "2015 – 2019",
        description: "Focus on scientific methods, mathematics, and experimental sciences.",
        skills: ["Mathematics", "Sciences"]
    }
]

export function Experience() {
    return (
        <section id="experience" className="py-24 bg-gradient-to-b from-background to-secondary/20">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Experience & Education</h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full" />
                </motion.div>

                <div className="max-w-4xl mx-auto relative">
                    {/* Center Line */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-purple-500/50 to-primary/50 hidden md:block" />

                    {experience.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[20px] md:left-1/2 top-0 w-10 h-10 -translate-x-1/2 bg-background border-4 border-primary rounded-full z-10 flex items-center justify-center shadow-lg shadow-primary/20 hidden md:flex">
                                {item.type === "work" ? (
                                    <Briefcase className="w-4 h-4 text-primary" />
                                ) : (
                                    <GraduationCap className="w-4 h-4 text-primary" />
                                )}
                            </div>

                            {/* Mobile Line & Dot */}
                            <div className="absolute left-[20px] top-0 bottom-0 w-0.5 bg-border md:hidden" />
                            <div className="absolute left-[20px] top-0 w-8 h-8 -translate-x-1/2 bg-background border-2 border-primary rounded-full z-10 flex items-center justify-center md:hidden">
                                {item.type === "work" ? (
                                    <Briefcase className="w-3 h-3 text-primary" />
                                ) : (
                                    <GraduationCap className="w-3 h-3 text-primary" />
                                )}
                            </div>

                            {/* Content Card */}
                            <div className="flex-1 ml-12 md:ml-0">
                                <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-background/50 backdrop-blur-sm border border-white/5 hover:-translate-y-1">
                                    <CardHeader className="pb-2">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex justify-between items-start gap-4">
                                                <CardTitle className="text-xl font-bold text-primary">{item.title}</CardTitle>
                                                <Badge variant="outline" className="shrink-0 bg-secondary/50">
                                                    {item.period}
                                                </Badge>
                                            </div>
                                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                                {item.company}
                                            </h3>
                                            <div className="flex items-center text-sm text-muted-foreground">
                                                <MapPin className="w-3 h-3 mr-1" /> {item.location}
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground mb-4 leading-relaxed">
                                            {item.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {item.skills.map((skill, i) => (
                                                <Badge key={i} variant="secondary" className="text-xs bg-primary/5 hover:bg-primary/10 text-primary border-none">
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Empty Space for alternate side */}
                            <div className="flex-1 hidden md:block" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
