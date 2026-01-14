import { Cross, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <Cross className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold">Gospel Across The Nations</h3>
              </div>
            </div>
            <p className="text-secondary-foreground/70 text-sm max-w-md mb-4">
              Spreading the Gospel across East Africa through technology. Type, share, and connect with believers across Kenya, Tanzania, Uganda, Rwanda, and Burundi.
            </p>
            <p className="text-sm italic text-secondary-foreground/60">
              "Go therefore and make disciples of all nations..." — Matthew 28:19
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#regions" className="hover:text-primary transition-colors">Our Reach</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li>Kathwana, Kenya</li>
              <li>contact@gospelacross.org</li>
              <li className="pt-2">
                <a href="#" className="hover:text-primary transition-colors">Join a Church</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">Become a Partner</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-secondary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-secondary-foreground/60">
            © 2026 Gospel Across The Nations. All rights reserved.
          </p>
          <p className="text-sm text-secondary-foreground/60 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-destructive fill-destructive" /> for the Kingdom
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
