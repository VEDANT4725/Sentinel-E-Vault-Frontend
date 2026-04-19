import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
const Footer = ({ compact }) => {
  if (compact) {
    return (
      <footer className="border-t border-border px-8 py-4">
        <p className="text-xs text-muted-foreground">
          © 2026 E-Vault Protection System. The Digital Bastion.
        </p>
      </footer>
    );
  }
 
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-foreground font-bold text-sm">E-Vault</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Enterprise-grade security for the modern cloud. Centralize your secrets, keys, and
              credentials.
            </p>
          </div>

          {[
            { title: 'PRODUCT', links: ['Features', 'Security', 'Documentation'] },
            { title: 'COMPANY', links: ['About', 'Careers', 'Blog', 'Contact'] },
            {
              title: 'LEGAL',
              links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Compliance'],
            },
            { title: 'SUPPORT', links: ['Help Center', 'Status', 'Community'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="vault-label mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      to={
                        link === 'Features' ? '/features' :
                        link === 'Security' ? '/security' :
                        link === 'Documentation' ? '/docs' :
                        link === 'Privacy Policy' ? '/privacy' : 
                        link === 'Terms of Service' ? '/terms' : 
                        link === 'Cookie Policy' ? '/cookies' : 
                        link === 'Compliance' ? '/compliance' :
                        link === 'Help Center' ? '/help' :
                        link === 'Status' ? '/status' :
                        link === 'Community' ? '/community' : '#'
                      }
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border flex items-center justify-between">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            © 2026 E-Vault Protection System. All Rights Reserved
          </p>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Sovereign Protection Layer v1.1
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
