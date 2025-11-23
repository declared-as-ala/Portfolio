export function Footer() {
    return (
        <footer className="py-8 border-t bg-secondary/20">
            <div className="container mx-auto px-4 text-center text-muted-foreground">
                <p>© {new Date().getFullYear()} Ala Missaoui. All rights reserved.</p>
                <p className="text-sm mt-2">Built with Next.js, TailwindCSS & shadcn/ui</p>
            </div>
        </footer>
    )
}
