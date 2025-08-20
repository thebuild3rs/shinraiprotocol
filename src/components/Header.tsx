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
            <span className="text-xl font-bold text-foreground">Shinrai<span className="text-primary">Protocol</span></span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => console.log('Navigate to Stake')} className="text-foreground hover:text-primary transition-colors duration-300">Stake</button>
            <button onClick={() => console.log('Navigate to Borrow')} className="text-foreground hover:text-primary transition-colors duration-300">Borrow</button>
            <button onClick={() => console.log('Navigate to Swap')} className="text-foreground hover:text-primary transition-colors duration-300">Swap</button>
            <button onClick={() => console.log('Navigate to Farms')} className="text-foreground hover:text-primary transition-colors duration-300">Farms</button>
            <button onClick={() => console.log('Navigate to Portfolio')} className="text-foreground hover:text-primary transition-colors duration-300">Portfolio</button>
          </nav>

          {/* Wallet Connection */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="connect" size="sm" onClick={() => console.log('Connect Wallet clicked')}>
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
              <button onClick={() => console.log('Navigate to Stake')} className="text-foreground hover:text-primary transition-colors duration-300 text-left">Stake</button>
              <button onClick={() => console.log('Navigate to Borrow')} className="text-foreground hover:text-primary transition-colors duration-300 text-left">Borrow</button>
              <button onClick={() => console.log('Navigate to Swap')} className="text-foreground hover:text-primary transition-colors duration-300 text-left">Swap</button>
              <button onClick={() => console.log('Navigate to Farms')} className="text-foreground hover:text-primary transition-colors duration-300 text-left">Farms</button>
              <button onClick={() => console.log('Navigate to Portfolio')} className="text-foreground hover:text-primary transition-colors duration-300 text-left">Portfolio</button>
              <Button variant="connect" size="sm" className="mt-4" onClick={() => console.log('Connect Wallet clicked')}>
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