import { Link } from 'react-router-dom'
import { Heart, Phone, Mail, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="section-padding pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto">
        <div className="glass-card rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-lg bg-cw-primary flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-cw-text">CareWing</span>
              </div>
              <p className="body-text text-sm mb-6">
                Connecting patients with trusted healthcare providers across India. 
                Your health, our priority.
              </p>
              <div className="flex gap-3">
                {['twitter', 'facebook', 'instagram', 'linkedin'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/60 flex items-center justify-center hover:bg-cw-primary hover:text-white transition-all text-cw-muted"
                  >
                    <span className="text-xs font-bold capitalize">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-cw-text mb-4">Services</h4>
              <ul className="space-y-2.5">
                {['Dental Care', 'Diagnostics', 'Skin & Hair', 'ENT Care', 'Orthopedics', 'Eye Care'].map((s) => (
                  <li key={s}>
                    <Link to="/services" className="text-sm text-cw-muted hover:text-cw-primary transition-colors">
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-cw-text mb-4">Company</h4>
              <ul className="space-y-2.5">
                {[
                  { name: 'About Us', path: '/about' },
                  { name: 'How It Works', path: '/how-it-works' },
                  { name: 'Careers', path: '#' },
                  { name: 'Partner With Us', path: '/contact' },
                  { name: 'Privacy Policy', path: '#' },
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="text-sm text-cw-muted hover:text-cw-primary transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-cw-text mb-4">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-cw-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-cw-muted">+91 98765 43210</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-cw-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-cw-muted">hello@thecarewing.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-cw-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-cw-muted">Bangalore, Karnataka, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-cw-muted">
              © 2026 CareWing. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-cw-muted hover:text-cw-primary transition-colors">Terms</a>
              <a href="#" className="text-xs text-cw-muted hover:text-cw-primary transition-colors">Privacy</a>
              <a href="#" className="text-xs text-cw-muted hover:text-cw-primary transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
