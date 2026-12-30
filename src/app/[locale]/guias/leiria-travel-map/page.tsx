import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { baseUrl } from '@/config';
import { ogLocale } from '@/lib/seo';
import { routes, faq } from './routes';
import RouteMap from './RouteMap';

type Props = { params: Promise<{ locale: string }> };
const path = '/guias/leiria-travel-map';
const locales = ['pt', 'en', 'zh'];
const titles = [
  'Mapa de Leiria: 5 percursos do castelo à nascente do Lis',
  'Leiria travel map: 5 routes from the castle to the source of the Lis',
  '莱里亚旅行地图：从城堡到 Lis 河源的五条路线',
];
const descriptions = [
  'Escolha entre a subida ao castelo, o PR4, o rio, um passeio em família e as aldeias de Cortes. Compare tempos, acessos e reservas.',
  'Choose a castle climb, PR4 hike, riverside walk, family outing or village drive. Compare stops, travel times and bookings around Leiria.',
  '比较莱里亚城堡、PR4 登山、河岸、亲子和乡村自驾五条路线，按停留时间、交通和预约要求选出合适的行程。',
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const i = locales.indexOf(locale);
  if (i < 0) return {};
  const url = baseUrl + '/' + locale + path;
  const title = titles[i];
  const description = descriptions[i];
  return {
    title, description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map(l => [l, baseUrl + '/' + l + path])),
        'x-default': baseUrl + '/pt' + path,
      },
    },
    openGraph: { title, description, type: 'article', url, locale: ogLocale(locale) },
    twitter: { card: 'summary', title, description },
  };
}

