import React, { useState } from 'react';

const CONTENT = {
  es: {
    siteName: 'PCG Talent Hub',
    tagline: 'Formación en inglés para empresas y particulares — 100% bonificable (FUNDAE)',
    cta: 'Solicitar información',
    hero: {
      title: 'Formación profesional en inglés para impulsar el talento de tu empresa',
      subtitle: 'Planificación, impartición y gestión completa de bonificaciones FUNDAE para formación 100% subvencionada.'
    },
    advantages: [
      { title: '100% bonificable', desc: 'Gestionamos todos los trámites con FUNDAE para que la formación sea 100% bonificable.' },
      { title: 'Formadores certificados', desc: 'Profesores nativos y certificados con amplia experiencia en entorno empresarial.' },
      { title: 'Flexibilidad total', desc: 'Formación online, presencial o mixta. Horarios adaptables a la empresa.' }
    ],
    companies: {
      title: 'Empresas que confían en nosotros',
      logos: ['Mestrelab SL', 'CAmiño da Vieira', 'Farmacia Alicia González', 'Quintana Souvenirs', 'Datalife']
    },
    fundae: {
      title: '¿Qué es FUNDAE y cómo te ayudamos?',
      steps: [
        'Análisis inicial y detección de necesidades formativas',
        'Elaboración del plan y capacitación de la entidad organizadora',
        'Comunicación y tramitación de la bonificación ante FUNDAE',
        'Impartición, seguimiento y certificado de aprovechamiento'
      ],
      note: 'Nos ocupamos de todo el proceso administrativo para que la empresa solo tenga que centrarse en la formación.'
    },
    contact: {
      title: 'Contacto',
      desc: '¿Quieres una propuesta a medida o una demo gratuita? Rellena el formulario y nos pondremos en contacto en menos de 48h.'
    },
    footer: '© PCG Talent Hub — Todos los derechos reservados.'
  },
  en: {
    siteName: 'PCG Talent Hub',
    tagline: 'English training for companies and individuals — 100% fundable (FUNDAE)',
    cta: 'Request information',
    hero: {
      title: 'Professional English training to boost your company’s talent',
      subtitle: 'Planning, delivery and full management of FUNDAE subsidies so training can be 100% funded.'
    },
    advantages: [
      { title: '100% fundable', desc: 'We manage all FUNDAE procedures so the training is fully fundable.' },
      { title: 'Certified trainers', desc: 'Native, certified instructors with strong corporate experience.' },
      { title: 'Total flexibility', desc: 'Online, face-to-face or blended training. Schedules that adapt to your company.' }
    ],
    companies: {
      title: 'Companies that trust us',
      logos: ['Mestrelab SL', 'CAmiño da Vieira', 'Farmacia Alicia González', 'Quintana Souvenirs', 'Datalife']
    },
    fundae: {
      title: 'What is FUNDAE and how we help',
      steps: [
        'Initial analysis and detection of training needs',
        'Design of the training plan and legal paperwork',
        'Submission and follow-up of subsidies with FUNDAE',
        'Delivery, monitoring and certification of completion'
      ],
      note: 'We handle all administrative steps so the company can focus on learning.'
    },
    contact: {
      title: 'Contact',
      desc: 'Want a tailored proposal or a free demo? Fill in the form and we will contact you within 48 hours.'
    },
    footer: '© PCG Talent Hub — All rights reserved.'
  }
};

