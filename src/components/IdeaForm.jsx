import React, { useState } from 'react';
import BRAND, { whatsapp, message as greeting } from '../config/brand';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { Contacts } from './Footer';

const key = BRAND.web3formsAccessKey.trim();

export default function IdeaForm({ selectedCategory, onCategoryChange }) {
  const [status, setStatus] = useState('');
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);

  function clearStatus() {
    setStatus('');
    setDraft('');
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const [name, contact, message] = ['name','contact','message'].map(field=>data.get(field).trim());
    if (!name || !contact || !message) {
      setStatus('Lütfen tüm alanları doldurun.');
      return;
    }
    const subject = `[${BRAND.studioName}] ${selectedCategory} — ${name}`;
    const body = [greeting,
      '', `Konu: ${selectedCategory}`, `Ad soyad: ${name}`, `İletişim: ${contact}`, '', message].join('\n');
    const mail = `mailto:${BRAND.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    clearStatus();
    if (event.nativeEvent.submitter?.value === 'whatsapp') {
      window.open(whatsapp(body), '_blank', 'noopener,noreferrer');
      setStatus('Gönderimi WhatsApp üzerinden tamamlayın.');
      return;
    }
    if (!key) {
      setDraft(mail);
      setStatus('Mesajınızı göndermek için taslağı e-posta uygulamanızda açın.');
      return;
    }
    setBusy(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type':'application/json', Accept:'application/json' },
        body: JSON.stringify({ access_key:key, subject, from_name:name, contact, category:selectedCategory, message }),
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error();
      form.reset();
      setStatus('Mesajınız gönderildi. Teşekkür ederiz.');
    } catch {
      setDraft(mail);
      setStatus('Gönderim doğrulanamadı. E-posta veya WhatsApp ile iletişime geçebilirsiniz.');
    } finally { setBusy(false); }
  }

  return <section id="fikrini-paylas" className="wrap contact block-section">
    <div>
      <h2>Bizimle iletişime geçin</h2>
      <p>Ürünlerimiz hakkında bilgi alın veya işletmenizin ihtiyaçlarını bize anlatın.</p>
      <Contacts />
    </div>
    <form onSubmit={submit} onChange={clearStatus}>
      <fieldset disabled={busy} className="grid gap-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <label>Ad soyad<input required name="name" autoComplete="name" /></label>
          <label>Telefon veya e-posta<input required name="contact" /></label>
        </div>
        <label>Konu<select value={selectedCategory} onChange={e=>onCategoryChange(e.target.value)}>
          {BRAND.categories.map(label=><option key={label}>{label}</option>)}
        </select></label>
        <label>Mesajınız<textarea required name="message" rows="4" /></label>
        <div className="form-actions">
          <button type="submit" className="btn blue">{key ? <Send size={17}/> : <Mail size={17}/>}
            {busy ? 'Gönderiliyor…' : key ? 'Mesajı Gönder' : 'E-posta Hazırla'}
          </button>
          <button type="submit" value="whatsapp" className="btn ghost"><MessageCircle size={18}/> WhatsApp ile Gönder</button>
        </div>
      </fieldset>
      <div role="status">{status}{draft && <a href={draft}>E-posta taslağını aç</a>}</div>
    </form>
  </section>;
}