export default async function TravelMap({ params }: Props) {
  const { locale } = await params;
  if (locale === 'mwl') redirect('/pt' + path);
  const i = locales.indexOf(locale);
  if (i < 0) notFound();
  setRequestLocale(locale);
  const guides = '/' + locale + '/guias';
  const href = (target: string) => target.startsWith('https://') ? target :
    target === '/' ? '/' + locale : guides + '/' + target;
  const caption = [
    'Esquema sem escala. Em cima, o centro. Em baixo, o vale a sudeste. Cada número indica percurso e paragem. Tempos estimados, sem navegação.',
    'Sketch, not to scale. Town above, valley to the southeast below. Numbers show route and stop. Times are estimates. Use local signs for navigation.',
    '上图为城区，下图为东南方向的河谷。编号表示路线和站次。时间为估算，图示不按比例，请按现场路标行走。',
  ][i];
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faq.map(([q,a]) => ({
      '@type': 'Question', name: q[i], acceptedAnswer: { '@type': 'Answer', text: a[i] },
    })),
  };
  return <>
    <Header />
    <main className="mx-auto max-w-5xl px-5 pt-28 pb-16 leading-7" style={{ color: 'var(--text-primary)', overflowWrap: 'anywhere' }}>
      <a className="underline" href={guides}>{['Guias de Leiria','Leiria guides','莱里亚游览指南'][i]}</a>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold my-6">{titles[i]}</h1>
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <p className="text-lg leading-8">{[
            'Tem uma manhã livre? Escolha a subida ao castelo, o passeio junto ao Lis ou a volta em família. Para sair da cidade, decida primeiro se quer caminhar na serra ou demorar-se nas aldeias. Use os números para saltar para cada percurso.',
            'One morning in town? Pick the castle climb, the river walk or the family outing. Heading out of town? Decide between a hill walk and a slower drive through the villages. Follow a number to jump to the details.',
            '只有半天又不想开车，可以在城堡、河岸和亲子散步中选一条。愿意出城，再看是想爬山，还是想在村里慢慢走。点下面的编号查看接驳、停留与返程安排。',
          ][i]}</p>
          <nav className="grid gap-3 my-6" aria-label={titles[i]}>
            {routes.map((r,n) => <a key={n} href={'#route-' + (n+1)} style={{ background: r.color, color: '#fff' }} className="block rounded-xl px-4 py-3 font-semibold hover:underline">
              {n+1} · {r.title[i]}
            </a>)}
          </nav>
          <p>{caption}</p>
        </div>
        <figure className="w-full max-w-sm mx-auto"><RouteMap title={titles[i] + '. ' + caption} /></figure>
      </div>
      {routes.map((r,n) => (
        <section key={n} id={'route-' + (n+1)} className="scroll-mt-24 mt-12">
          <h2 className="text-2xl font-semibold mb-3">{n+1} · {r.title[i]}</h2>
          <p>{r.plan[i]}</p>
          <ol className="grid sm:grid-cols-3 gap-4 my-5">
            {r.stops.map(([name,target,note],j) => (
              <li key={name} className="rounded-xl p-4" style={{ background: 'var(--bg-secondary)', borderTop: '4px solid ' + r.color }}>
                <h3 className="font-semibold mb-3">{n+1}.{j+1} <a className="underline" href={href(target)}>{name}</a></h3>
                <p>{note[i]}</p>
              </li>
            ))}
          </ol>
          <p>{r.tip[i]}</p>
          <div className="flex flex-wrap gap-x-6 mt-3">
            <a href={r.source} className="underline py-2">{['Informação oficial','Official visitor information','官方参观信息'][i]} ↗</a>
            <a href={href(r.related)} className="underline py-2">{[
              ['Do jardim ao castelo','Fim de semana em Leiria','Percurso Polis','Leiria com crianças','Estacionar no centro'],
              ['Garden to castle','A weekend in Leiria','Polis riverside walk','Leiria with children','Parking in town'],
              ['花园到城堡','莱里亚周末游','Polis 河岸步道','亲子游指南','市区停车'],
            ][i][n]} →</a>
          </div>
        </section>
      ))}
      <section className="my-12 space-y-4">
        <h2 className="text-2xl font-semibold">{['Antes de sair','Before you go','出发前'][i]}</h2>
        <p>{[
          'Na primavera e no outono, confirme o estado dos caminhos após chuva. No verão, saia cedo com água. Em igrejas, vista-se com discrição e dê prioridade ao culto. Guarde os objetos de valor junto de si.',
          'In spring and autumn check paths after rain. In summer start early with water. Dress modestly in churches and give services priority. Keep valuables close.',
          '春秋雨后先查路况，夏天带水早出发。教堂内穿着得体，礼拜时避免打扰。贵重物品随身保管。',
        ][i]}</p>
        <p>{[
          'Confirme os requisitos de entrada e de visto para o seu passaporte. Guarde cópias seguras dos documentos, seguro, reservas e mapas offline. Leve cartão, alguns euros e adaptador para tomadas europeias se necessário. Verifique o roaming antes de sair da cidade.',
          'Check entry and visa rules for your passport. Keep secure offline copies of documents, insurance, bookings and maps. Bring a card, some euros and a European plug adapter if needed. Check roaming before leaving town.',
          '按护照签发地查入境和签证要求。妥善离线保存证件、保险、预约及地图副本。带银行卡、少量欧元，按需准备欧规转换插头。出城前检查漫游或流量包。',
        ][i]}</p>
        <a className="underline me-6" href={href('transportes-publicos-leiria')}>{['Transportes públicos','Public transport','公共交通'][i]}</a>
        <a className="underline" href="https://www.visitportugal.com/pt-pt/content/112-numero-europeu-de-emergencia">{['Emergência','Emergency','紧急电话'][i]} 112</a>
      </section>
      <h2 className="text-2xl font-semibold">{['Perguntas frequentes','Frequently asked questions','常见问题'][i]}</h2>
      {faq.map(([q,a]) => <div key={q[i]}><h3 className="font-semibold mt-5">{q[i]}</h3><p>{a[i]}</p></div>)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </main>
    <Footer />
  </>;
}
