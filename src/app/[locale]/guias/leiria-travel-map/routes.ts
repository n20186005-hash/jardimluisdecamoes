type Copy = [pt: string, en: string, zh: string];
type Stop = [name: string, target: string, note: Copy];
type Route = {
  title: Copy;
  color: string;
  plan: Copy;
  stops: [Stop, Stop, Stop];
  tip: Copy;
  related: string;
  source: string;
};

const pr4 = 'https://www.visiteleiria.pt/percursos-pedestres/pr4-rota-da-nascente-do-rio-lis/';
const cortes = 'https://www.visiteleiria.pt/percursos-pedestres/pr5-rota-do-peregrino/';
const house = 'https://fmsoaresbarroso.pt/casa-museu-joao-soares';
const mill = 'https://www.visiteleiria.pt/pontos-de-interesse/museus/moinho-do-papel/';

export const routes: Route[] = [
  {
    title: ['Património · Subida ao castelo', 'Heritage · Up to the castle', '人文线 · 沿石坡上城堡'],
    color: '#993d27',
    plan: [
      '2–3 h a pé. Para quem gosta de ler a cidade pelas fachadas. Comece no Largo da Sé e guarde a vista sobre os telhados para o fim.',
      '2–3 hours on foot. If you like architectural details, start at Largo da Sé and save the rooftop view for last.',
      '步行 2–3 小时，适合喜欢建筑细节的人。从大教堂前的广场起步，先看门廊，最后到高处俯瞰屋顶。',
    ],
    stops: [
      ['Sé de Leiria', 'se-de-leiria', [
        'De manhã, comece no largo (15–20 min). Procure a torre sineira separada da Sé. Exterior sem bilhete.',
        'Start in the square in the morning (15–20 min). Look for the detached bell tower. No ticket for the exterior.',
        '上午从广场出发，留 15–20 分钟找找与教堂分离的钟楼。看外观无需购票。',
      ]],
      ['Igreja de São Pedro', 'igreja-de-sao-pedro', [
        'Suba a calçada 5–10 min. Ainda de manhã, dedique 10–15 min ao portal românico, visível da rua sem bilhete.',
        'Walk uphill for 5–10 min. In the morning light, spend 10–15 min studying the Romanesque doorway from the street for free.',
        '沿石板坡上行 5–10 分钟，趁上午光线看罗曼式门廊。街边观看免费，停留 10–15 分钟。',
      ]],
      ['Castelo de Leiria', 'castelo-de-leiria', [
        'Mais 5–10 min a subir até à entrada. Reserve 60–90 min antes de almoço para as muralhas e a vista. Entrada normalmente paga.',
        'Climb another 5–10 min to the entrance. Allow 60–90 min before lunch for the walls and views. A ticket is normally required.',
        '继续上行 5–10 分钟到入口。午饭前留 60–90 分钟看城墙和全景，通常需购票。',
      ]],
    ],
    tip: [
      'Confirme a última entrada antes da subida e conte com 15–25 min para descer à Sé. Com pedra molhada, fique pelo centro baixo.',
      'Check last admission before climbing. Allow 15–25 min back down to the cathedral. If the cobbles are slippery, explore the lower town.',
      '上坡前查最后入场时间，原路回教堂留 15–25 分钟。石板湿滑时改逛低处街区。',
    ],
    related: 'jardim-castelo-a-pe',
    source: 'https://www.visiteleiria.pt/pontos-de-interesse/patrimonio/castelo-de-leiria/',
  },
  {
    title: ['Natureza · Da nascente à Maunça', 'Nature · From spring to summit', '生态线 · 从河源登上 Maunça'],
    color: '#23644a',
    plan: [
      '5–6 h desde Leiria, ida e volta. Para caminhantes habituados a subidas. O PR4 completo tem 9,2 km, cerca de 3 h 40 de marcha e 490 m de subida acumulada.',
      'Allow 5–6 hours from Leiria and back. For walkers used to hills, the full PR4 loop covers 9.2 km in about 3 hr 40 min of walking, with 490 m of ascent.',
      '从莱里亚往返留 5–6 小时，适合有爬坡经验的人。PR4 完整环线 9.2 公里，净步行约 3 小时 40 分钟，累计爬升约 490 米。',
    ],
    stops: [
      ['Capela das Fontes', pr4, [
        'Saia cedo de carro (20–30 min). Junto à igreja, use 10 min para localizar o início sinalizado. Partida no exterior, sem bilhete.',
        'Drive out early (20–30 min). Take 10 min by the church to find the waymarks. No ticket for the outdoor trailhead.',
        '清晨驾车约 20–30 分钟抵达。花 10 分钟在教堂外找到步道标志，起点无需门票。',
      ]],
      ['Nascente do Rio Lis', 'rio-lis', [
        'Siga a margem direita para montante 10–20 min. De manhã, pare 10–15 min no trilho público para observar as exsurgências. O caudal varia.',
        'Follow the right bank upstream for 10–20 min. Take a 10–15 min morning pause on the public trail to look for water emerging from the ground. Flow varies.',
        '沿右岸逆流走 10–20 分钟，上午在公共步道停 10–15 分钟观察泉眼。出水量随季节变化。',
      ]],
      ['Alto da Maunça', pr4, [
        'Siga o traçado principal durante cerca de 75–105 min até ao alto (km 3,8). Antes do calor, faça uma pausa de 15–20 min a 435 m. Subida em terra, esforço moderado.',
        'Stay on the main trail for roughly 75–105 min to the summit at km 3.8. Rest for 15–20 min at 435 m before the heat builds. Moderate climb on dirt paths.',
        '沿主线继续约 75–105 分钟到全程第 3.8 公里处的山顶。趁午热前在海拔 435 米处休息 15–20 分钟。土路上坡，难度中等。',
      ]],
    ],
    tip: [
      'A variante ao km 1,55 evita o alto. No circuito completo conte com mais 2 h a pé até às Fontes e 20–30 min de carro. Descarregue o traçado, verifique interdições e combine o regresso antes de sair.',
      'The shortcut at km 1.55 skips the summit. On the full loop allow another 2 hours on foot back to Fontes and 20–30 min by car. Download the track, check closures and arrange your return ahead.',
      '第 1.55 公里的捷径会绕开山顶。走完整环线，登顶后还要约 2 小时走回 Fontes，再乘车 20–30 分钟回城。出发前下载轨迹、查封路通知并约好返程车。',
    ],
    source: pr4,
    related: 'leiria-fim-de-semana',
  },
  {
    title: ['Rio · A água que movia o moinho', 'River · Water that powered a mill', '河景线 · 沿 Lis 河寻访水磨坊'],
    color: '#155b93',
    plan: [
      '1 h 30–2 h 30 a pé. Para fotografar reflexos no interior da cidade, siga apenas o troço do Polis que sobe o Lis em direção ao moinho.',
      'Allow 1½–2½ hours on foot. For reflections in the heart of inland Leiria, take just the upstream section of the Polis riverside path towards the mill.',
      '步行 1.5–2.5 小时。莱里亚市中心位于内陆，想拍水面倒影，可以只走 Polis 河岸步道向上游磨坊延伸的这一段。',
    ],
    stops: [
      ['Jardim Luís de Camões', '/', [
        'Comece cedo no jardim (10–15 min, acesso livre). Vá até ao rio para comparar a luz nas duas margens.',
        'Start early in the garden (10–15 min, free). Walk to the river to compare the light on the two banks.',
        '从免费开放的花园起步，清早留 10–15 分钟走到水边，比较两岸的光线。',
      ]],
      ['Parque de Santo Agostinho', 'jardim-de-santo-agostinho', [
        'Caminhe 10–20 min para montante. De manhã, pare 15–25 min junto ao antigo convento para enquadrar a vegetação ribeirinha. Parque de acesso livre.',
        'Walk upstream for 10–20 min. Pause for 15–25 min in the morning by the former convent to frame the riverside greenery. Free park access.',
        '向上游步行 10–20 分钟。在旧修道院旁的免费公园停 15–25 分钟，趁上午用岸边绿植做前景。',
      ]],
      ['Moinho do Papel', mill, [
        'Mais 5–10 min a pé. Antes da pausa de almoço, reserve 25–40 min para perceber como se moía cereal e fazia papel. Confirme entrada e visitas no local.',
        'Walk another 5–10 min. Before the lunch break, allow 25–40 min to explore how grain was milled and paper made. Check entry and tours with the mill.',
        '再走 5–10 分钟。午休前留 25–40 分钟了解磨粮和造纸的过程，入馆和讲解安排先向磨坊确认。',
      ]],
    ],
    tip: [
      'Verifique o horário sazonal do moinho. Se estiver fechado, veja o exterior e volte pelas pontes do Polis (20–30 min). Evite troços inundados.',
      'Check the seasonal mill hours. If closed, see the exterior and return via the Polis bridges (20–30 min). Avoid flooded sections.',
      '先查磨坊的季节开放时间。闭馆时可看外观，再沿步道经河桥返回，留 20–30 分钟。避开漫水路段。',
    ],
    related: 'percurso-polis-rio-lis',
    source: mill,
  },
  {
    title: ['Família · Da praça ao avião', 'Family · From square to plane', '亲子线 · 从广场走到飞机公园'],
    color: '#86386e',
    plan: [
      '1–2 h a pé com crianças pequenas. Três pausas curtas na parte baixa, com a mais longa no fim. Pode terminar logo no jardim.',
      'Allow 1–2 hours on foot with young children. Three breaks in the lower town, saving the longest for last. Stop at the garden if everyone has had enough.',
      '带低龄孩子步行 1–2 小时。三站都在低处，最长的活动留到最后。孩子累了可以在花园结束。',
    ],
    stops: [
      ['Praça Rodrigues Lobo', 'praca-rodrigues-lobo', [
        'Comece de manhã (10–15 min). Na praça de acesso livre, desafie as crianças a descobrir os arcos e a estátua.',
        'Start in the morning (10–15 min). Ask children to spot the arches and statue in the public square. Free access.',
        '上午从免费广场出发，花 10–15 分钟和孩子找拱廊与雕像。',
      ]],
      ['Jardim Luís de Camões', '/', [
        'Caminhe 5–10 min até ao jardim. A meio da manhã faça uma pausa de 15–25 min à sombra, sem bilhete.',
        'Walk 5–10 min to the garden. Take a free mid-morning break in the shade for 15–25 min.',
        '走 5–10 分钟到花园。上午在树荫下休息 15–25 分钟，无需门票。',
      ]],
      ['Parque do Avião', 'parque-do-aviao', [
        'Conte com 10–15 min a pé pelas passagens assinaladas. Antes do almoço, reserve 30–45 min para procurar o avião e brincar no parque público.',
        'Allow 10–15 min on foot using marked crossings. Before lunch, leave 30–45 min to find the aircraft and play in the public park.',
        '沿标示的过街处步行约 10–15 分钟。午饭前在公共公园留 30–45 分钟找飞机、自由玩耍。',
      ]],
    ],
    tip: [
      'Não precisa de reservar para este passeio ao ar livre. Com carrinho, prefira as rampas e conte com 15–25 min de regresso à praça.',
      'No booking needed for this outdoor walk. With a stroller, look for ramps and allow 15–25 min back to the square.',
      '户外散步无需预约。推车优先找坡道，返回广场留 15–25 分钟。',
    ],
    related: 'leiria-com-criancas',
    source: 'https://www.visiteleiria.pt/pontos-de-interesse/patrimonio-natural/jardins-e-espacos-verdes/',
  },
  {
    title: ['Aldeias · De Cortes às Fontes', 'Villages · Cortes to Fontes', '乡野线 · 从 Cortes 到 Fontes'],
    color: '#895508',
    plan: [
      '3–4 h de carro desde Leiria e de volta, com uma pausa para comer. Para quem prefere conhecer o vale pelas suas casas e ruas, sem subir à serra.',
      'A 3–4 hour round trip by car from Leiria, including a meal break. Explore valley life through village streets and houses without climbing the ridge.',
      '从莱里亚自驾往返约 3–4 小时，含简餐。沿村街看故居与河谷人家，适合不打算爬山的游客。',
    ],
    stops: [
      ['Igreja Matriz das Cortes', cortes, [
        'Num dia útil, saia de manhã de Leiria (15–25 min de carro). Observe o centro da aldeia a partir da igreja por 10–15 min. Exterior gratuito.',
        'On a weekday morning drive 15–25 min from Leiria. Take 10–15 min to see the village centre from the church. Exterior free.',
        '工作日上午从市区驾车 15–25 分钟到村中心。从教堂外看周边街景，留 10–15 分钟，免费。',
      ]],
      ['Casa-Museu João Soares', house, [
        'Siga a pé para a Rua N. Sra. da Gaiola (5–15 min). Reserve 40–60 min de manhã para conhecer a família Soares. Entrada gratuita. Fins de semana e feriados só de tarde, com marcação.',
        'Walk 5–15 min to Rua N. Sra. da Gaiola. Allow 40–60 min in the morning for the Soares family story. Free entry. Weekends and holidays are afternoon only by appointment.',
        '步行 5–15 分钟到 Rua N. Sra. da Gaiola。上午留 40–60 分钟了解 Soares 家族，免费入馆。周末及节假日仅下午开放，须预约。',
      ]],
      ['Capela das Fontes', pr4, [
        'Volte ao carro (5–15 min) e conduza 10–15 min até às Fontes. Antes de almoço, explore durante 20–30 min as ruas entre a capela e a ponte sobre o Lis. Passeio livre.',
        'Walk back to the car (5–15 min) and drive 10–15 min to Fontes. Before lunch spend 20–30 min exploring the lanes between the chapel and the Lis bridge for free.',
        '步行 5–15 分钟取车，再开 10–15 分钟到 Fontes。午饭前花 20–30 分钟逛小教堂与河桥之间的村巷，无需门票。',
      ]],
    ],
    tip: [
      'Marque a visita de fim de semana diretamente com a Fundação e ajuste a saída à hora confirmada. Das Fontes, reserve 20–30 min para voltar de carro a Leiria.',
      'Book weekend visits directly with the foundation and plan departure around the confirmed slot. Allow 20–30 min to drive back to Leiria from Fontes.',
      '周末直接向基金会预约，按确认的时段调整出发时间。从 Fontes 开车回城留 20–30 分钟。',
    ],
    related: 'estacionamento-jardim',
    source: house,
  },
];

