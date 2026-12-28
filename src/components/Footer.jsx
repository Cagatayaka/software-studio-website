import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { Logo } from './Navbar';
import BRAND from '../config/brand';

const icons = [Mail, MessageCircle];

export function Contacts() {
  return <div className="contacts">
    {BRAND.contact.map(({href,label},i)=>{
      const Icon = icons[i];
      return <a key={href} href={href} target={i===1 ? '_blank' : undefined} rel="noopener noreferrer">
        <Icon size={17} />{label}
      </a>;
    })}
  </div>;
}

export default function Footer() {
  return <footer>
    <div className="wrap">
      <div className="footer-grid">
        <div><Logo /><p>{BRAND.studioTagline}</p></div>
        <div><h3>Ürünler</h3>
          {Object.values(BRAND.products).map(product=>
            <a key={product.name} href={product.url}
              target="_blank" rel="noopener noreferrer">{product.name}</a>)}
        </div>
        <div><h3>Kurumsal</h3>
          {BRAND.navigation.slice(2).map(([label,href])=><a key={href} href={href}>{label}</a>)}
        </div>
        <div><h3>İletişim</h3><Contacts /></div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {BRAND.studioName} — Tüm hakları saklıdır.</p>
    </div>
  </footer>;
}
