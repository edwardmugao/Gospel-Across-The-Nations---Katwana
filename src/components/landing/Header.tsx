import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Cross } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center shadow-glow">
                <Cross className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-serif text-lg font-bold text-foreground leading-tight">
                  Gospel Across
                </h1>
                <p className="text-xs text-muted-foreground -mt-0.5">The Nations</p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                How It Works
              </a>
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Features
              </a>
              <a href="#regions" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                East Africa
              </a>
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" onClick={() => openAuth("login")}>
                Log In
              </Button>
              <Button variant="default" onClick={() => openAuth("signup")}>
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
              <nav className="flex flex-col gap-4 mb-4">
                <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  How It Works
                </a>
                <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  Features
                </a>
                <a href="#regions" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  East Africa
                </a>
              </nav>
              <div className="flex flex-col gap-2">
                <Button variant="ghost" onClick={() => openAuth("login")} className="w-full">
                  Log In
                </Button>
                <Button variant="default" onClick={() => openAuth("signup")} className="w-full">
                  Get Started
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  );
};

export default Header;
