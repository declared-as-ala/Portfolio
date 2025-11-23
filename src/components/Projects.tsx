"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, Layers, Smartphone, Globe, Bot, Cpu } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

const categories = ["All", "Full Stack", "Mobile", "AI & IoT", "Library"]

const projects = [
    {
        id: 1,
        title: "React ChatBotify",
        category: "Library",
        icon: Bot,
        description: "A modern, versatile React library for creating flexible and extensible chatbots. Designed for developers to build responsive conversational interfaces with ease.",
        longDescription: "React ChatBotify is a powerful library that simplifies chatbot development. It supports themes, plugins, dynamic outputs, and integration with LLMs like OpenAI and Gemini. It features voice input, stream responses, and a mobile-friendly design, making it perfect for building sophisticated conversational agents.",
        tags: ["React", "TypeScript", "NPM", "Library", "Open Source"],
        link: "https://react-chatbotify.com",
        github: "https://github.com/declared-as-ala/react-chatbotify",
        color: "from-blue-500 to-cyan-500"
    },
    {
        id: 2,
        title: "Elegance E-Commerce",
        category: "Full Stack",
        icon: Globe,
        description: "A comprehensive full-stack e-commerce platform with admin dashboard, stripe payments, and real-time analytics.",
        longDescription: "Elegance is a feature-rich e-commerce solution built with Next.js. It includes a user-facing store with cart, wishlist, and reviews, plus a powerful admin dashboard for managing products, orders, and users. Secured with NextAuth and powered by MongoDB and Stripe.",
        tags: ["Next.js", "MongoDB", "Stripe", "NextAuth", "TailwindCSS"],
        link: "#", // No live link found, keeping placeholder or github
        github: "https://github.com/declared-as-ala/Next-Ecommerce",
        color: "from-purple-500 to-pink-500"
    },
    {
        id: 3,
        title: "Sa7ti Health App",
        category: "Mobile",
        icon: Smartphone,
        description: "AI-powered mobile health application offering real-time tracking, disease prediction, and personalized wellness plans.",
        longDescription: "Sa7ti integrates mobile UX with AI insights. It tracks activity via phone sensors, predicts health risks (diabetes, BP) using Python/FastAPI backend, and provides personalized fitness plans. Built with React Native Expo and Node.js.",
        tags: ["React Native", "Python", "FastAPI", "Node.js", "AI"],
        link: "#",
        github: "https://github.com/declared-as-ala/Health_Care_App",
        color: "from-green-500 to-emerald-500"
    },
    {
        id: 4,
        title: "PowerRide",
        category: "AI & IoT",
        icon: Cpu,
        description: "IoT-enabled mobile app for monitoring home energy usage and gas tension with real-time MQTT alerts.",
        longDescription: "PowerRide connects to ESP32 sensors via MQTT to monitor voltage, current, and temperature in real-time. It features instant alerts for threshold breaches and a modern mobile UI built with React Native.",
        tags: ["React Native", "IoT", "MQTT", "ESP32", "C++"],
        link: "#",
        github: "https://github.com/declared-as-ala/PowerRide",
        color: "from-orange-500 to-red-500"
    }
]

export function Projects() {
    const [activeCategory, setActiveCategory] = React.useState("All")

    const filteredProjects = projects.filter(
        project => activeCategory === "All" || project.category === activeCategory
    )

    return (
        <section id="projects" className="py-24 relative bg-secondary/10">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Featured Projects</h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full mb-8" />

                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={activeCategory === category ? "default" : "outline"}
                                onClick={() => setActiveCategory(category)}
                                className={`rounded-full px-6 transition-all duration-300 ${activeCategory === category
                                        ? "shadow-lg shadow-primary/25 scale-105"
                                        : "hover:bg-secondary hover:scale-105"
                                    }`}
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Card className="cursor-pointer group hover:shadow-2xl transition-all duration-500 border-white/10 overflow-hidden h-full flex flex-col bg-background/50 backdrop-blur-sm hover:-translate-y-2">
                                            <div className={`relative h-56 w-full overflow-hidden bg-gradient-to-br ${project.color}`}>
                                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                                                <div className="absolute inset-0 flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-700">
                                                    <project.icon className="w-20 h-20 opacity-80 drop-shadow-lg" />
                                                </div>
                                                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                                                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-md">
                                                        View Details
                                                    </Badge>
                                                </div>
                                            </div>
                                            <CardHeader>
                                                <div className="flex justify-between items-start mb-2">
                                                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                                                        {project.title}
                                                    </CardTitle>
                                                    <Badge variant="secondary" className="font-medium">{project.category}</Badge>
                                                </div>
                                                <CardDescription className="line-clamp-2 text-base">
                                                    {project.description}
                                                </CardDescription>
                                            </CardHeader>
                                            <CardContent className="mt-auto pt-0">
                                                <div className="flex flex-wrap gap-2 mt-4">
                                                    {project.tags.slice(0, 4).map(tag => (
                                                        <Badge key={tag} variant="outline" className="text-xs py-1 px-2 border-primary/20 bg-primary/5">
                                                            {tag}
                                                        </Badge>
                                                    ))}
                                                    {project.tags.length > 4 && (
                                                        <Badge variant="outline" className="text-xs py-1 px-2">+{project.tags.length - 4}</Badge>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden border-none bg-background/95 backdrop-blur-xl">
                                        <div className={`h-48 w-full bg-gradient-to-br ${project.color} relative flex items-center justify-center`}>
                                            <project.icon className="w-24 h-24 text-white/90 drop-shadow-2xl" />
                                            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
                                        </div>

                                        <div className="p-8">
                                            <DialogHeader className="mb-6">
                                                <div className="flex items-center justify-between">
                                                    <DialogTitle className="text-3xl font-bold">{project.title}</DialogTitle>
                                                    <Badge variant="secondary" className="text-base px-3 py-1">{project.category}</Badge>
                                                </div>
                                                <DialogDescription className="text-lg mt-2 text-foreground/80">
                                                    {project.description}
                                                </DialogDescription>
                                            </DialogHeader>

                                            <div className="space-y-6">
                                                <div>
                                                    <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                                                        <Layers className="w-5 h-5 text-primary" /> About Project
                                                    </h4>
                                                    <p className="text-muted-foreground leading-relaxed">
                                                        {project.longDescription}
                                                    </p>
                                                </div>

                                                <div>
                                                    <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                                                        <Cpu className="w-5 h-5 text-primary" /> Tech Stack
                                                    </h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {project.tags.map(tag => (
                                                            <Badge key={tag} variant="secondary" className="px-3 py-1 text-sm bg-secondary/50 hover:bg-secondary">
                                                                {tag}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="flex gap-4 pt-4">
                                                    {project.link !== "#" && (
                                                        <Button asChild size="lg" className="flex-1 shadow-lg shadow-primary/20">
                                                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                                                                <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                                                            </a>
                                                        </Button>
                                                    )}
                                                    <Button variant="outline" size="lg" className={`flex-1 ${project.link === "#" ? "w-full" : ""}`} asChild>
                                                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                                                            <Github className="mr-2 h-4 w-4" /> Source Code
                                                        </a>
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}