export default function App() {
  const [lang, setLang] = useState('es');
  const t = CONTENT[lang];

  // Replace with your Formspree endpoint after creating the form (instructions in the package README)
  const FORMSPREE_ACTION = 'https://formspree.io/f/your_form_id_here';

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="/logo-pcg.png" alt="PCG Talent Hub" className="h-10 w-auto" />
            <div>
              <h1 className="text-xl font-semibold leading-tight">{t.siteName}</h1>
              <p className="text-sm text-gray-500">{t.tagline}</p>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className="px-3 py-1 border rounded-md text-sm">
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <a href="#contact" className="hidden md:inline-block bg-sky-600 text-white px-4 py-2 rounded-md text-sm">{t.cta}</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">{t.hero.title}</h2>
              <p className="mt-4 text-gray-600">{t.hero.subtitle}</p>

              <div className="mt-6 flex gap-3">
                <a href="#contact" className="inline-flex items-center justify-center rounded-md bg-sky-600 px-5 py-3 text-white font-medium shadow">{t.cta}</a>
                <a href="#fundae" className="inline-flex items-center justify-center rounded-md border px-5 py-3 text-sm">{lang === 'es' ? 'Saber más sobre FUNDAE' : 'Learn about FUNDAE'}</a>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                {t.advantages.map((a, idx) => (
                  <div key={idx} className="bg-gray-50 border rounded-lg p-4">
                    <h3 className="font-semibold">{a.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-first md:order-last flex items-center justify-center">
              <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg border">
                <div className="bg-gradient-to-br from-slate-100 to-white p-8">
                  <svg viewBox="0 0 600 400" className="w-full h-64" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                    <rect width="100%" height="100%" fill="#f8fafc" />
                    <g transform="translate(40,40)">
                      <rect x="0" y="0" width="520" height="320" rx="12" fill="#ffffff" stroke="#e6eef9" />
                      <text x="40" y="60" fontSize="26" fill="#0f172a" fontFamily="sans-serif">PCG Talent Hub</text>
                      <text x="40" y="100" fontSize="14" fill="#475569" fontFamily="sans-serif">Formación en inglés • Empresas & Particulares</text>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Companies */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div>
            <h3 className="text-2xl font-semibold text-center">{t.companies.title}</h3>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
              {t.companies.logos.map((name, i) => (
                <div key={i} className="text-gray-700 font-medium bg-white border rounded-md p-4 shadow-sm">
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FUNDAE */}
        <section id="fundae" className="max-w-7xl mx-auto px-6 py-12">
          <h3 className="text-2xl font-semibold">{t.fundae.title}</h3>
          <p className="mt-4 text-gray-600">{t.fundae.note}</p>

          <div className="mt-6 grid md:grid-cols-4 gap-4">
            {t.fundae.steps.map((s, i) => (
              <div key={i} className="p-4 bg-white rounded border shadow-sm">
                <div className="text-sm font-semibold">{lang === 'es' ? `Paso ${i + 1}` : `Step ${i + 1}`}</div>
                <p className="mt-2 text-sm text-gray-600">{s}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm text-gray-600">
            <strong>{lang === 'es' ? 'Nota' : 'Note'}:</strong> {lang === 'es' ? 'Las bonificaciones dependen de la normativa vigente y del cumplimiento de la formación. Nosotros te asesoramos y tramitamos.' : 'Subsidies depend on current regulations and compliance. We advise and process the paperwork for you.'}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-white border-t">
          <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold">{t.contact.title}</h3>
              <p className="mt-4 text-gray-600">{t.contact.desc}</p>

              <div className="mt-6 text-sm text-gray-600">
                <p><strong>Email:</strong> <a href="mailto:info@pcgtalenthub.com" className="underline">info@pcgtalenthub.com</a> | <a href="mailto:patriciacortizogay@gmail.com" className="underline">patriciacortizogay@gmail.com</a></p>
                <p className="mt-2"><strong>{lang === 'es' ? 'Teléfono' : 'Phone'}:</strong> +34 600 000 000</p>
                <p className="mt-2"><strong>{lang === 'es' ? 'Dirección' : 'Address'}:</strong> Calle Ejemplo 12, Madrid</p>
              </div>
            </div>

            <div>
              {/* Formulario usando Formspree */}
              <form action={FORMSPREE_ACTION} method="POST" className="space-y-4 bg-slate-50 p-6 rounded">
                <input type="hidden" name="_subject" value="Nuevo mensaje desde web PCG Talent Hub" />
                <input type="hidden" name="_language" value={lang} />
                <div>
                  <label className="block text-sm font-medium text-gray-700">{lang === 'es' ? 'Nombre' : 'Name'}</label>
                  <input name="name" required className="mt-1 block w-full rounded border-gray-300 shadow-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input name="email" type="email" required className="mt-1 block w-full rounded border-gray-300 shadow-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">{lang === 'es' ? 'Empresa (opcional)' : 'Company (optional)'}</label>
                  <input name="company" className="mt-1 block w-full rounded border-gray-300 shadow-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">{lang === 'es' ? 'Mensaje' : 'Message'}</label>
                  <textarea name="message" rows="4" className="mt-1 block w-full rounded border-gray-300 shadow-sm"></textarea>
                </div>

                {/* Formspree permite redirección después de enviar; aquí se puede usar _next */}
                <input type="hidden" name="_next" value="https://pcgtalenthub.vercel.app/?success=true" />

                <div className="flex items-center justify-between">
                  <button type="submit" className="bg-sky-600 text-white px-4 py-2 rounded-md">
                    {lang === 'es' ? 'Enviar solicitud de información' : 'Send information request'}
                  </button>
                  <a href="mailto:info@pcgtalenthub.com" className="text-sm underline">{lang === 'es' ? 'O envíanos un email' : 'Or send us an email'}</a>
                </div>
              </form>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <img src="/logo-pcg.png" alt="PCG Talent Hub" className="h-8 w-auto" />
            <span>{t.footer}</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="underline">{lang === 'es' ? 'Aviso legal' : 'Legal notice'}</a>
            <a href="#" className="underline">{lang === 'es' ? 'Política de privacidad' : 'Privacy'}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
