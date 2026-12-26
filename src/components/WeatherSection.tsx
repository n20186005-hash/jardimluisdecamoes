import { getLocale, getTranslations } from 'next-intl/server';

const copy = {
  "pt": [
    "Consulte a previsão oficial para Leiria antes da visita.",
    "Abrir a previsão do IPMA"
  ],
  "en": [
    "Check the official weather forecast for Leiria before visiting.",
    "Open the IPMA forecast"
  ],
  "zh": [
    "出發前可查看葡萄牙海洋與大氣研究所的萊里亞官方預報。",
    "查看 IPMA 官方預報"
  ],
  "mwl": [
    "Previsión oufecial pa Leiria.",
    "Abrir la previsión de l IPMA"
  ]
} as const;

export default async function WeatherSection() {
  const locale = await getLocale();
  const t = await getTranslations('weather');
  const [intro, link] = copy[locale as keyof typeof copy] ?? copy.pt;

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-6" style={{ background: 'var(--accent)' }} />
        <p className="mb-8 text-sm" style={{ color: 'var(--text-secondary)' }}>{intro}</p>
        <div className="rounded-xl p-6" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
          <a className="underline" href="https://www.ipma.pt/pt/otempo/prev.localidade.hora/">{link}</a>
        </div>
      </div>
    </section>
  );
}
