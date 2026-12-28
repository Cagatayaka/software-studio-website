import React from 'react';
import { ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, QrCode, Utensils, Bell, UsersRound } from 'lucide-react';
import BRAND from '../config/brand';

function Tables() {
  return <div className="screen" role="img" aria-label="Örnek masa ve sipariş ekranı">
    <div className="screen-top">
      <strong><Utensils /> Masa Takibi</strong><span className="live">Servis açık</span>
    </div>
    <div className="table-view">
      <div className="tables">
        {['Dolu','Boş','Dolu','Boş','Dolu','Dolu','Boş','Dolu','Boş'].map((state,i) =>
          <div key={i} className={i === 7 ? 'chosen' : ''}>Masa 0{i+1}
            <small className={state === 'Dolu' ? 'busy' : ''}>{state}</small>
          </div>)}
      </div>
      <div className="ticket">
        <b>Masa 08</b><span><UsersRound /> 3 kişi</span>
        <div>2 × Burger</div><div>1 × Salata</div><div>3 × Limonata</div>
        <span><Bell /> Garson çağrısı</span>
      </div>
    </div>
  </div>;
}

function Calendar() {
  return <div className="screen calendar" role="img" aria-label="Örnek haftalık takvimde hizmet ve çalışanlara göre randevular">
    <div className="screen-top"><strong><CalendarDays /> Randevu Takvimi</strong><span>Mayıs <ChevronLeft /><ChevronRight /></span></div>
    <div className="schedule">
      {['', 'Pzt 12','Sal 13','Çar 14','Per 15','Cum 16'].map(day => <b key={day}>{day}</b>)}
      {[9,10,11,12].map((n,i)=><span key={n} style={{gridColumn:1,gridRow:i+2}}>{n.toString().padStart(2,'0')}.00</span>)}
      {[
        [2,2,'Saç Kesimi','Efe'], [3,3,'Cilt Bakımı','Elif'], [4,2,'Manikür','Ece'],
        [5,3,'Kesim','Efe'], [6,2,'Fön','Duru'], [2,5,'Fön','Duru'], [4,5,'Saç Bakımı','Duru'], [6,4,'Manikür','Ece']
      ].map(([x,y,job,staff],i) => <div key={i} style={{gridColumn:x,gridRow:y}}>{job}<small>{staff}</small></div>)}
    </div>
  </div>;
}

function Product({ product, calendar }) {
  const Icon = calendar ? CalendarDays : QrCode;
  const Preview = calendar ? Calendar : Tables;
  const id = calendar ? 'randevu-sistemi' : 'hesapmasamda';
  return <article id={id} className={calendar ? 'product purple' : 'product'}>
    <div className="product-header">
      <h3><span className="app-icon"><Icon /></span>{product.name}</h3>
      <a href={product.url} target="_blank" rel="noopener noreferrer" className="product-link">Ürünü İncele <ArrowUpRight /></a>
    </div>
    <p>{product.description}</p>
    <Preview />
    <ul>{product.features.map(text => <li key={text}><Check />{text}</li>)}</ul>
    {product.playStoreUrl && <a href={product.playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play'de incele</a>}
  </article>;
}

export default function ProductsBento() {
  return <section id="urunler" className="wrap products">
    <h2 className="section-heading">Ürünlerimiz</h2>
    <div className="grid md:grid-cols-2 gap-6">
      <Product product={BRAND.products.hesapMasamda} />
      <Product calendar product={BRAND.products.randevuSistemi} />
    </div>
  </section>;
}
