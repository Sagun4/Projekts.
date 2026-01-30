export default function Footer() {
    const currentYear = new Date().getFullYear();
    
    return (
        <footer className="w-full border-t bg-background">
            <div className="wrapper py-8">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>
                        <h3 className="font-bold text-lg">Projekts.</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            Discover and share amazing products with the community.
                        </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        © {currentYear} Projekts. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}