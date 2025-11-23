"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function Contact() {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Get In Touch</h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full mb-8" />
                    <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                        Have a project in mind or just want to say hi? I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                    </p>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <Card className="bg-background/50 backdrop-blur-md border-white/10 shadow-xl overflow-hidden">
                            <div className="h-2 bg-gradient-to-r from-primary via-purple-500 to-secondary" />
                            <CardContent className="p-8 md:p-12">
                                <div className="grid md:grid-cols-2 gap-12">
                                    <div className="space-y-8">
                                        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                                            Contact Information
                                        </h3>

                                        <div className="space-y-6">
                                            <a href="mailto:alamissaoui.dev@gmail.com" className="flex items-center gap-5 group p-4 rounded-xl hover:bg-secondary/50 transition-all duration-300">
                                                <div className="p-4 bg-primary/10 rounded-full text-primary group-hover:scale-110 transition-transform">
                                                    <Mail className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground font-medium">Email Me</p>
                                                    <p className="text-lg font-semibold group-hover:text-primary transition-colors">alamissaoui.dev@gmail.com</p>
                                                </div>
                                            </a>

                                            <div className="flex items-center gap-5 group p-4 rounded-xl hover:bg-secondary/50 transition-all duration-300">
                                                <div className="p-4 bg-primary/10 rounded-full text-primary group-hover:scale-110 transition-transform">
                                                    <Phone className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground font-medium">Call Me</p>
                                                    <p className="text-lg font-semibold group-hover:text-primary transition-colors">+216 97 991 266</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-5 group p-4 rounded-xl hover:bg-secondary/50 transition-all duration-300">
                                                <div className="p-4 bg-primary/10 rounded-full text-primary group-hover:scale-110 transition-transform">
                                                    <MapPin className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground font-medium">Location</p>
                                                    <p className="text-lg font-semibold group-hover:text-primary transition-colors">Monastir, Tunisia</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col justify-center space-y-8">
                                        <div className="p-6 bg-secondary/30 rounded-2xl border border-white/5">
                                            <h4 className="text-xl font-semibold mb-4">Connect with me</h4>
                                            <p className="text-muted-foreground mb-6">
                                                Feel free to reach out on social media. I'm active on LinkedIn and GitHub.
                                            </p>
                                            <div className="flex gap-4">
                                                <Button
                                                    variant="outline"
                                                    size="lg"
                                                    className="flex-1 gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                                                    asChild
                                                >
                                                    <a href="https://www.linkedin.com/in/ala-missaoui-016a5b25a/" target="_blank" rel="noopener noreferrer">
                                                        <Linkedin className="w-5 h-5" /> LinkedIn
                                                    </a>
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="lg"
                                                    className="flex-1 gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                                                    asChild
                                                >
                                                    <a href="https://github.com/declared-as-ala" target="_blank" rel="noopener noreferrer">
                                                        <Github className="w-5 h-5" /> GitHub
                                                    </a>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
