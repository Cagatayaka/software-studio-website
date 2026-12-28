import React from 'react';
import { Layers, PanelsTopLeft, Smartphone, Workflow } from 'lucide-react';
import BRAND from '../config/brand';

const icons = [Layers, PanelsTopLeft, Smartphone, Workflow];

export default function ServicesAndApproach() {
  return <div className="wrap">
    <section className="block-section" id="hizmetler">
      <h2 className="section-heading">Hizmetlerimiz</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {BRAND.services.map(([title,text],i)=>{
          const Icon=icons[i];
          return <article key={title} className="service">
            <Icon size={27}/><h3>{title}</h3><p>{text}</p>
          </article>;
        })}
      </div>
    </section>
    <section id="yaklasimimiz" className="about block-section">
      <h2>Hakkımızda</h2>
      <div><p>{BRAND.studioName} olarak restoranlardan kuaförlere, günlük işlerini daha kolay yönetmek isteyen işletmeler için yazılım geliştiriyoruz.</p>
      <p>Önce ekibinizi dinliyor, hangi işlerin en çok zaman aldığını belirliyoruz. Hazır ürünlerimiz veya işletmenize özel çözümlerle bu işleri daha az adımda tamamlamanızı sağlıyoruz.</p></div>
    </section>
  </div>;
}
