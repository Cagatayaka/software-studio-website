import React, { memo } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import BRAND from '../config/brand';

const Waves = memo(function Waves() {
  return <svg className="waves" aria-hidden="true" viewBox="0 0 1440 560" preserveAspectRatio="none">
    <defs>
      <linearGradient id="wave">
        <stop stopColor="#147aff" /><stop offset=".18" stopColor="#60baff" />
        <stop offset=".38" stopColor="#165cff" stopOpacity=".12" />
        <stop offset=".55" stopColor="#317aff" stopOpacity=".05" />
        <stop offset=".82" stopColor="#379bff" /><stop offset="1" stopColor="#434bff" />
      </linearGradient>
    </defs>
    {Array.from({length: 69}, (_, i) => {
      const t = i / 68;
      return <path key={i}
        d={`M-30 ${180 + t*290} C250 ${180 + t*40},270 ${540 + t*60},680 ${445+t*30} S1100 ${170+t*430},1470 ${168+t*242}`}
        fill="none" stroke="url(#wave)" strokeWidth={i%8 === 0 ? 1 : .75}
        strokeDasharray={i%8 ? '1 4' : undefined} opacity={.76 - t*.54} />;
    })}
    {Array.from({length:110},(_,i) => <circle key={i} cx={(i*271)%1440} cy={((i*i+83)*43)%510}
      r={i%7 ? .85 : 1.6} fill="#70baff" opacity={i%3 === 0 ? .7 : .3} />)}
  </svg>;
});

export default function Hero() {
  const split = BRAND.studioTagline.lastIndexOf(' ');
  return <section id="top" className="hero">
    <Waves />
    <div className="wrap relative">
      <h1>{BRAND.studioTagline.slice(0,split)}{' '}<span>{BRAND.studioTagline.slice(split+1)}</span></h1>
      <p>{BRAND.description}</p>
      <div className="hero-actions">
        <a href="#urunler" className="btn blue">Ürünlerimizi İncele <ArrowDown size={18}/></a>
        <a href="#fikrini-paylas" className="btn ghost">Bizimle İletişime Geç <ArrowUpRight size={18}/></a>
      </div>
    </div>
  </section>;
}