export const faq: [Copy, Copy][] = [
  [
    ['Só tenho uma hora. Por onde começo?', 'Where should I start with just an hour?', '只有一小时，怎么走？'],
    ['Ligue a Praça Rodrigues Lobo ao Jardim Luís de Camões e regresse. Deixe o castelo para quando tiver tempo para subir e visitar.', 'Walk from Praça Rodrigues Lobo to Jardim Luís de Camões and back. Save the castle for when you have time for both the climb and the visit.', '从 Rodrigues Lobo 广场步行到花园再折返。城堡要留出上坡和入内的时间，建议另排。'],
  ],
  [
    ['Consigo fazer os percursos sem carro?', 'Can I explore without a car?', '没有车能玩哪些线？'],
    ['Sim, os percursos 1, 3 e 4 são urbanos. Para 2 e 5 confirme transporte de ida e volta até às aldeias antes de partir.', 'Routes 1, 3 and 4 are in town. For 2 and 5 arrange transport to and from the villages before leaving.', '1、3、4 线都在城里。走 2、5 线要提前落实进出村庄的往返交通。'],
  ],
  [
    ['O PR4 dá para carrinhos de bebé?', 'Is PR4 suitable for strollers?', 'PR4 适合推婴儿车吗？'],
    ['A subida em terra e o desnível tornam o circuito pouco prático. Escolha a praça e o jardim do percurso 4.', 'The dirt tracks and elevation gain make the circuit impractical. Choose the square and garden on route 4.', '土路和较大的爬升让推车很吃力。建议选 4 线的广场和花园。'],
  ],
  [
    ['Vale a pena ir às Fontes com pouco caudal?', 'Is Fontes worth visiting when the spring runs low?', '泉水少时还值得去 Fontes 吗？'],
    ['Sim, se gostar de aldeias ou das vistas do alto. Se o objetivo for fotografar água, prefira as pontes do percurso 3.', 'Yes for village streets or hilltop views. If water photography is your priority, choose the bridges on route 3.', '看村巷或登高望远仍值得去。想拍水景，优先选 3 线沿途的河桥。'],
  ],
];
