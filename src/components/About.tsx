"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Code2, Database, Layout, Server, Terminal, Cpu, Smartphone, Cloud, Brain, Rocket, Trophy } from "lucide-react"

const skills = [
    { name: "React.js", icon: Layout },
    { name: "Next.js", icon: Code2 },
    { name: "Angular.js", icon: Code2 },
    { name: "Expo", icon: Smartphone },
    { name: "React Native", icon: Smartphone },
    { name: "Node.js", icon: Server },
    { name: "Nest.js", icon: Server },
    { name: "FastAPI", icon: Server },
    { name: "Django", icon: Server },
    { name: "Java", icon: Code2 },
    { name: "Spring Boot", icon: Server },
    { name: "SQL", icon: Database },
    { name: "NoSQL", icon: Database },
    { name: "CI/CD", icon: Terminal },
    { name: "Docker", icon: Cpu },
    { name: "Kubernetes", icon: Cpu },
    { name: "AWS", icon: Cloud },
    { name: "GCP", icon: Cloud },
    { name: "AI/ML", icon: Brain }
]

export function About() {
    return (
        <section id="about" className="py-24 bg-secondary/30 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 -right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">About Me</h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full" />
                    <p className="mt-8 text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        Full-Stack Developer with <span className="text-foreground font-semibold">3+ years of experience</span>, delivering <span className="text-foreground font-semibold">60+ scalable web and mobile applications</span>.
                        Skilled in React, Next.js, Node.js, Nest.js, Expo, and building secure cloud-native applications with integrated AI models.
                        Focused on performance, clean architecture, and real-world impact.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Skills */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <span className="p-2 bg-primary/10 rounded-lg text-primary"><Code2 className="w-6 h-6" /></span>
                            Technical Arsenal
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {skills.map((skill, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-background/60 backdrop-blur-sm group cursor-default">
                                        <CardContent className="p-4 flex flex-col items-center justify-center gap-3 text-center">
                                            <skill.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                                            <span className="font-medium group-hover:text-primary transition-colors duration-300">{skill.name}</span>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Stats / Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <span className="p-2 bg-primary/10 rounded-lg text-primary"><Terminal className="w-6 h-6" /></span>
                            Highlights
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            <Card className="border-none shadow-md bg-background/60 backdrop-blur-sm">
                                <CardContent className="p-6 text-center">
                                    <div className="p-3 bg-primary/10 rounded-full w-fit mx-auto mb-4 text-primary">
                                        <Trophy className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-3xl font-bold mb-1">3+</h4>
                                    <p className="text-sm text-muted-foreground">Years Experience</p>
                                </CardContent>
                            </Card>
                            <Card className="border-none shadow-md bg-background/60 backdrop-blur-sm">
                                <CardContent className="p-6 text-center">
                                    <div className="p-3 bg-purple-500/10 rounded-full w-fit mx-auto mb-4 text-purple-500">
                                        <Rocket className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-3xl font-bold mb-1">60+</h4>
                                    <p className="text-sm text-muted-foreground">Apps Delivered</p>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="space-y-6">
                            <Card className="border-l-4 border-l-primary border-y-0 border-r-0 shadow-md bg-background/60 backdrop-blur-sm">
                                <CardContent className="p-6">
                                    <h4 className="text-lg font-bold mb-2">Cloud & DevOps</h4>
                                    <p className="text-muted-foreground">
                                        Deploying secure, scalable applications on AWS & GCP using Docker and Kubernetes for orchestration.
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-l-4 border-l-purple-500 border-y-0 border-r-0 shadow-md bg-background/60 backdrop-blur-sm">
                                <CardContent className="p-6">
                                    <h4 className="text-lg font-bold mb-2">AI Integration</h4>
                                    <p className="text-muted-foreground">
                                        Integrating Machine Learning models for real-time analysis and intelligent features in web & mobile apps.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        <Card className="mt-8 border-none shadow-lg bg-gradient-to-r from-primary/10 to-purple-500/10 backdrop-blur">
                            <CardContent className="p-6">
                                <h4 className="font-semibold mb-4 flex items-center gap-2">
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                                    </span>
                                    Currently Learning
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline" className="bg-background/50">Rust</Badge>
                                    <Badge variant="outline" className="bg-background/50">WebAssembly</Badge>
                                    <Badge variant="outline" className="bg-background/50">AI Agents</Badge>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
