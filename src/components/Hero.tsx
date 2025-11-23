"use client"

import { motion } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background">
            {/* Background Elements */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse-slow" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
            </div>

            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6 text-center lg:text-left z-10"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-secondary/50 backdrop-blur-sm border border-primary/10 text-secondary-foreground text-sm font-medium mb-2"
                    >
                        Available for Freelance & Full-time
                    </motion.div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                        Hi, I'm <span className="text-gradient">Ala Missaoui</span>
                        <br />
                        <span className="text-muted-foreground text-2xl md:text-4xl lg:text-5xl font-medium mt-2 block">
                            Full Stack Developer
                        </span>
                    </h1>

                    <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        Full-Stack Developer with 3+ years of experience, delivering 60+ scalable web and mobile applications.
                        Specializing in <span className="text-foreground font-medium">MERN Stack</span>, <span className="text-foreground font-medium">Next.js</span>, and <span className="text-foreground font-medium">Node.js</span>.
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
                        <Button asChild size="lg" className="rounded-full px-8 h-12 text-base shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:scale-105">
                            <Link href="#contact">
                                Hire Me <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="rounded-full px-8 h-12 text-base border-primary/20 hover:bg-secondary/50 backdrop-blur-sm transition-all duration-300 hover:scale-105">
                            <a href="/CV.pdf" download="Ala_CV.pdf">
                                Download CV <Download className="ml-2 h-4 w-4" />
                            </a>
                        </Button>
                    </div>

                    <div className="flex gap-4 justify-center lg:justify-start pt-6">
                        {[
                            { icon: Github, href: "https://github.com/declared-as-ala" },
                            { icon: Linkedin, href: "https://www.linkedin.com/in/ala-missaoui-016a5b25a/" },
                            { icon: Mail, href: "mailto:alamissaoui.dev@gmail.com" }
                        ].map((social, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary transition-colors" asChild>
                                    <Link href={social.href} target="_blank">
                                        <social.icon className="h-5 w-5" />
                                    </Link>
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative mx-auto lg:ml-auto z-10"
                >
                    <div className="relative w-72 h-72 md:w-[500px] md:h-[500px] animate-float">
                        {/* Creative Frame */}
                        <div className="absolute inset-0 border-2 border-primary/30 rounded-[2rem] rotate-6 transform translate-x-4 translate-y-4 z-0 backdrop-blur-sm" />
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary to-background rounded-[2rem] -rotate-3 transform -translate-x-2 -translate-y-2 z-0 shadow-2xl" />

                        <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl z-10 glass-card">
                            <Image
                                src="/photo.png"
                                alt="Ala - Full Stack Developer"
                                fill
                                className="object-cover hover:scale-110 transition-transform duration-700 ease-in-out"
                                priority
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                        </div>

                        {/* Floating Badges */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -right-8 top-10 bg-background/80 backdrop-blur-md p-3 rounded-xl shadow-xl border border-white/20 z-20 hidden md:block"
                        >
                            <span className="text-2xl">🚀</span>
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-8 bottom-20 bg-background/80 backdrop-blur-md p-3 rounded-xl shadow-xl border border-white/20 z-20 hidden md:block"
                        >
                            <span className="text-2xl">💻</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
