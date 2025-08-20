import { Button } from "@/components/ui/button";
import { Wallet, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-kaia">
              <span className="text-primary-foreground font-bold text-lg">K</span>
            </div>
            <span className="text-xl font-bold text-foreground">Kaia<span className="text-primary">DeFi</span></span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Stake</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Borrow</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Swap</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Farms</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Portfolio</a>
          </nav>

          {/* Wallet Connection */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="connect" size="sm">
              <Wallet className="h-4 w-4" />
              Connect Wallet
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-lg border-b border-border/50">
            <nav className="flex flex-col space-y-4 p-4">
              <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Stake</a>
              <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Borrow</a>
              <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Swap</a>
              <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Farms</a>
              <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">Portfolio</a>
              <Button variant="connect" size="sm" className="mt-4">
                <Wallet className="h-4 w-4" />
                Connect Wallet
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;