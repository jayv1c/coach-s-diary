const TIMES = [
  'Arsenal',
  'Aston Villa',
  'Bournemouth',
  'Brentford',
  'Brighton',
  'Burnley',
  'Chelsea',
  'Crystal Palace',
  'Everton',
  'Fulham',
  'Leeds United',
  'Leicester City',
  'Liverpool',
  'Luton Town',
  'Manchester City',
  'Manchester United',
  'Newcastle United',
  'Norwich City',
  'Nottingham Forest',
  'Sheffield United',
  'Southampton',
  'Tottenham',
  'Watford',
  'West Ham',
  'Wolves',
  'West Bromwich Albion',
  'Ipswich Town',
  'Sunderland',
  'Birmingham City',
  'Blackburn Rovers',
  'Bristol City',
  'Cardiff City',
  'Coventry City',
  'Derby County',
  'Huddersfield Town',
  'Hull City',
  'Middlesbrough',
  'Millwall',
  'Peterborough United',
  'Plymouth Argyle',
  'Preston North End',
  'Queens Park Rangers',
  'Reading',
  'Rotherham United',
  'Sheffield Wednesday',
  'Stoke City',
  'Swansea City',
  'Wigan Athletic',
  'Barnsley',
  'Blackpool',
  'Bolton Wanderers',
  'Oxford United',
  'Portsmouth',
  'Lincoln City',
  'Charlton Athletic',
  'Wrexham',
  'Alavés',
  'Almería',
  'Athletic Club',
  'Atlético de Madrid',
  'Barcelona',
  'Cádiz',
  'Celta de Vigo',
  'Elche',
  'Espanyol',
  'Getafe',
  'Girona',
  'Granada',
  'Las Palmas',
  'Levante',
  'Mallorca',
  'Osasuna',
  'Rayo Vallecano',
  'Real Betis',
  'Real Madrid',
  'Real Sociedad',
  'Sevilla',
  'Valencia',
  'Villarreal',
  'Real Valladolid',
  'Leganés',
  'Oviedo',
  'Albacete',
  'Alcorcón',
  'Amorebieta',
  'Burgos',
  'Cartagena',
  'Eibar',
  'Eldense',
  'Ibiza',
  'Lugo',
  'Málaga',
  'Mirandés',
  'Racing Santander',
  'Real Zaragoza',
  'Sporting Gijón',
  'Tenerife',
  'Huesca',
  'Deportivo La Coruña',
  'Ponferradina',
  'Fuenlabrada',
  'Augsburg',
  'Bayer Leverkusen',
  'Bayern de Munique',
  'Bochum',
  'Borussia Dortmund',
  "Borussia M'gladbach",
  'Darmstadt 98',
  'Eintracht Frankfurt',
  'Freiburg',
  'Heidenheim',
  'Hertha Berlin',
  'Hoffenheim',
  'Köln',
  'Mainz 05',
  'RB Leipzig',
  'Schalke 04',
  'Stuttgart',
  'Union Berlin',
  'Werder Bremen',
  'Wolfsburg',
  'Arminia Bielefeld',
  'Greuther Fürth',
  'St. Pauli',
  'Holstein Kiel',
  'Hamburgo',
  'Hannover 96',
  'Fortuna Düsseldorf',
  'Nürnberg',
  'Karlsruher SC',
  'Hansa Rostock',
  'Paderborn',
  'Kaiserslautern',
  'Magdeburg',
  'Eintracht Braunschweig',
  'Elversberg',
  'Dynamo Dresden',
  'Jahn Regensburg',
  'Sandhausen',
  'Würzburger Kickers',
  'Atalanta',
  'Bologna',
  'Cagliari',
  'Como',
  'Empoli',
  'Fiorentina',
  'Frosinone',
  'Genoa',
  'Hellas Verona',
  'Inter de Milão',
  'Juventus',
  'Lazio',
  'Lecce',
  'Milan',
  'Monza',
  'Napoli',
  'Parma',
  'Pisa',
  'Roma',
  'Salernitana',
  'Sampdoria',
  'Sassuolo',
  'Spezia',
  'Torino',
  'Udinese',
  'Venezia',
  'Cremonese',
  'Ascoli',
  'Bari',
  'Benevento',
  'Brescia',
  'Cittadella',
  'Cosenza',
  'Modena',
  'Palermo',
  'Perugia',
  'Reggina',
  'Südtirol',
  'Ternana',
  'Catanzaro',
  'Cesena',
  'Lecco',
  'Ajaccio',
  'Angers',
  'Auxerre',
  'Brest',
  'Clermont Foot',
  'Le Havre',
  'Lens',
  'Lille',
  'Lorient',
  'Lyon',
  'Marseille',
  'Metz',
  'Monaco',
  'Montpellier',
  'Nantes',
  'Nice',
  'Paris Saint-Germain',
  'Reims',
  'Rennes',
  'Saint-Étienne',
  'Strasbourg',
  'Toulouse',
  'Troyes',
  'Bordeaux',
  'Paris FC',
  'Amiens',
  'Annecy',
  'Bastia',
  'Caen',
  'Dijon',
  'Grenoble',
  'Guingamp',
  'Laval',
  'Nîmes',
  'Niort',
  'Pau',
  'Quevilly Rouen',
  'Rodez',
  'Sochaux',
  'Valenciennes',
  'Concarneau',
  'Red Star',
  'Martigues',
  'Arouca',
  'Benfica',
  'Boavista',
  'Braga',
  'Casa Pia',
  'Chaves',
  'Estoril',
  'Famalicão',
  'Farense',
  'Gil Vicente',
  'Moreirense',
  'Portimonense',
  'Porto',
  'Rio Ave',
  'Santa Clara',
  'Sporting CP',
  'Vitória de Guimarães',
  'Vizela',
  'Marítimo',
  'Paços de Ferreira',
  'Tondela',
  'Belenenses',
  'Estrela da Amadora',
  'Nacional',
  'AVS',
  'Ajax',
  'AZ Alkmaar',
  'Cambuur',
  'Excelsior',
  'Feyenoord',
  'Fortuna Sittard',
  'Go Ahead Eagles',
  'Groningen',
  'Heerenveen',
  'Heracles',
  'NEC Nijmegen',
  'PEC Zwolle',
  'PSV',
  'RKC Waalwijk',
  'Sparta Rotterdam',
  'Twente',
  'Utrecht',
  'Vitesse',
  'Volendam',
  'Willem II',
  'Almere City',
  'NAC Breda',
  'Anderlecht',
  'Antwerp',
  'Cercle Brugge',
  'Charleroi',
  'Club Brugge',
  'Eupen',
  'Genk',
  'Gent',
  'Kortrijk',
  'Mechelen',
  'OH Leuven',
  'Oostende',
  'Seraing',
  'Standard Liège',
  'Sint-Truiden',
  'Union Saint-Gilloise',
  'Westerlo',
  'Zulte Waregem',
  'Beerschot',
  'Lommel',
  'Aberdeen',
  'Celtic',
  'Dundee',
  'Dundee United',
  'Hearts',
  'Hibernian',
  'Kilmarnock',
  'Livingston',
  'Motherwell',
  'Rangers',
  'Ross County',
  'St Johnstone',
  'St Mirren',
  'Adana Demirspor',
  'Alanyaspor',
  'Antalyaspor',
  'Ankaragücü',
  'Başakşehir',
  'Beşiktaş',
  'Fatih Karagümrük',
  'Fenerbahçe',
  'Galatasaray',
  'Gaziantep',
  'Giresunspor',
  'Hatayspor',
  'Kasımpaşa',
  'Kayserispor',
  'Konyaspor',
  'Pendikspor',
  'Rizespor',
  'Samsunspor',
  'Sivasspor',
  'Trabzonspor',
  'Istanbulspor',
  'Eyüpspor',
  'Göztepe',
  'Bodrum FK',
  'Shakhtar Donetsk',
  'Dynamo Kyiv',
  'Dinamo Zagreb',
  'Hajduk Split',
  'Estrela Vermelha',
  'Partizan',
  'Viktoria Plzeň',
  'Slavia Praga',
  'Sparta Praga',
  'Legia Varsóvia',
  'Lech Poznań',
  'Rapid Viena',
  'Red Bull Salzburg',
  'Sturm Graz',
  'Basel',
  'Young Boys',
  'Servette',
  'Zürich',
  'Ferencváros',
  'FCSB',
  'CFR Cluj',
  'Olympiacos',
  'PAOK',
  'AEK Atenas',
  'Panathinaikos',
  'Maccabi Tel Aviv',
  'Sheriff Tiraspol',
  'Qarabağ',
  'Copenhague',
  'Midtjylland',
  'Brøndby',
  'Malmö',
  'AIK',
  'Djurgården',
  'Häcken',
  'Rosenborg',
  'Molde',
  'Bodø/Glimt',
  'Brann',
  'HJK Helsinki',
  'Athletico Paranaense',
  'Atlético Mineiro',
  'Bahia',
  'Botafogo',
  'Bragantino',
  'Corinthians',
  'Coritiba',
  'Criciúma',
  'Cruzeiro',
  'Cuiabá',
  'Flamengo',
  'Fluminense',
  'Fortaleza',
  'Goiás',
  'Grêmio',
  'Internacional',
  'Juventude',
  'Palmeiras',
  'Santos',
  'São Paulo',
  'Vasco da Gama',
  'Vitória',
  'América Mineiro',
  'Ceará',
  'Sport',
  'Mirassol',
  'Ituano',
  'Avaí',
  'Botafogo-SP',
  'Brusque',
  'Chapecoense',
  'CRB',
  'Guarani',
  'Novorizontino',
  'Operário-PR',
  'Paysandu',
  'Ponte Preta',
  'Sampaio Corrêa',
  'Tombense',
  'Vila Nova',
  'Londrina',
  'Náutico',
  'Atlético Goianiense',
  'Amazonas',
  'Argentinos Juniors',
  'Atlético Tucumán',
  'Banfield',
  'Barracas Central',
  'Belgrano',
  'Boca Juniors',
  'Central Córdoba',
  'Colón',
  'Defensa y Justicia',
  'Estudiantes',
  'Gimnasia La Plata',
  'Godoy Cruz',
  'Huracán',
  'Independiente',
  'Instituto',
  'Lanús',
  "Newell's Old Boys",
  'Platense',
  'Racing Club',
  'River Plate',
  'Rosario Central',
  'San Lorenzo',
  'Sarmiento',
  'Talleres',
  'Tigre',
  'Unión',
  'Vélez Sarsfield',
  'Riestra',
  'Aldosivi',
  'Patronato',
  'Atlético Nacional',
  'Millonarios',
  'América de Cali',
  'Junior',
  'Deportivo Cali',
  'Independiente Santa Fe',
  'Colo-Colo',
  'Universidad de Chile',
  'Universidad Católica',
  'Peñarol',
  'Nacional (URU)',
  'Olimpia',
  'Cerro Porteño',
  'Barcelona SC',
  'LDU Quito',
  'Independiente del Valle',
  'Alianza Lima',
  'Universitario',
  'Sporting Cristal',
  'Bolívar',
  'The Strongest',
  'Caracas FC',
  'Atlanta United',
  'Austin FC',
  'CF Montréal',
  'Charlotte FC',
  'Chicago Fire',
  'FC Cincinnati',
  'Colorado Rapids',
  'Columbus Crew',
  'FC Dallas',
  'D.C. United',
  'Houston Dynamo',
  'Inter Miami',
  'LA Galaxy',
  'Los Angeles FC',
  'Minnesota United',
  'Nashville SC',
  'New England Revolution',
  'New York City FC',
  'New York Red Bulls',
  'Orlando City',
  'Philadelphia Union',
  'Portland Timbers',
  'Real Salt Lake',
  'San Diego FC',
  'San Jose Earthquakes',
  'Seattle Sounders',
  'Sporting Kansas City',
  'St. Louis City',
  'Toronto FC',
  'Vancouver Whitecaps',
  'América',
  'Atlas',
  'Atlético San Luis',
  'Cruz Azul',
  'Guadalajara (Chivas)',
  'Juárez',
  'León',
  'Mazatlán',
  'Monterrey',
  'Necaxa',
  'Pachuca',
  'Puebla',
  'Pumas UNAM',
  'Querétaro',
  'Santos Laguna',
  'Tigres UANL',
  'Tijuana',
  'Toluca',
  'Al-Ahli',
  'Al-Ettifaq',
  'Al-Fateh',
  'Al-Fayha',
  'Al-Hilal',
  'Al-Ittihad',
  'Al-Khaleej',
  'Al-Nassr',
  'Al-Raed',
  'Al-Riyadh',
  'Al-Shabab',
  'Al-Taawoun',
  'Al-Tai',
  'Al-Okhdood',
  'Al-Wehda',
  'Damac',
  'Abha',
  'Al-Hazem',
  'Melbourne City',
  'Melbourne Victory',
  'Sydney FC',
  'Western Sydney Wanderers',
  'Central Coast Mariners',
  'Adelaide United',
  'Brisbane Roar',
  'Newcastle Jets',
  'Wellington Phoenix',
  'Macarthur FC',
  'Western United',
  'Perth Glory',
  'Yokohama F. Marinos',
  'Kawasaki Frontale',
  'Vissel Kobe',
  'Urawa Reds',
  'Kashima Antlers',
  'Gamba Osaka',
  'Cerezo Osaka',
  'FC Tokyo',
  'Jeonbuk Motors',
  'Ulsan HD',
  'Pohang Steelers',
  'Shanghai Port',
  'Shandong Taishan',
  'Beijing Guoan',
  'Shamrock Rovers',
  'Bohemians',
  'Derry City',
  'Shelbourne',
  'Dundalk',
  'Sligo Rovers',
  'Cliftonville',
  'Linfield',
  'Glentoran',
  'Seleção Brasileira',
  'Seleção Argentina',
  'Seleção Francesa',
  'Seleção Inglesa',
  'Seleção Alemã',
  'Seleção Espanhola',
  'Seleção Italiana',
  'Seleção Portuguesa',
  'Seleção Holandesa',
  'Seleção Belga',
  'Seleção Croata',
  'Seleção Uruguaia',
  'Seleção Colombiana',
  'Seleção Mexicana',
  'Seleção Americana',
  'Seleção Japonesa',
  'Seleção Sul-Coreana',
  'Seleção Marroquina',
  'Seleção Senegalesa',
  'Seleção Suíça',
  'Seleção Dinamarquesa',
  'Seleção Sueca',
  'Seleção Norueguesa',
  'Seleção Polonesa',
  'Seleção Chilena',
  'Seleção Equatoriana',
  'Seleção Peruana',
  'Seleção Paraguaia',
];
const COMPS = [
  'Liga nacional',
  'Premier League',
  'Championship',
  'League One',
  'League Two',
  'FA Cup',
  'EFL Cup (Carabao Cup)',
  'Community Shield',
  'La Liga',
  'La Liga 2',
  'Copa del Rey',
  'Supercopa de España',
  'Bundesliga',
  '2. Bundesliga',
  'DFB-Pokal',
  'Supercopa da Alemanha',
  'Serie A',
  'Serie B',
  'Coppa Italia',
  'Supercoppa Italiana',
  'Ligue 1',
  'Ligue 2',
  'Coupe de France',
  'Trophée des Champions',
  'Liga Portugal',
  'Taça de Portugal',
  'Taça da Liga',
  'Supertaça Cândido de Oliveira',
  'Eredivisie',
  'KNVB Beker',
  'Johan Cruyff Shield',
  'Pro League (Bélgica)',
  'Scottish Premiership',
  'Scottish Cup',
  'Süper Lig',
  'Brasileirão Série A',
  'Brasileirão Série B',
  'Copa do Brasil',
  'Supercopa do Brasil',
  'Campeonato Paulista',
  'Campeonato Carioca',
  'Campeonato Mineiro',
  'Campeonato Gaúcho',
  'Liga Profesional (Argentina)',
  'Copa Argentina',
  'MLS',
  'MLS Cup',
  'US Open Cup',
  'Liga MX',
  'Saudi Pro League',
  'A-League',
  'K League 1',
  'J1 League',
  'Super League chinesa',
  'UEFA Champions League',
  'UEFA Europa League',
  'UEFA Conference League',
  'UEFA Champions League (formato antigo)',
  'UEFA Europa League (formato antigo)',
  'UEFA Conference League (formato antigo)',
  'Supercopa da UEFA',
  'Copa Libertadores',
  'Copa Sul-Americana',
  'Recopa Sul-Americana',
  'Mundial de Clubes da FIFA',
  'Copa Intercontinental',
  'Amistoso',
  'Amistoso de pré-temporada',
  'Torneio de pré-temporada',
  'Copa do Mundo',
  'Eurocopa',
  'Copa América',
  'Copa Africana de Nações',
  'Copa da Ásia',
  'Liga das Nações da UEFA',
  'Eliminatórias',
  'Olimpíadas',
];
const opt = (a) => a.map((t) => '<option value="' + t.replace(/"/g, '&quot;') + '">').join('');
document.getElementById('dl-times').innerHTML = opt(TIMES);
document.getElementById('dl-comps').innerHTML = opt(COMPS);

const APP_VERSION = '1.78.0';
const KEY = 'carreira-tecnico-v1';
function appLanguage() {
  return 'pt';
}
const ns = () => ({ m: [], p: [], t: [], res: [], aw: [], champs: [], news: [], obs: '' });
const sLabel = (y, t) => (t === 'br' ? String(y) : y + '/' + String((y + 1) % 100).padStart(2, '0'));
const sT = () => (S && S.tipo === 'br' ? 'br' : 'eu');
const yClamp = (y) => {
  y = parseInt(y, 10);
  return y >= 1000 && y <= 9999 ? y : 0;
};
const sYr = (q) => {
  const m = String(q || '').match(/^(\d{4})/);
  return m ? +m[1] : 0;
};
const sNorm = (v, t) => {
  const m = String(v == null ? '' : v)
    .trim()
    .match(/^(\d{4})(?:\/\d{2})?$/);
  const y = m ? yClamp(m[1]) : 0;
  return y ? sLabel(y, t || sT()) : '';
};
function fresh(club, o) {
  o = o || {};
  const t = o.tipo === 'br' ? 'br' : 'eu',
    q = sLabel(o.y || 2026, t),
    r = { club, budget: 50, cur: q, order: [q], data: { [q]: ns() } };
  if (t === 'br') r.tipo = 'br';
  return r;
}
let S = fresh('Meu clube', { y: 2021 });
function mig(o) {
  if (!(o.matches || o.players || o.transfers || o.seasons)) return o;
  const n = {
    club: o.club || 'Meu clube',
    budget: o.budget || 0,
    cur: o.season || '2026/27',
    order: [],
    data: {},
  };
  const g = (s) => {
    if (!n.data[s]) {
      n.data[s] = ns();
      n.order.push(s);
    }
    return n.data[s];
  };
  g(n.cur);
  (o.matches || []).forEach((x) =>
    g(x.s).m.push({ d: x.d, date: x.date || x.d || '', adv: x.adv, loc: x.loc, gp: x.gp, gc: x.gc, c: x.c }),
  );
  (o.transfers || []).forEach((x) => g(x.s).t.push({ tipo: x.tipo, j: x.j, cl: x.cl, v: x.v }));
  (o.players || []).forEach((p) => g(n.cur).p.push(p));
  (o.seasons || []).forEach((x) => {
    const d = g(x.s);
    d.pos = x.pos;
    d.tit = x.tit;
    d.obs = x.obs;
  });
  return n;
}
let IX = { cur: 'c1', list: [{ id: 'c1', name: 'Meu clube' }] };
try {
  const r = localStorage.getItem('carreiras-v1');
  if (r) IX = JSON.parse(r);
} catch (e) {}
const keyOf = (id) => (id === 'c1' ? KEY : 'carreira-' + id);
const saveIx = () => {
  try {
    localStorage.setItem('carreiras-v1', JSON.stringify(IX));
  } catch (e) {}
};
let UNDO = null,
  undoT = null,
  openT = null,
  sub = {};
function syncName() {
  const c = IX.list.find((x) => x.id === IX.cur);
  if (c) {
    c.name = S.club || 'Carreira';
    saveIx();
  }
}
var BROKEN = false;
function loadCur() {
  BROKEN = false;
  S = fresh('Meu clube', { y: 2021 });
  try {
    const r = localStorage.getItem(keyOf(IX.cur));
    if (r) S = mig(JSON.parse(r));
    fix();
  } catch (e) {
    BROKEN = true;
    S = fresh('Meu clube', { y: 2021 });
  }
  fix();
  if (!BROKEN) syncName();
}
const nk = () => {
  let n = Math.max(1000, Number(S.nk) || 0);
  (S.order || []).forEach((s) =>
    (S.data[s]?.p || []).forEach((p) => {
      const k = Number(p.k);
      if (Number.isSafeInteger(k)) n = Math.max(n, k);
    }),
  );
  S.nk = n + 1;
  return S.nk;
};
function fix() {
  S.order.forEach((s) => {
    const d = S.data[s];
    d.m = d.m || [];
    d.m.forEach((m) => {
      if (!m.date && /^\d{4}-\d{2}-\d{2}$/.test(m.d || '')) m.date = m.d;
    });
    d.res = d.res || [];
    d.aw = d.aw || [];
    d.champs = Array.isArray(d.champs) ? d.champs : [];
    d.news = Array.isArray(d.news) ? d.news : [];
    if (d.pos) {
      d.res.push({ c: 'Liga nacional', r: d.pos });
      d.pos = '';
    }
    if (d.tit) {
      d.res.push({ c: d.tit, r: 'Campeão' });
      d.tit = '';
    }
    d.p.forEach((p) => {
      if (!p.k) p.k = nk();
      if (READY && d.pc && d.pc[p.k]) {
        const q = compAuto(p, d);
        Object.entries(d.pc[p.k]).forEach(([c, v]) => {
          if (v.d) return;
          const a = q[c] || { j: 0, g: 0, a: 0 };
          d.pc[p.k][c] = { j: (+v.j || 0) - a.j, g: (+v.g || 0) - a.g, a: (+v.a || 0) - a.a, d: 1 };
        });
      }
      if (p.ovr) {
        const a = auto(p, d),
          b = {};
        ['j', 'g', 'a', 'y', 'r'].forEach((f) => {
          if (p.ovr[f] != null && p.ovr[f] - a[f]) b[f] = p.ovr[f] - a[f];
        });
        if (p.ovr.n != null) b.n = p.ovr.n;
        if (Object.keys(b).length) p.base = b;
        delete p.ovr;
      }
    });
  });
  S.order.sort();
}
loadCur();
function goSeason(s) {
  if (s === '__ren') {
    render();
    seasonEdit();
    return;
  }
  if (s === '__add') {
    render();
    seasonAdd();
    return;
  }
  if (!S.data[s]) {
    S.data[s] = ns();
    S.order.push(s);
    S.order.sort();
  }
  S.cur = s;
  draft = {};
  BANCO = [];
  RSM = {};
  editK = null;
  save();
  render();
}
const persist = () => {
  if (BROKEN) return false;
  try {
    const clone = Object.assign({}, S, { img: {} });
    localStorage.setItem(keyOf(IX.cur), JSON.stringify(clone));
    if (bkm.startsWith('Falha ao salvar')) bkm = '';
    return true;
  } catch (e) {
    bkm = 'Falha ao salvar neste aparelho: ' + ((e && e.message) || 'armazenamento cheio');
    if (document.getElementById('app')) setTimeout(render, 0);
    return false;
  }
};
const save = () => {
  RKC = null;
  S.ts = Date.now();
  try {
    reconcileNews();
  } catch (e) {}
  cloudMark();
  return persist();
};
const jq = (t) =>
  esc(
    String(t == null ? '' : t)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/[\r\n]/g, ' '),
  );
const esc = (t) =>
  String(t == null ? '' : t).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
// Base de clubes compartilhada: declarada aqui para existir antes de qualquer função que a use.
const CLUB_DB_KEY = 'diario-club-database-v1';
let CLUB_DB = { clubs: [], images: {} };
try {
  const raw = localStorage.getItem(CLUB_DB_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    CLUB_DB = {
      clubs: Array.isArray(parsed.clubs) ? parsed.clubs : [],
      images: parsed.images && typeof parsed.images === 'object' ? parsed.images : {},
      off: Array.isArray(parsed.off) ? parsed.off : [],
    };
  }
} catch (e) {}
function saveClubDb() {
  try {
    CLUB_DB.ts = Date.now();
    const light = { clubs: Array.isArray(CLUB_DB.clubs) ? CLUB_DB.clubs : [], images: {}, off: CLUB_DB.off || [], ts: CLUB_DB.ts };
    localStorage.setItem(CLUB_DB_KEY, JSON.stringify(light));
  } catch (e) {
    console.warn('Falha leve ao salvar base de clubes:', e);
  }
}

const num = (v) => {
  let s = String(v == null ? '' : v)
    .trim()
    .replace(/[^\d.,\-]/g, '');
  if (!s) return 0;
  const c = s.lastIndexOf(','),
    p = s.lastIndexOf('.');
  if (c >= 0 && p >= 0) {
    s = c > p ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  } else if (c >= 0) {
    s = (s.match(/,/g) || []).length > 1 ? s.replace(/,/g, '') : s.replace(',', '.');
  } else if ((s.match(/\./g) || []).length > 1) {
    s = s.replace(/\./g, '');
  }
  return Number(s) || 0;
};
const fm = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const D = () => S.data[S.cur];
let tab = 'home';

function recM(d) {
  let v = 0,
    e = 0,
    l = 0,
    gp = 0,
    gc = 0;
  d.m.forEach((x) => {
    gp += x.gp;
    gc += x.gc;
    x.gp > x.gc ? v++ : x.gp < x.gc ? l++ : e++;
  });
  return { v, e, l, gp, gc };
}
function rec(d) {
  const m = recM(d),
    b = d.tb || {},
    z = (n) => Math.max(0, n);
  const r = {
    v: z(m.v + (b.v || 0)),
    e: z(m.e + (b.e || 0)),
    l: z(m.l + (b.d || 0)),
    gp: z(m.gp + (b.gf || 0)),
    gc: z(m.gc + (b.gs || 0)),
  };
  r.j = b.j != null ? z(d.m.length + b.j) : r.v + r.e + r.l;
  return r;
}
const sg = (t) => (t.tipo === 'venda' || t.tipo === 'empout' ? 1 : -1);
const net = (d) => d.t.reduce((a, t) => a + sg(t) * t.v, 0);
function cashBefore() {
  let c = S.budget;
  for (const s of S.order) {
    if (s === S.cur) break;
    c += net(S.data[s]);
  }
  return c;
}

function head() {
  const r = rec(D()),
    cash = cashBefore() + net(D());
  const it = (l, t, val) => `<div><dt title="${t}">${l}</dt><dd>${val}</dd></div>`;
  return `<header class="board" style="${hdrStyle()}"><span class="crest-bg" aria-hidden="true">${avMe()}</span><div class="wrap"><div class="ident"><button type="button" class="menu-btn" aria-label="Menu inicial" title="Menu inicial" data-action="run" data-on="click" data-fn="openMenu">☰</button>
  <span class="head-club-avatar" title="Escudo do clube">${avMe()}</span><strong class="club-name">${esc(S.club)}</strong>
  ${S.order.length > 1 ? `<span class="season-pick"><span class="season-label sl-pill">${esc(S.cur)} ▾</span><select aria-label="Temporada" data-action="run" data-on="change" data-fn="goSeason" data-val="1">${seasonOpts()}</select></span>` : `<button type="button" class="season-label" data-action="run" data-on="click" data-fn="seasonEdit" title="Corrigir a temporada">${esc(S.cur)} ▾</button>`}</div>
  </div></header>`;
}

let RSM = {},
  BANCO = [],
  draft = {},
  editK = null,
  openM = null,
  bkm = '',
  bkOpen = false,
  fo = {},
  so = {},
  fsec = {},
  fg = {};
const POSD = [
  ['GOL', 'Goleiro'],
  ['ZAG', 'Zagueiro'],
  ['LD', 'Lateral direito'],
  ['LE', 'Lateral esquerdo'],
  ['ALD', 'Ala direito'],
  ['ALE', 'Ala esquerdo'],
  ['VOL', 'Volante'],
  ['MC', 'Meia central'],
  ['MD', 'Meia direita'],
  ['ME', 'Meia esquerda'],
  ['MEI', 'Meia ofensivo'],
  ['PD', 'Ponta direita'],
  ['PE', 'Ponta esquerda'],
  ['SA', 'Segundo atacante'],
  ['CA', 'Centroavante'],
];
const POS = POSD.map((x) => x[0]);
const SECT_N = { GOL: 'Goleiro', DEF: 'Defesa', MEI: 'Meio-campo', ATQ: 'Ataque' };
const SECT = {
  GOL: 'GOL',
  ZAG: 'DEF',
  LD: 'DEF',
  LE: 'DEF',
  ALD: 'DEF',
  ALE: 'DEF',
  VOL: 'MEI',
  MC: 'MEI',
  MD: 'MEI',
  ME: 'MEI',
  MEI: 'MEI',
  PD: 'ATQ',
  PE: 'ATQ',
  SA: 'ATQ',
  CA: 'ATQ',
  LAT: 'DEF',
  PON: 'ATQ',
  ATA: 'ATQ',
};
const sectorOf = (x) => SECT[x] || 'MEI';
const posBadge = (x) =>
  `<span class="pb s-${sectorOf(x)}" title="${esc((POSD.find((y) => y[0] === x) || [0, x || ''])[1])}">${esc(x || '–')}</span>`;
const posIx = (p) => {
  const m = { LAT: 'LD', PON: 'PD', ATA: 'CA' },
    x = POS.indexOf(m[p.pos] || p.pos);
  return x < 0 ? 99 : x;
};
const posOpts = (cur, en) =>
  (cur && !POS.includes(cur) ? `<option selected>${esc(cur)}</option>` : '') +
  ['GOL', 'DEF', 'MEI', 'ATQ']
    .map(
      (s) =>
        `<optgroup label="${SECT_N[s]}">${POSD.filter(([c]) => sectorOf(c) === s)
          .map(
            ([c, n]) =>
              `<option value="${c}" ${c === cur ? 'selected' : ''}>${c}${en && POSEN[c] ? ' (' + POSEN[c] + ')' : ''} – ${n}</option>`,
          )
          .join('')}</optgroup>`,
    )
    .join('');
const L = (n) => Array.from({ length: n }, (_, i) => 'Rodada ' + (i + 1));
const G = (n, t) => Array.from({ length: n }, (_, i) => t + ' – jogo ' + (i + 1));
const T = (...n) => n.flatMap((x) => [x + ' – ida', x + ' – volta']);
const RULES = {};
const cp = (n, r, f) => {
  RULES[n] = [r, f];
};
const lg = (n, k, ex = [], r) => cp(n, r || `Pontos corridos, ${k} rodadas`, [...L(k), ...ex]);
const one = ['Final (jogo único)'],
  KO = ['Oitavas de final', 'Quartas de final', 'Semifinal', 'Final'];
lg('Liga nacional', 38, [], 'Pontos corridos (a quantidade de rodadas varia por liga)');
[
  ['Premier League', 38],
  ['La Liga', 38],
  ['Bundesliga', 34],
  ['Serie A', 38],
  ['Ligue 1', 34],
  ['Eredivisie', 34],
  ['Liga Portugal', 34],
  ['Süper Lig', 34],
  ['Brasileirão Série A', 38],
  ['Brasileirão Série B', 38],
  ['Championship', 46],
  ['League One', 46],
  ['League Two', 46],
  ['La Liga 2', 42],
  ['2. Bundesliga', 34],
  ['Serie B', 38],
  ['Ligue 2', 34],
  ['Saudi Pro League', 34],
  ['J1 League', 38],
  ['Super League chinesa', 30],
].forEach(([n, k]) => lg(n, k));
lg('Scottish Premiership', 33, G(5, 'Fase final'), '33 rodadas e depois divisão em dois grupos (5 rodadas)');
lg('K League 1', 33, G(5, 'Fase final'), '33 rodadas e depois divisão em dois grupos (5 rodadas)');
lg('Pro League (Bélgica)', 30, G(10, 'Playoffs'), '30 rodadas e depois playoffs (formato varia por ano)');
lg('A-League', 26, ['Finais – semifinal', 'Grande final'], '26 rodadas e finais');
lg('Liga Profesional (Argentina)', 30, KO, 'Formato varia por ano: fase de zonas e mata-mata');
lg(
  'MLS',
  34,
  [
    'Playoffs – wild card',
    'Playoffs – 1ª rodada (melhor de 3)',
    'Playoffs – semifinal de conferência',
    'Playoffs – final de conferência',
  ],
  '34 rodadas e playoffs',
);
cp('MLS Cup', 'Final em jogo único', one);
lg(
  'Liga MX',
  17,
  ['Repescagem', ...T('Quartas de final'), ...T('Semifinal'), ...T('Final')],
  'Torneio curto: 17 rodadas e liguilla (mata-mata)',
);
['Campeonato Paulista', 'Campeonato Carioca', 'Campeonato Mineiro', 'Campeonato Gaúcho'].forEach((n) =>
  lg(
    n,
    12,
    ['Quartas de final', ...T('Semifinal'), ...T('Final')],
    'Fase de pontos corridos e mata-mata (formato varia por ano)',
  ),
);
cp('FA Cup', 'Mata-mata em jogo único', [
  '1ª rodada',
  '2ª rodada',
  '3ª rodada',
  '4ª rodada',
  '5ª rodada',
  'Quartas de final',
  'Semifinal',
  'Final',
]);
cp('EFL Cup (Carabao Cup)', 'Mata-mata; semifinal ida e volta', [
  '1ª rodada',
  '2ª rodada',
  '3ª rodada',
  '4ª rodada',
  'Quartas de final',
  ...T('Semifinal'),
  'Final',
]);
cp('Copa del Rey', 'Mata-mata; semifinal ida e volta', [
  '1ª rodada',
  '2ª rodada',
  '16-avos de final',
  'Oitavas de final',
  'Quartas de final',
  ...T('Semifinal'),
  'Final',
]);
cp('DFB-Pokal', 'Mata-mata em jogo único', [
  '1ª rodada',
  '2ª rodada',
  'Oitavas de final',
  'Quartas de final',
  'Semifinal',
  'Final',
]);
cp('Coppa Italia', 'Mata-mata; semifinal ida e volta', [
  'Fase preliminar',
  '1º turno',
  '2º turno',
  '16-avos de final',
  'Oitavas de final',
  'Quartas de final',
  ...T('Semifinal'),
  'Final',
]);
cp('Coupe de France', 'Mata-mata em jogo único', [
  'Fases preliminares',
  '64-avos de final',
  '32-avos de final',
  'Oitavas de final',
  'Quartas de final',
  'Semifinal',
  'Final',
]);
cp('Taça de Portugal', 'Mata-mata; semifinal ida e volta', [
  'Eliminatórias',
  '16-avos de final',
  'Oitavas de final',
  'Quartas de final',
  ...T('Semifinal'),
  'Final',
]);
cp('Taça da Liga', 'Fase de grupos e mata-mata', [...G(3, 'Fase de grupos'), 'Semifinal', 'Final']);
cp('KNVB Beker', 'Mata-mata em jogo único', [
  '1ª rodada',
  '2ª rodada',
  'Oitavas de final',
  'Quartas de final',
  'Semifinal',
  'Final',
]);
cp('Scottish Cup', 'Mata-mata em jogo único', [
  '3ª rodada',
  '4ª rodada',
  '5ª rodada',
  'Quartas de final',
  'Semifinal',
  'Final',
]);
cp('Copa Argentina', 'Mata-mata em jogo único', ['1ª fase', '2ª fase', ...KO]);
cp('US Open Cup', 'Mata-mata em jogo único', ['Rodadas iniciais', ...KO]);
cp('Copa do Brasil', '2026: 9 fases. Jogo único da 1ª à 4ª, ida e volta da 5ª à semifinal, final única', [
  '1ª fase',
  '2ª fase',
  '3ª fase',
  '4ª fase',
  ...T('5ª fase'),
  ...T('Oitavas de final'),
  ...T('Quartas de final'),
  ...T('Semifinal'),
  'Final',
]);
[
  'Community Shield',
  'Supercopa do Brasil',
  'Trophée des Champions',
  'Supertaça Cândido de Oliveira',
  'Johan Cruyff Shield',
  'Supercopa da Alemanha',
  'Supercopa da UEFA',
].forEach((n) => cp(n, 'Supercopa em jogo único', one));
['Supercopa de España', 'Supercoppa Italiana'].forEach((n) =>
  cp(n, 'Torneio curto: semifinal e final', ['Semifinal', 'Final']),
);
const KOU = [...T('Playoff'), ...T('Oitavas de final'), ...T('Quartas de final'), ...T('Semifinal'), 'Final'];
cp(
  'UEFA Champions League',
  'Fase de liga: 36 times, 8 jogos. 1º–8º vão direto às oitavas; 9º–24º disputam playoff. Mata-mata ida e volta e final única',
  [...G(8, 'Fase de liga'), ...KOU],
);
cp(
  'UEFA Europa League',
  'Fase de liga: 36 times, 8 jogos. 1º–8º vão direto às oitavas; 9º–24º disputam playoff. Mata-mata ida e volta e final única',
  [...G(8, 'Fase de liga'), ...KOU],
);
cp(
  'UEFA Conference League',
  'Fase de liga: 36 times, 6 jogos. 1º–8º vão direto às oitavas; 9º–24º disputam playoff. Mata-mata ida e volta e final única',
  [...G(6, 'Fase de liga'), ...KOU],
);
const KOA = [...T('Oitavas de final'), ...T('Quartas de final'), ...T('Semifinal'), 'Final'];
cp(
  'UEFA Champions League (formato antigo)',
  'Até 2023/24: 8 grupos de 4 (6 jogos); 1º e 2º avançam diretamente às oitavas, sem playoff próprio; 3º vai aos playoffs da Europa League',
  [...G(6, 'Fase de grupos'), ...KOA],
);
cp(
  'UEFA Europa League (formato antigo)',
  'Até 2023/24: 8 grupos de 4 (6 jogos); 1º vai direto às oitavas, 2º disputa o playoff da Europa League e 3º vai ao playoff da Conference League',
  [...G(6, 'Fase de grupos'), ...T('Playoff'), ...KOA],
);
cp(
  'UEFA Conference League (formato antigo)',
  '2021/22 a 2023/24: 8 grupos de 4 (6 jogos); 1º vai direto às oitavas e 2º disputa o playoff da Conference League',
  [...G(6, 'Fase de grupos'), ...T('Playoff'), ...KOA],
);
const OLD_CL = 'UEFA Champions League (formato antigo)',
  OLD_EL = 'UEFA Europa League (formato antigo)',
  OLD_CONF = 'UEFA Conference League (formato antigo)';
const OLD_EURO = new Set([OLD_CL, OLD_EL, OLD_CONF]);
function oldEuroRecord(c, d = D()) {
  return d.res.find((r) => r.c === c) || null;
}
function setGroupPlace(c, value) {
  const d = D();
  let r = d.res.find((x) => x.c === c);
  if (!r) {
    r = { c, r: '' };
    d.res.push(r);
  }
  r.groupPlace = value ? +value : null;
  const lower = c === OLD_CL ? OLD_EL : c === OLD_EL ? OLD_CONF : '';
  if (lower) {
    const dep = d.res.find((x) => x.c === lower);
    if (dep && dep.inheritedFrom === c) delete dep.inheritedFrom;
    if (+value === 3) {
      const next = dep || { c: lower, r: '' };
      next.inheritedFrom = c;
      next.groupPlace = null;
      if (!dep) d.res.push(next);
    }
  }
  save();
  render();
}
function oldEuroRoute(c, place, inheritedFrom) {
  const p = +place;
  if (c === OLD_CL)
    return p === 1
      ? '1º lugar: avança diretamente às oitavas.'
      : p === 2
        ? '2º lugar: avança diretamente às oitavas.'
        : p === 3
          ? '3º lugar: passa aos playoffs da Europa League.'
          : p === 4
            ? '4º lugar: encerra a participação europeia.'
            : 'Informe a posição no grupo para definir a próxima fase.';
  if (c === OLD_EL)
    return p === 1
      ? '1º lugar: avança diretamente às oitavas.'
      : p === 2
        ? '2º lugar: disputa os playoffs da Europa League.'
        : p === 3
          ? '3º lugar: passa aos playoffs da Conference League.'
          : p === 4
            ? '4º lugar: encerra a participação europeia.'
            : inheritedFrom === OLD_CL
              ? 'Vindo em 3º da Champions: disputa os playoffs da Europa League.'
              : 'Informe a posição no grupo para definir a próxima fase.';
  return p === 1
    ? '1º lugar: avança diretamente às oitavas.'
    : p === 2
      ? '2º lugar: disputa os playoffs da Conference League.'
      : p === 3
        ? '3º lugar: encerra a participação europeia.'
        : p === 4
          ? '4º lugar: encerra a participação europeia.'
          : inheritedFrom === OLD_EL
            ? 'Vindo em 3º da Europa League: disputa os playoffs da Conference League.'
            : 'Informe a posição no grupo para definir a próxima fase.';
}
function stagesFor(c, all) {
  if (!OLD_EURO.has(c)) return all;
  const r = oldEuroRecord(c),
    p = +(r && r.groupPlace),
    groups = all.filter((x) => x.startsWith('Fase de grupos')),
    playoffs = all.filter((x) => x.startsWith('Playoff')),
    knockout = all.filter((x) => /^(Oitavas|Quartas|Semifinal|Final)/.test(x));
  const inherited = !!(r && r.inheritedFrom);
  if (inherited) return [...playoffs, ...knockout];
  if (c === OLD_CL) return p === 1 || p === 2 ? [...groups, ...knockout] : groups;
  const canPlayoff = p === 2 || inherited;
  const canAdvance = p === 1 || p === 2 || inherited;
  return [...groups, ...(canPlayoff ? playoffs : []), ...(canAdvance ? knockout : [])];
}
cp(
  'Copa Libertadores',
  '3 fases preliminares (ida e volta), 8 grupos de 4 (6 jogos), mata-mata ida e volta até a semifinal e final única',
  [
    ...T('Fase preliminar 1'),
    ...T('Fase preliminar 2'),
    ...T('Fase preliminar 3'),
    ...G(6, 'Fase de grupos'),
    ...T('Oitavas de final'),
    ...T('Quartas de final'),
    ...T('Semifinal'),
    'Final',
  ],
);
cp(
  'Copa Sul-Americana',
  '1ª fase em jogo único, 8 grupos de 4 (6 jogos), playoff com os 3º da Libertadores, mata-mata ida e volta e final única',
  [
    '1ª fase',
    ...G(6, 'Fase de grupos'),
    ...T('Playoff'),
    ...T('Oitavas de final'),
    ...T('Quartas de final'),
    ...T('Semifinal'),
    'Final',
  ],
);
cp('Recopa Sul-Americana', 'Final em ida e volta', T('Final'));
cp('Mundial de Clubes da FIFA', 'Formato 2025: grupos com 3 jogos e mata-mata em jogo único', [
  ...G(3, 'Fase de grupos'),
  ...KO,
]);
cp('Copa Intercontinental', 'Torneio curto; ajuste conforme o jogo', [
  'Playoff inicial',
  'Semifinal',
  'Final',
]);
const FRIENDLY_STAGES = Array.from({ length: 30 }, (_, i) => 'Amistoso ' + (i + 1));
cp(
  'Amistoso',
  'Jogos amistosos numerados para permitir mais de uma partida sem repetir a fase',
  FRIENDLY_STAGES,
);
cp('Torneio de pré-temporada', 'Fase de grupos (3 jogos), semifinal e final em jogo único', [
  'Fase de grupos – jogo 1',
  'Fase de grupos – jogo 2',
  'Fase de grupos – jogo 3',
  'Semifinal',
  'Final',
]);
cp(
  'Amistoso de pré-temporada',
  'Jogos amistosos numerados para permitir mais de uma partida sem repetir a fase',
  FRIENDLY_STAGES.map((_, i) => 'Pré-temporada – amistoso ' + (i + 1)),
);
cp('Copa do Mundo', '48 seleções: grupos com 3 jogos e mata-mata a partir dos 16-avos', [
  ...G(3, 'Fase de grupos'),
  '16-avos de final',
  ...KO.slice(0, 2),
  'Semifinal',
  'Disputa do 3º lugar',
  'Final',
]);
cp('Eurocopa', 'Grupos com 3 jogos e mata-mata', [...G(3, 'Fase de grupos'), ...KO]);
['Copa América', 'Copa Africana de Nações', 'Copa da Ásia'].forEach((n) =>
  cp(n, 'Grupos com 3 jogos e mata-mata', [
    ...G(3, 'Fase de grupos'),
    ...KO.slice(n === 'Copa América' ? 1 : 0, 3),
    'Disputa do 3º lugar',
    'Final',
  ]),
);
cp('Liga das Nações da UEFA', 'Fase de liga com 6 jogos e mata-mata', [
  ...G(6, 'Fase de liga'),
  ...T('Quartas de final'),
  'Semifinal',
  'Disputa do 3º lugar',
  'Final',
]);
cp('Eliminatórias', 'Pontos corridos (Conmebol: 18 rodadas)', L(18));
cp('Olimpíadas', 'Grupos com 3 jogos e mata-mata', [
  ...G(3, 'Fase de grupos'),
  'Quartas de final',
  'Semifinal',
  'Disputa do bronze',
  'Final',
]);

// ===== Regulamentos por carreira: campos numéricos sobre a estrutura padrão =====
COMPS.forEach((c) => {
  if (!RULES[c]) RULES[c] = ['', ['Jogo único']];
});
const RULES_BASE = Object.fromEntries(Object.entries(RULES).map(([k, v]) => [k, [v[0], v[1].slice()]]));
let RULES_KEY = null,
  RG = null;
const PAIS_COMP = {
  FR: ['Ligue 1', 'Ligue 2', 'Coupe de France', 'Trophée des Champions'],
  EN: [
    'Premier League',
    'Championship',
    'League One',
    'League Two',
    'FA Cup',
    'EFL Cup (Carabao Cup)',
    'Community Shield',
  ],
  ES: ['La Liga', 'La Liga 2', 'Copa del Rey', 'Supercopa de España'],
  DE: ['Bundesliga', '2. Bundesliga', 'DFB-Pokal', 'Supercopa da Alemanha'],
  IT: ['Serie A', 'Serie B', 'Coppa Italia', 'Supercoppa Italiana'],
  PT: ['Liga Portugal', 'Taça de Portugal', 'Taça da Liga', 'Supertaça Cândido de Oliveira'],
};
const PAIS_NOME = {
  '': 'Todos (sem restrição)',
  FR: 'França',
  EN: 'Inglaterra',
  ES: 'Espanha',
  DE: 'Alemanha',
  IT: 'Itália',
  PT: 'Portugal',
};
const EURO_COMP = [
  'UEFA Champions League',
  'UEFA Europa League',
  'UEFA Conference League',
  'UEFA Champions League (formato antigo)',
  'UEFA Europa League (formato antigo)',
  'UEFA Conference League (formato antigo)',
  'Supercopa da UEFA',
  'Mundial de Clubes da FIFA',
  'Copa Intercontinental',
];
const LIGAS_RG = [
  'Ligue 1',
  'Ligue 2',
  'Premier League',
  'Championship',
  'League One',
  'League Two',
  'La Liga',
  'La Liga 2',
  'Bundesliga',
  '2. Bundesliga',
  'Serie A',
  'Serie B',
  'Liga Portugal',
];
// Vagas padrão da França no formato antigo da UEFA (temporadas 2021/22 e 2022/23); editáveis.
const QUAL_DEF = {
  'Ligue 1': {
    rb: 2,
    q: [
      '1-2 = UEFA Champions League (formato antigo): fase de grupos',
      '3 = UEFA Champions League (formato antigo): 3ª fase preliminar',
      '4 = UEFA Europa League (formato antigo): fase de grupos',
      '5 = UEFA Conference League (formato antigo): play-off',
    ],
  },
  'Coupe de France': { q: ['Campeão = UEFA Europa League (formato antigo): fase de grupos'] },
};
function paisOf() {
  if (S.pais !== undefined) return S.pais;
  for (const sn of S.order)
    for (const m of S.data[sn].m || []) for (const k in PAIS_COMP) if (PAIS_COMP[k].includes(m.c)) return k;
  return '';
}
const rgAdv = (c) => {
  const p = paisOf();
  return (
    !p ||
    (PAIS_COMP[p] || []).includes(c) ||
    EURO_COMP.includes(c) ||
    c === 'Amistoso' ||
    c === 'Amistoso de pré-temporada' ||
    c === 'Torneio de pré-temporada'
  );
};
// Mostra a vaga conquistada pela posição digitada (ex.: "2º lugar", "campeão") conforme as vagas da competição.
function qualHint(el) {
  const c = el.dataset.c,
    out = document.getElementById(el.dataset.t);
  if (!out) return;
  const e = (S.rulesEdit || {})[c] || {},
    def = (QUAL_DEF[c] || {}).q || [],
    lines = String(e.q != null ? e.q : def.join('\n'))
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean);
  const t = norm(el.value),
    pos = /campe/.test(t) ? 1 : parseInt(t.match(/\d+/) || [''], 10) || 0;
  let hit = '';
  lines.forEach((l) => {
    const m = l.match(/^(campe[aã]o|\d+)(?:\s*-\s*(\d+))?\s*=\s*(.+)$/i);
    if (!m) return;
    const a = /^campe/i.test(m[1]) ? 1 : +m[1],
      b = m[2] ? +m[2] : a;
    if (pos && pos >= a && pos <= b) hit = m[3];
  });
  out.textContent = hit ? 'Vaga: ' + hit : '';
}
function rgCountRounds(phases) {
  for (let i = 0; i < phases.length; i++)
    if (phases[i] === 'Rodada 1') {
      let n = 1;
      while (phases[i + n] === 'Rodada ' + (n + 1)) n++;
      return n;
    }
  return null;
}
function rgGameBlock(phases) {
  for (let i = 0; i < phases.length; i++) {
    const m = String(phases[i]).match(/^(.*) – jogo 1$/);
    if (!m) continue;
    let n = 1;
    while (phases[i + n] === m[1] + ' – jogo ' + (n + 1)) n++;
    return { title: m[1], count: n };
  }
  return null;
}
function rgClubCount(name, description, rounds) {
  const text = String(description || ''),
    m = text.match(/\b(\d+)\s+(?:times?|clubes?|equipes?|seleções?)\b/i);
  if (m) return +m[1];
  const g = text.match(/\b(\d+)\s+grupos?\s+de\s+(\d+)\b/i);
  if (g) return +g[1] * +g[2];
  if (
    name !== 'Liga nacional' &&
    /^Pontos corridos,\s*\d+\s+rodadas\s*$/i.test(text) &&
    rounds > 0 &&
    rounds % 2 === 0
  )
    return rounds / 2 + 1;
  return null;
}
function rgDefaults(name, description, phases) {
  const rounds = rgCountRounds(phases),
    game = rgGameBlock(phases);
  return {
    clubs: rgClubCount(name, description, rounds),
    rounds,
    games: game ? game.count : null,
    hasRounds: !OLD_EURO.has(name) && rounds != null,
    hasGames: !OLD_EURO.has(name) && !!game,
  };
}
function rgPositive(value, fallback, min, max) {
  if (value == null || value === '') return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= min && n <= max ? Math.floor(n) : fallback;
}
function rgConfig(name, saved = {}) {
  const base = RULES_BASE[name] || [String(saved.r || ''), Array.isArray(saved.f) ? saved.f : ['Jogo único']],
    source = Array.isArray(saved.f) && saved.f.length ? saved.f.slice() : base[1].slice(),
    defaults = rgDefaults(name, base[0], base[1]),
    clubsFallback = rgClubCount(name, saved.r || base[0], rgCountRounds(source)) ?? defaults.clubs,
    clubs = Object.prototype.hasOwnProperty.call(saved, 'clubs')
      ? saved.clubs == null || saved.clubs === ''
        ? null
        : rgPositive(saved.clubs, null, 2, 512)
      : clubsFallback,
    rounds = rgPositive(saved.rounds, rgCountRounds(source) ?? defaults.rounds, 1, 200),
    games = rgPositive(saved.games, rgGameBlock(source)?.count ?? defaults.games, 1, 60);
  return {
    source,
    template: base[0],
    clubs,
    rounds: OLD_EURO.has(name) ? null : rounds,
    games: OLD_EURO.has(name) ? null : games,
    hasRounds: !OLD_EURO.has(name) && rgCountRounds(source) != null,
    hasGames: !OLD_EURO.has(name) && !!rgGameBlock(source),
  };
}
function rgResize(phases, rounds, games, name) {
  const src = phases.slice();
  if (OLD_EURO.has(name)) return src;
  const out = [];
  let i = 0,
    roundDone = false,
    gameDone = false;
  while (i < src.length) {
    if (!roundDone && src[i] === 'Rodada 1') {
      let n = 1;
      while (src[i + n] === 'Rodada ' + (n + 1)) n++;
      out.push(...L(Number.isInteger(rounds) && rounds > 0 ? rounds : n));
      i += n;
      roundDone = true;
      continue;
    }
    const m = String(src[i]).match(/^(.*) – jogo 1$/);
    if (!gameDone && m) {
      let n = 1;
      while (src[i + n] === m[1] + ' – jogo ' + (n + 1)) n++;
      out.push(...G(Number.isInteger(games) && games > 0 ? games : n, m[1]));
      i += n;
      gameDone = true;
      continue;
    }
    out.push(src[i++]);
  }
  return out;
}
function rgDescription(name, template, fields) {
  let text = String(template || '').trim();
  const add = (s) => {
    if (s) text = text ? text + ' · ' + s : s;
  };
  if (fields.hasRounds && fields.rounds) {
    const re = /\b\d+\s+rodadas?\b/i;
    if (re.test(text)) text = text.replace(re, fields.rounds + ' rodadas');
    else if (/quantidade de rodadas varia por liga/i.test(text))
      text = text.replace(/a quantidade de rodadas varia por liga/i, fields.rounds + ' rodadas');
    else if (!/\b\d+\s+(?:jogos?|partidas?|fases?|turnos?)\b/i.test(text)) add(fields.rounds + ' rodadas');
  }
  if (fields.hasGames && fields.games) {
    const re = /\b\d+\s+jogos?\b/i;
    if (re.test(text)) text = text.replace(re, fields.games + ' jogos');
    else if (!/\b\d+\s+(?:rodadas?|partidas?|fases?|turnos?)\b/i.test(text))
      add(fields.games + ' jogos na fase numerada');
  }
  if (fields.clubs) {
    const re = /\b\d+\s+(times?|clubes?|equipes?|seleções?)\b/i,
      m = text.match(re);
    if (m) text = text.replace(re, fields.clubs + ' ' + m[1]);
    else {
      const g = text.match(/\b(\d+)\s+grupos?\s+de\s+(\d+)\b/i);
      if (g) {
        if (+g[1] * +g[2] !== fields.clubs) add(fields.clubs + ' clubes no total');
      } else if (
        !new RegExp('\\b' + fields.clubs + '\\s+(?:times?|clubes?|equipes?|seleções?)\\b', 'i').test(text)
      )
        add(fields.clubs + ' clubes');
    }
  }
  return text || 'Regulamento da competição';
}
function applyRules() {
  let ed = {};
  try {
    ed = (S && S.rulesEdit) || {};
  } catch (e) {}
  const key = JSON.stringify(ed);
  if (key === RULES_KEY) return;
  RULES_KEY = key;
  Object.keys(RULES).forEach((k) => delete RULES[k]);
  Object.entries(RULES_BASE).forEach(([k, v]) => {
    RULES[k] = [v[0], v[1].slice()];
  });
  const names = new Set([...Object.keys(RULES_BASE), ...Object.keys(ed)]);
  names.forEach((k) => {
    const e = ed[k] || {};
    if (RULES_BASE[k]) {
      const cfg = rgConfig(k, e),
        phases = rgResize(cfg.source, cfg.rounds, cfg.games, k);
      RULES[k] = [e.d || rgDescription(k, RULES_BASE[k][0], cfg), phases];
    } else if (Array.isArray(e.f) && e.f.length) RULES[k] = [String(e.r || ''), e.f.slice()];
  });
}
function rgOpen(c) {
  c = (c || '').trim();
  if (!RULES_BASE[c]) return;
  const saved = (S.rulesEdit || {})[c] || {},
    cfg = rgConfig(c, saved);
  RG = {
    c,
    source: cfg.source,
    template: RULES_BASE[c][0],
    clubs: cfg.clubs,
    rounds: cfg.rounds,
    games: cfg.games,
    hasRounds: cfg.hasRounds,
    hasGames: cfg.hasGames,
    edited: !!(S.rulesEdit || {})[c],
    desc: saved.d || '',
    rb: saved.rb != null ? saved.rb : ((QUAL_DEF[c] || {}).rb ?? null),
    q: saved.q != null ? saved.q : ((QUAL_DEF[c] || {}).q || []).join('\n'),
  };
  rgDraw();
}
function rgValues(form) {
  const read = (k, min, max) => {
    const x = form.elements[k];
    if (!x) return null;
    return x.value === '' ? null : rgPositive(x.value, null, min, max);
  };
  const ph = form.querySelector('[name="st"]') ? rgStagesRead(form) : null,
    rbv = form.elements.rb ? form.elements.rb.value : null;
  return {
    clubs: read('clubs', 2, 512),
    rounds: RG.hasRounds ? read('rounds', 1, 200) : null,
    games: RG.hasGames ? read('games', 1, 60) : null,
    hasRounds: RG.hasRounds,
    hasGames: RG.hasGames,
    ph: ph && ph.length ? ph : null,
    desc: form.elements.desc ? form.elements.desc.value.trim() : '',
    rb: rbv === '' || rbv == null ? null : rgPositive(rbv, null, 0, 20),
    q: form.elements.qa0 ? rgQualsRead(form) : null,
  };
}
const RG_STAGES = [
  'Fase preliminar',
  'Fase de grupos',
  '16 avos de final',
  'Oitavas de final',
  'Quartas de final',
  'Semifinal',
  'Disputa de 3º lugar',
  'Final',
];
const RG_DEST = [
  'UEFA Champions League (formato antigo): fase de grupos',
  'UEFA Champions League (formato antigo): 3ª fase preliminar',
  'UEFA Europa League (formato antigo): fase de grupos',
  'UEFA Conference League (formato antigo): play-off',
  'UEFA Champions League: fase de liga',
  'UEFA Champions League: play-off de qualificação',
  'UEFA Europa League: fase de liga',
  'UEFA Conference League: fase de liga',
  'Rebaixamento',
  'Repescagem de rebaixamento',
];
const rgBase = (p) => String(p).replace(/ – jogo \d+$/, '');
// Fases por seleção: marque as fases e, se quiser, acrescente uma nova.
function rgStages() {
  const bases = [...new Set(RG.source.filter((p) => !/^Rodada \d+$/.test(p)).map(rgBase))],
    all = [...RG_STAGES, ...bases.filter((b) => !RG_STAGES.includes(b))];
  return `<div class="rule"><b>Fases</b><div class="chips pl">${all.map((n) => `<label class="chk"><input type="checkbox" name="st" value="${esc(n)}"${bases.includes(n) ? ' checked' : ''}><span>${esc(n)}</span></label>`).join('')}</div><label>Nova fase (opcional)<input name="stnew" maxlength="40" placeholder="Ex.: Repescagem"></label></div>`;
}
function rgStagesRead(form) {
  const on = new Set([...form.querySelectorAll('[name="st"]:checked')].map((x) => x.value)),
    nw = (form.elements.stnew ? form.elements.stnew.value : '').trim().slice(0, 40);
  if (nw) on.add(nw);
  const out = RG.source.filter((p) => /^Rodada \d+$/.test(p) || on.has(rgBase(p))),
    have = new Set(out.map(rgBase)),
    ci = (n) => RG_STAGES.indexOf(n);
  [...on]
    .filter((n) => !have.has(n))
    .sort((a, b) => ci(a) - ci(b))
    .forEach((n) => {
      let at = out.length;
      for (let i = 0; i < out.length; i++) {
        const c = ci(rgBase(out[i]));
        if (c > ci(n) && ci(n) >= 0) {
          at = i;
          break;
        }
      }
      if (ci(n) < 0) {
        const fi = out.findIndex((p) => rgBase(p) === 'Final');
        if (fi >= 0) at = fi;
      }
      out.splice(at, 0, n);
    });
  return out;
}
// Vagas por posição por seleção: até 6 linhas "de posição, até posição, destino".
function rgQuals() {
  const rows = String(RG.q || '')
    .split('\n')
    .map((l) => l.trim().match(/^(campe[aã]o|\d+)(?:\s*-\s*(\d+))?\s*=\s*(.+)$/i))
    .filter(Boolean)
    .map((m) => [/^campe/i.test(m[1]) ? 'Campeão' : m[1], m[2] || '', m[3]])
    .slice(0, 6);
  while (rows.length < 6) rows.push(['', '', '']);
  const dest = [...RG_DEST, ...rows.map((r) => r[2]).filter((d) => d && !RG_DEST.includes(d))],
    pos = (sel) =>
      `<option value="">–</option><option value="Campeão"${sel === 'Campeão' ? ' selected' : ''}>Campeão</option>${Array.from({ length: 24 }, (_, i) => `<option value="${i + 1}"${String(sel) === String(i + 1) ? ' selected' : ''}>${i + 1}º</option>`).join('')}`;
  return `<div class="rule"><b>Vagas por posição</b><p class="sub">Escolha a posição (ou o intervalo) e a vaga. Linhas em branco são ignoradas.</p>${rows.map((r, i) => `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:4px 0"><select name="qa${i}" aria-label="Posição inicial">${pos(r[0])}</select> até <select name="qb${i}" aria-label="Posição final">${pos(r[1])}</select> <select name="qd${i}" aria-label="Vaga"><option value="">sem vaga</option>${dest.map((d) => `<option value="${esc(d)}"${d === r[2] ? ' selected' : ''}>${esc(d)}</option>`).join('')}</select></div>`).join('')}</div>`;
}
function rgQualsRead(form) {
  const out = [];
  for (let i = 0; i < 6; i++) {
    const a = form.elements['qa' + i].value,
      b = form.elements['qb' + i].value,
      d = form.elements['qd' + i].value;
    if (!a || !d) continue;
    if (a === 'Campeão') out.push('Campeão = ' + d);
    else {
      const x = +a,
        y = b && b !== 'Campeão' ? +b : x;
      out.push((y > x ? x + '-' + y : String(Math.min(x, y || x))) + ' = ' + d);
    }
  }
  return out.join('\n');
}
function rgDraw() {
  if (!RG) return;
  let m = document.getElementById('rg-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'rg-modal';
    m.className = 'player-modal';
    document.body.appendChild(m);
  }
  const cfg = {
      clubs: RG.clubs,
      rounds: RG.rounds,
      games: RG.games,
      hasRounds: RG.hasRounds,
      hasGames: RG.hasGames,
    },
    fields = `<label>Clubes participantes<input name="clubs" type="number" min="2" max="512" inputmode="numeric" value="${RG.clubs ?? ''}" placeholder="Informe se souber"></label>${rgAdv(RG.c) ? `${rgStages()}<label>Descrição (opcional, texto livre)<textarea name="desc" rows="2">${esc(RG.desc)}</textarea></label>${LIGAS_RG.includes(RG.c) ? `<label>Times rebaixados<input name="rb" type="number" min="0" max="20" inputmode="numeric" value="${RG.rb ?? ''}"></label>` : ''}${LIGAS_RG.includes(RG.c) || QUAL_DEF[RG.c] ? `${rgQuals()}` : ''}` : ''}${RG.hasRounds ? `<label>Rodadas<input name="rounds" type="number" min="1" max="200" inputmode="numeric" value="${RG.rounds ?? ''}" required></label>` : ''}${RG.hasGames ? `<label>Jogos da fase numerada<input name="games" type="number" min="1" max="60" inputmode="numeric" value="${RG.games ?? ''}" required></label>` : ''}`;
  m.innerHTML = `<div class="player-modal-backdrop" data-action="rgClose"></div><section class="player-modal-card" role="dialog" aria-modal="true" aria-label="Regulamento da competição"><div class="player-modal-head"><div><span class="sub">Regulamento</span><h2>${compLogo(RG.c, 24)} ${esc(RG.c)}</h2></div><button type="button" class="x" data-action="rgClose" aria-label="Fechar">✕</button></div><form data-action="rgSave">${fields}<div class="rule"><b>Descrição automática</b><p id="rg-description" aria-live="polite">${esc(rgDescription(RG.c, RG.template, { ...cfg }))}</p></div><p class="sub">As partidas já registradas mantêm a fase salva. As competições europeias de formato antigo mostram apenas Clubes.</p><div class="player-modal-actions">${RG.edited ? '<button type="button" class="sm" data-action="rgReset">Restaurar padrão</button>' : ''}<button type="button" class="sm" data-action="rgClose">Cancelar</button><button class="btn">Salvar</button></div></form></section>`;
  m.classList.add('show');
  m.querySelectorAll('input').forEach((x) => x.addEventListener('input', rgPreview));
}
function rgPreview() {
  const form = document.querySelector('#rg-modal form');
  const out = document.getElementById('rg-description');
  if (!form || !out || !RG) return;
  out.textContent = rgDescription(RG.c, RG.template, rgValues(form));
}
function rgClose() {
  const m = document.getElementById('rg-modal');
  if (m) m.classList.remove('show');
  RG = null;
}
function rgSave() {
  if (!RG) return;
  const form = document.querySelector('#rg-modal form');
  if (!form || !form.reportValidity()) return;
  const v = rgValues(form),
    custom = !!v.ph && JSON.stringify(v.ph) !== JSON.stringify(RG.source),
    phases = custom ? v.ph : rgResize(RG.source, v.rounds, v.games, RG.c),
    base = RULES_BASE[RG.c],
    defaults = rgDefaults(RG.c, base[0], base[1]),
    basePhases = rgResize(base[1], defaults.rounds, defaults.games, RG.c),
    same =
      (v.clubs ?? null) === (defaults.clubs ?? null) &&
      (!RG.hasRounds || v.rounds === defaults.rounds) &&
      (!RG.hasGames || v.games === defaults.games) &&
      JSON.stringify(phases) === JSON.stringify(basePhases) &&
      !custom &&
      !v.desc &&
      (v.rb ?? null) === ((QUAL_DEF[RG.c] || {}).rb ?? null) &&
      (v.q == null || v.q === ((QUAL_DEF[RG.c] || {}).q || []).join('\n'));
  S.rulesEdit = S.rulesEdit || {};
  if (same) delete S.rulesEdit[RG.c];
  else {
    S.rulesEdit[RG.c] = {
      clubs: v.clubs,
      rounds: RG.hasRounds ? v.rounds : null,
      games: RG.hasGames ? v.games : null,
      f: phases,
    };
    if (v.desc) S.rulesEdit[RG.c].d = v.desc;
    if (v.rb != null) S.rulesEdit[RG.c].rb = v.rb;
    if (v.q != null) S.rulesEdit[RG.c].q = v.q;
  }
  mark(same ? 'Regulamento restaurado' : 'Regulamento salvo');
  save();
  RULES_KEY = null;
  applyRules();
  rgClose();
  render();
}
function rgReset() {
  if (!RG || !(S.rulesEdit && S.rulesEdit[RG.c])) return;
  if (!confirm('Restaurar o regulamento padrão de ' + RG.c + '?')) return;
  mark('Regulamento restaurado');
  delete S.rulesEdit[RG.c];
  save();
  RULES_KEY = null;
  applyRules();
  rgClose();
  render();
}
function rgAll() {
  const n = Object.keys(S.rulesEdit || {}).filter((k) => RULES_BASE[k]).length;
  if (!n || !confirm('Restaurar o padrão de todas as ' + n + ' competições editadas?')) return;
  mark('Regulamentos restaurados');
  for (const k of Object.keys(S.rulesEdit || {})) if (RULES_BASE[k]) delete S.rulesEdit[k];
  save();
  RULES_KEY = null;
  applyRules();
  render();
}
function rgFind(q) {
  q = norm(q || '');
  document.querySelectorAll('#rg-list [data-n]').forEach((r) => {
    r.style.display = q && !r.dataset.n.includes(q) ? 'none' : '';
  });
}
const rulesBox = () => {
  const ed = S.rulesEdit || {},
    names = [...new Set(COMPS)].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    ne = names.filter((n) => ed[n]).length;
  return `<details class="bkd"><summary>Regulamentos das competições${ne ? ' (' + ne + ' editados)' : ''}</summary><p class="sub">Para as competições do país do seu clube e as internacionais, dá para editar tudo: clubes, fases, descrição, rebaixados e vagas por posição. As demais só aceitam clubes, rodadas e jogos. Vale só para esta carreira.</p><label class="so">País do clube<select data-action="paisSet">${Object.keys(
    PAIS_NOME,
  )
    .map((k) => `<option value="${k}" ${paisOf() === k ? 'selected' : ''}>${PAIS_NOME[k]}</option>`)
    .join(
      '',
    )}</select></label><div class="tools"><label class="so">Buscar<input type="search" placeholder="Filtrar competições…" autocomplete="off" data-action="rgFind" aria-label="Buscar competição"></label>${ne ? '<button type="button" class="sm" data-action="rgAll">Restaurar todos os padrões</button>' : ''}</div><div id="rg-list">${names.map((n) => `<div class="picked-player" data-n="${esc(norm(n))}"><div><b>${esc(n)}</b><div class="sub">${ed[n] ? 'Editado · ' : ''}${RULES[n] ? RULES[n][1].length : 0} fases${rgAdv(n) ? ' · edição completa' : ''}</div></div><button type="button" class="sm" data-action="rgOpen" data-c="${esc(n)}">Editar</button></div>`).join('')}</div></details>`;
};
const RES = [
  'Campeão',
  'Vice-campeão',
  ...Array.from({ length: 22 }, (_, i) => i + 3 + 'º lugar'),
  'Semifinal',
  'Quartas de final',
  'Oitavas de final',
  '16-avos de final',
  'Playoff',
  'Fase de grupos',
  'Fase de liga',
  'Fase preliminar',
  'Eliminado',
  'Rebaixado',
  'Promovido',
  'Não participou',
];
document.body.insertAdjacentHTML(
  'beforeend',
  '<datalist id="dl-res">' + RES.map((r) => '<option value="' + r + '">').join('') + '</datalist>',
);
const NAT =
  'Albânia,Alemanha,Angola,Arábia Saudita,Argélia,Argentina,Armênia,Austrália,Áustria,Azerbaijão,Bélgica,Benin,Bielorrússia,Bolívia,Bósnia e Herzegovina,Brasil,Bulgária,Burkina Faso,Cabo Verde,Camarões,Canadá,Catar,Cazaquistão,Chile,China,Chipre,Colômbia,Congo,Coreia do Sul,Costa do Marfim,Costa Rica,Croácia,Curaçao,Dinamarca,Egito,El Salvador,Equador,Escócia,Eslováquia,Eslovênia,Espanha,Estados Unidos,Estônia,Filipinas,Finlândia,França,Gabão,Gana,Geórgia,Grécia,Guatemala,Guiné,Guiné-Bissau,Haiti,Holanda,Honduras,Hungria,Índia,Indonésia,Inglaterra,Irã,Iraque,Irlanda,Irlanda do Norte,Islândia,Israel,Itália,Jamaica,Japão,Kosovo,Letônia,Lituânia,Luxemburgo,Macedônia do Norte,Mali,Marrocos,México,Moldávia,Montenegro,Nigéria,Noruega,Nova Zelândia,País de Gales,Panamá,Paraguai,Peru,Polônia,Portugal,República Democrática do Congo,República Tcheca,Romênia,Rússia,Senegal,Sérvia,Suécia,Suíça,Suriname,Tailândia,Trinidad e Tobago,Tunísia,Turquia,Ucrânia,Uruguai,Uzbequistão,Venezuela,Vietnã,Zâmbia,Zimbábue'
    .split(',')
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));
document.body.insertAdjacentHTML(
  'beforeend',
  '<datalist id="dl-nat">' + NAT.map((n) => '<option value="' + n + '">').join('') + '</datalist>',
);
const AWARDS = [
  'Bola de Ouro',
  'Melhor jogador da temporada',
  'Chuteira de Ouro (artilheiro)',
  'Líder de assistências',
  'Luva de Ouro',
  'Revelação da temporada',
  'Seleção da temporada',
  'Melhor técnico',
  'Gol da temporada',
  'Jogador do mês',
];
document.body.insertAdjacentHTML(
  'beforeend',
  '<datalist id="dl-aw">' + AWARDS.map((n) => '<option value="' + n + '">').join('') + '</datalist>',
);
const allS = () => {
  const o = [...S.order].sort();
  if (!o.length) return o;
  const t = sT(),
    a = sYr(o[0]),
    b = sYr(o[o.length - 1]),
    r = [...o];
  if (a > 1000) r.unshift(sLabel(a - 1, t));
  if (b < 9999) r.push(sLabel(b + 1, t));
  return [...new Set(r)];
};
const seasonOpts = () =>
  allS()
    .map(
      (s) =>
        `<option value="${esc(s)}" ${s === S.cur ? 'selected' : ''}>${esc(s)}${S.data[s] ? '' : ' (nova)'}</option>`,
    )
    .join('') +
  '<option value="__add">➕ Outra temporada (qualquer ano)…</option><option value="__ren">✎ Corrigir nome da temporada…</option>';
const dt = (d) => esc(d.split('-').reverse().join('/'));

const LX = (c) => (c === 'n' ? seedDraft() : (D().m[c].pl = D().m[c].pl || {}));
function sp(c, k, f, v) {
  const L = LX(c);
  if (!L[k]) return;
  L[k][f] = v === '' ? '' : +v;
  if (c !== 'n') save();
}

function rememberStage(v) {
  const f = document.getElementById('mf');
  if (!f) return;
  S.stageChoice = S.stageChoice || {};
  S.stageChoice[f.elements.c.value.trim()] = v;
  save();
}
function updStageCore() {
  const f = document.getElementById('mf');
  if (!f) return;
  const c = f.elements.c.value.trim(),
    d = RULES[c],
    sel = f.elements.ph,
    cur = sel.value;
  S.stageChoice = S.stageChoice || {};
  const preferred = S.stageChoice[c] || cur;
  const done = new Set(
    D()
      .m.filter((m) => m.c === c)
      .map((m) => m.ph),
  );
  const st = stagesFor(c, d ? d[1] : c ? ['Jogo único'] : ['']);
  const seqFree = (x) => /(^|\s)(Rodada|Jogo|Partida)\s+\d/i.test(x || ''),
    lastDone = Math.max(-1, ...st.map((x, i) => (done.has(x) && !seqFree(x) ? i : -1)));
  let elimIdx = -1,
    elimBase = '';
  if (d)
    ties()
      .filter((t) => t.c === c && t.res === 'eliminado')
      .forEach((t) => {
        const ix = Math.max(...st.map((x, i) => (x.replace(legRe, '') === t.base ? i : -1)));
        if (ix > elimIdx) {
          elimIdx = ix;
          elimBase = t.base;
        }
      });
  const blocked = (x, i) =>
    !!x && !done.has(x) && ((i < lastDone && !seqFree(x)) || (elimIdx >= 0 && i > elimIdx));
  sel.innerHTML = st
    .map(
      (x, i) =>
        `<option value="${esc(x)}" ${done.has(x) || blocked(x, i) ? 'disabled' : ''}>${esc(x) || 'Escolha a competição'}${x && done.has(x) ? ' ✓' : blocked(x, i) ? ' · bloqueada' : ''}</option>`,
    )
    .join('');
  const nd = st.find((x, i) => !done.has(x) && !blocked(x, i));
  sel.value = nd !== undefined ? nd : st.includes(preferred) && preferred ? preferred : st[0] || '';
  if (!S.stageChoice[c] && sel.value) S.stageChoice[c] = sel.value;
  let rt = d
    ? 'Regra: ' + d[0] + '. ✓ marca o que já foi registrado.'
    : c
      ? 'Competição fora da lista: jogo único.'
      : '';
  if (/^UEFA (Champions|Europa|Conference) League$/.test(c) && parseInt(S.cur) < 2024)
    rt += ' Dica: até 2023/24 o formato tinha fase de grupos. Escolha "' + c + ' (formato antigo)".';
  if (OLD_EURO.has(c)) {
    const r = oldEuroRecord(c);
    rt += ' ' + oldEuroRoute(c, r?.groupPlace, r?.inheritedFrom);
  }
  const info = document.getElementById('rl');
  if (info) info.textContent = rt;
  let exhausted = 'Todas as rodadas/fases disponíveis nesta competição já têm uma partida.';
  if (OLD_EURO.has(c) && nd === undefined) {
    const er = oldEuroRecord(c),
      p = +(er && er.groupPlace),
      groupCount = st.filter((x) => x.startsWith('Fase de grupos')).length;
    if (!p && !er?.inheritedFrom && done.size >= groupCount)
      exhausted = 'Informe a posição final no grupo no Resumo para liberar a próxima fase.';
    else if (c === OLD_CL && p === 3)
      exhausted =
        'A Champions terminou. Como 3º colocado, o próximo jogo será nos playoffs da Europa League.';
    else if (c === OLD_EL && p === 3)
      exhausted =
        'A Europa League terminou. Como 3º colocado, o próximo jogo será nos playoffs da Conference League.';
    else if (((c === OLD_CL || c === OLD_EL || c === OLD_CONF) && p >= 4) || (c === OLD_CONF && p === 3))
      exhausted = 'A participação nesta competição foi encerrada.';
  }
  if (elimIdx >= 0 && nd === undefined && !/^Final/.test(elimBase))
    exhausted = 'Eliminado em ' + elimBase + ': as fases seguintes desta competição estão bloqueadas.';
  const err = document.getElementById('stageErr');
  if (err) err.textContent = nd === undefined ? exhausted : '';
  const submit = f.querySelector('button[type="submit"]');
  if (submit) submit.disabled = nd === undefined;
}

const pickedRows = (c) => {
  const L = LX(c),
    P = D()
      .p.filter((p) => L[p.k])
      .sort(posCmp);
  return P.length
    ? P.map((p) => {
        const x = L[p.k],
          rating = x.n === '' || x.n == null ? '—' : (+x.n).toFixed(1),
          sb = c === 'n' ? FIFA_SUB[p.k] : '',
          sbTag =
            sb === 'in'
              ? ' <span style="color:var(--win);font-size:.78rem;font-weight:700">↗ Entrou</span>'
              : sb === 'out'
                ? ' <span style="color:var(--loss);font-size:.78rem;font-weight:700">↙ Saiu</span>'
                : '',
          minBox = sb
            ? `<label style="display:inline-flex;align-items:center;gap:4px;font-size:.8rem" title="Minutos jogados"><input type="number" min="1" max="120" value="${x.min || dMin(c)}" data-action="ev" data-ev-change="e1" data-p0="${c}" data-p1="${p.k}" style="width:54px;padding:3px 5px;text-align:center">min</label>`
            : '';
        return `<div class="picked-player"><div><b>${esc(p.n)}${isCap(p) ? ' <span class="cap" title="Capitão">C</span>' : ''}${mvpKeys({ pl: LX(c) }).has(String(p.k)) ? ' <span class="mv">★ MVP</span>' : ''}${sbTag}</b><div class="sub">${posBadge(p.pos)} · ${x.g || 0} G · ${x.a || 0} A · Nota <span class="rating ${ratingClass(x.n)}">${rating}</span></div></div>${p.pos === 'GOL' ? `<label style="display:inline-flex;align-items:center;gap:4px;font-size:.8rem;font-weight:700;color:var(--win)">🧤<input type="number" min="0" value="${x.def || 0}" data-action="ev" data-ev-change="gkDef" data-p0="${c}" data-p1="${p.k}" aria-label="Defesas" style="width:54px;padding:3px 5px;text-align:center;border-color:var(--win)">def.</label>` : ''}${minBox}<button type="button" class="sm" data-action="ev" data-ev-click="e2" data-p0="${c}" data-p1="${p.k}">Editar dados</button><button type="button" class="x" aria-label="Remover ${esc(p.n)}" data-action="ev" data-ev-click="e3" data-p0="${c}" data-p1="${p.k}">✕</button></div>`;
      }).join('')
    : '<p class="sub">Nenhum jogador selecionado.</p>';
};
const selectedLineup = (c) => {
  const rows = pickedRows(c),
    L = LX(c),
    sel = c === 'n' ? BANCO : D().m[c].bn || [];
  return (
    rows +
    D()
      .p.filter((p) => !L[p.k] && sel.includes(String(p.k)))
      .sort(posCmp)
      .map(
        (p) =>
          `<div class="picked-player"><div><b>${esc(p.n)}</b><div class="sub">${posBadge(p.pos)} No banco</div></div></div>`,
      )
      .join('')
  );
};
const lineupBox = (c) =>
  `<div class="player-picker"><label for="player-search-${c}">Pesquisar jogador do elenco</label><input id="player-search-${c}" type="search" placeholder="Digite o nome do jogador..." autocomplete="off" data-action="ev" data-ev-input="e4" data-p0="${c}"><div id="player-results-${c}" class="player-results"><p class="sub">Comece a digitar para encontrar um jogador.</p></div><div class="picked-list"><h3>Jogadores selecionados</h3><div id="picked-${c}">${selectedLineup(c)}</div></div></div>`;
function searchMatchPlayers(c, q) {
  const box = document.getElementById('player-results-' + c);
  if (!box) return;
  const term = norm(q.trim());
  if (!term) {
    box.innerHTML = '<p class="sub">Comece a digitar para encontrar um jogador.</p>';
    return;
  }
  const L = LX(c),
    players = D()
      .p.filter((p) => !p.out || L[p.k])
      .filter((p) => norm(p.n).includes(term))
      .sort(posCmp);
  box.innerHTML = players.length
    ? players
        .map(
          (p) =>
            `<button type="button" class="player-result" data-action="ev" data-ev-click="e2" data-p0="${c}" data-p1="${p.k}"><span>${esc(p.n)}<small>${posBadge(p.pos)} ${esc(p.pos || '')}</small></span><b>${L[p.k] ? 'Editar' : 'Selecionar'} ›</b></button>`,
        )
        .join('')
    : '<p class="sub">Nenhum jogador encontrado no elenco.</p>';
}
function stp(b, d) {
  const i = b.parentNode.querySelector('input');
  if (!i) return;
  const mn = i.min !== '' ? +i.min : 0,
    mx = i.max !== '' ? +i.max : Infinity;
  let v = (parseInt(i.value, 10) || 0) + d;
  v = Math.max(mn, Math.min(mx, v));
  i.value = v ? String(v) : '';
  i.dispatchEvent(new Event('input', { bubbles: true }));
}
function openPlayerStats(c, k) {
  const p = D().p.find((x) => String(x.k) === String(k));
  if (!p) return;
  const x = LX(c)[k] || { g: 0, a: 0, y: 0, r: 0, n: '' };
  let modal = document.getElementById('player-stats-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'player-stats-modal';
    modal.className = 'player-modal';
    document.body.appendChild(modal);
  }
  modal.innerHTML = `<div class="player-modal-backdrop" data-action="psClose"></div><section class="player-modal-card" role="dialog" aria-modal="true" aria-label="Dados da atuação"><div class="player-modal-head"><div><span class="sub">Dados da atuação</span><h2>${esc(p.n)}</h2></div><button type="button" class="x" data-action="psClose" aria-label="Fechar">✕</button></div><form data-action="psSave" data-c="${c}" data-k="${k}"><div class="player-stat-grid"><label class="rating-field">Nota<input name="n" type="text" inputmode="decimal" autocomplete="off" maxlength="4" data-action="psNota" value="${x.n !== '' && x.n != null ? esc(String(x.n)) : ''}" placeholder="Ex.: 6.5"></label><label>MIN<input name="min" type="number" min="1" max="120" inputmode="numeric" placeholder="${dMin(c)}" value="${x.min != null && x.min !== '' && +x.min !== dMin(c) ? x.min : ''}"></label>${p.pos === 'GOL' ? `<label>DEF<input name="def" type="number" min="0" inputmode="numeric" placeholder="0" value="${x.def || ''}"></label>` : ''}<label class="stf">Gols<span class="stp"><input name="g" type="number" min="0" inputmode="numeric" placeholder="0" value="${x.g || ''}"><button type="button" class="stb m" tabindex="-1" aria-label="Menos um gol" data-action="psStep" data-v="-1">−</button><button type="button" class="stb p" tabindex="-1" aria-label="Mais um gol" data-action="psStep" data-v="1">＋</button></span></label><label class="stf">Assistências<span class="stp"><input name="a" type="number" min="0" inputmode="numeric" placeholder="0" value="${x.a || ''}"><button type="button" class="stb m" tabindex="-1" aria-label="Menos uma assistência" data-action="psStep" data-v="-1">−</button><button type="button" class="stb p" tabindex="-1" aria-label="Mais uma assistência" data-action="psStep" data-v="1">＋</button></span></label><label class="stf">Cartões amarelos<span class="stp"><input name="y" type="number" min="0" max="2" inputmode="numeric" placeholder="0" value="${x.y || ''}"><button type="button" class="stb m" tabindex="-1" aria-label="Menos um cartão amarelo" data-action="psStep" data-v="-1">−</button><button type="button" class="stb p" tabindex="-1" aria-label="Mais um cartão amarelo" data-action="psStep" data-v="1">＋</button></span></label><label class="stf">Cartões vermelhos<span class="stp"><input name="r" type="number" min="0" max="1" inputmode="numeric" placeholder="0" value="${x.r || ''}"><button type="button" class="stb m" tabindex="-1" aria-label="Menos um cartão vermelho" data-action="psStep" data-v="-1">−</button><button type="button" class="stb p" tabindex="-1" aria-label="Mais um cartão vermelho" data-action="psStep" data-v="1">＋</button></span></label></div><p class="sub" id="nerr" style="color:var(--loss);min-height:1em"></p><div class="player-modal-actions"><button type="button" class="sm" data-action="psClose">Cancelar</button><button class="btn">Salvar atuação</button></div></form></section>`;
  modal.classList.add('show');
  const first = modal.querySelector('input');
  if (first) first.focus();
}
function closePlayerStats() {
  const m = document.getElementById('player-stats-modal');
  if (m) m.classList.remove('show');
}
const NOTA_MIN = 3;
function fmtNota(el) {
  const v = String(el.value)
      .replace(',', '.')
      .replace(/[^0-9.]/g, ''),
    dg = v.replace(/\./g, '');
  const er = document.getElementById('nerr');
  if (er) er.textContent = '';
  if (!dg) {
    el.value = '';
    return;
  }
  if (dg[0] === '1') {
    el.value = dg[1] === '0' ? '10' : '1';
    return;
  }
  el.value = dg.length >= 2 ? dg[0] + '.' + dg[1] : v.indexOf('.') > 0 ? dg + '.' : dg;
}
function savePlayerStats(c, k, f) {
  const o = Object.fromEntries(new FormData(f)),
    nv = String(o.n == null ? '' : o.n).trim() === '' ? '' : parseFloat(String(o.n).replace(',', '.'));
  if (nv !== '' && !(nv >= NOTA_MIN && nv <= 10)) {
    const er = document.getElementById('nerr');
    if (er) er.textContent = 'A nota vai de ' + NOTA_MIN + ' a 10.';
    return false;
  }
  LX(c)[k] = {
    g: Math.max(0, +o.g || 0),
    a: Math.max(0, +o.a || 0),
    y: Math.min(2, Math.max(0, +o.y || 0)),
    r: Math.min(1, Math.max(0, +o.r || 0)),
    n: nv === '' ? '' : Math.round(nv * 10) / 10,
    min: Math.min(120, Math.max(1, Math.round(+o.min) || dMin(c))),
    def: Math.max(0, +o.def || 0),
  };
  if (c !== 'n') {
    maybeMatchNews(D().m[+c], S.cur);
    save();
  }
  closePlayerStats();
  refreshPicked(c);
  return false;
}
function refreshPicked(c) {
  const box = document.getElementById('picked-' + c);
  if (box) box.innerHTML = selectedLineup(c);
  const q = document.getElementById('player-search-' + c);
  if (q) {
    q.value = '';
    searchMatchPlayers(c, '');
  }
}
function removeMatchPlayer(c, k) {
  delete LX(c)[k];
  if (c !== 'n') {
    maybeMatchNews(D().m[+c], S.cur);
    save();
  }
  refreshPicked(c);
}
function quick(c, mode) {
  const L = LX(c),
    P = D().p.filter((p) => !p.out),
    z = () => ({ g: 0, a: 0, y: 0, r: 0, n: '', min: dMin(c) });
  if (mode === 'none') Object.keys(L).forEach((k) => delete L[k]);
  if (mode === 'all')
    P.forEach((p) => {
      L[p.k] = L[p.k] || z();
    });
  if (mode === 'last') {
    const lim = c === 'n' ? 1e9 : +c;
    const prev = D()
      .m.map((m, i) => [m, i])
      .filter(([m, i]) => i < lim && m.pl && Object.keys(m.pl).length)
      .pop();
    if (!prev) return;
    Object.keys(prev[0].pl).forEach((k) => {
      if (P.some((p) => String(p.k) === k)) L[k] = L[k] || z();
    });
  }
  const lu = document.getElementById('lu-' + c);
  if (lu) lu.innerHTML = lineupBox(c);
  if (c !== 'n') {
    maybeMatchNews(D().m[+c], S.cur);
    save();
  }
}
function hasDuplicateMatch(comp, phase, except = -1) {
  return D().m.some((m, i) => i !== except && norm(m.c) === norm(comp) && norm(m.ph) === norm(phase));
}
function pm(i, f, v) {
  if (f === 'ph' && hasDuplicateMatch(D().m[i].c, v, i)) {
    bkm = 'Já existe uma partida desta competição registrada nessa rodada/fase.';
    openM = i;
    render();
    return;
  }
  if (f === 'date' && v && !validMatchDate(v, S.cur)) {
    bkm = 'A data precisa estar dentro da temporada.';
    openM = i;
    render();
    return;
  }
  const m = D().m[i];
  m[f] = v;
  fixLoc(m);
  if (!m.id) m.id = `m-${S.cur}-${i}`;
  maybeMatchNews(m, S.cur);
  openM = i;
  save();
  render();
}
function pmc(i, v) {
  const m = D().m[i];
  const fs = RULES[v] ? RULES[v][1] : ['Jogo único'],
    free = [m.ph, ...fs].find((p) => fs.includes(p) && !hasDuplicateMatch(v, p, i));
  if (v && !free) {
    bkm = 'Essa competição não tem rodada/fase livre.';
    openM = i;
    render();
    return;
  }
  m.c = v.trim();
  if (free) m.ph = free;
  const st = RULES[m.c] ? RULES[m.c][1] : ['Jogo único'];
  if (!m.c) m.ph = '';
  else if (!st.includes(m.ph)) m.ph = st[0];
  fixLoc(m);
  if (!m.id) m.id = `m-${S.cur}-${i}`;
  maybeMatchNews(m, S.cur);
  openM = i;
  save();
  render();
}
function mEdit(x, i) {
  const st = RULES[x.c] ? RULES[x.c][1] : ['Jogo único'],
    opts = !x.ph || st.includes(x.ph) ? st : [x.ph, ...st],
    bounds = seasonBounds(S.cur);
  const fi = (f, l, t, ex) =>
    `<label>${l}<input type="${t}" ${ex || ''} value="${esc(x[f] ?? '')}" data-action="ev" data-ev-change="e5" data-p0="${f}" data-p1="${i}"></label>`;
  return `<div class="ef">${fi('adv', 'Adversário', 'text', 'list="dl-times" autocomplete="off"')}<label>Data da partida<input type="date" title="A data da partida aparece no jornal e acompanha o período da temporada." value="${esc(x.date || '')}" ${bounds.min ? `min="${bounds.min}" max="${bounds.max}"` : ''} data-action="ev" data-ev-change="e6" data-p0="${i}"></label><label>Mando<select ${isNeutro(x.ph) ? 'disabled' : ''} data-action="ev" data-ev-change="e7" data-p0="${i}">${['Casa', 'Fora', 'Neutro'].map((v) => `<option ${v === x.loc ? 'selected' : ''}>${v}</option>`).join('')}</select></label>${fi('gp', 'Gols pró', 'number', 'min="0"')}${fi('gc', 'Gols contra', 'number', 'min="0"')}${fp(i, x, 'pg', 'Pênaltis pró')}${fp(i, x, 'pc', 'Pênaltis contra')}<label>Competição<select data-action="run" data-on="change" data-fn="pmc" data-n="${i}" data-val="1">${[...new Set([x.c || '', ...D().res.map((r) => r.c), ...COMPS])].map((c) => `<option value="${esc(c)}" ${c === (x.c || '') ? 'selected' : ''}>${esc(c) || '—'}</option>`).join('')}</select></label><label>Rodada / fase<select data-action="ev" data-ev-change="e8" data-p0="${i}">${opts.map((s) => `<option value="${esc(s)}" ${s === x.ph ? 'selected' : ''}>${esc(s) || '—'}</option>`).join('')}</select></label></div>`;
}
function banner() {
  const m = bkm;
  bkm = '';
  const has = S.order.some((s) => {
    const d = S.data[s];
    return d.m.length || d.p.length;
  });
  const days = IX.lastBk ? Math.floor((Date.now() - new Date(IX.lastBk)) / 864e5) : null;
  const lim = IX.bkRemind == null ? 7 : +IX.bkRemind,
    stale = lim > 0 && has && (days == null || days >= lim);
  return (
    (UNDO
      ? `<p class="bkw" id="undo">${esc(UNDO.label)}. <button class="sm" data-action="run" data-on="click" data-fn="undo">Desfazer</button> <button class="x" aria-label="Fechar" data-action="ev" data-ev-click="e9">✕</button></p>`
      : '') +
    (m ? `<p class="bkw" role="status" aria-live="polite">${esc(m)}</p>` : '') +
    (stale
      ? `<p class="bkw">${days == null ? 'Você ainda não fez backup.' : 'Último backup há ' + days + ' dias.'} Seus dados ficam só neste navegador. <button class="sm" data-action="run" data-on="click" data-fn="downloadBk">Baixar backup</button></p>`
      : '')
  );
}
const pn = (v) => (v === undefined || v === '' || v === null ? null : +v);
const isKO = (ph) =>
  !!ph && !/^(Rodada|Fase de grupos|Fase de liga|Fase final|Playoffs|Amistoso|Jogo único)/.test(ph);
const legRe = / – (ida|volta)$/;
const isNeutro = (ph) => /^(Final|Grande final)( \(.*\))?$/.test(ph || '');
function fixLoc(m) {
  if (isNeutro(m.ph)) m.loc = 'Neutro';
  else if (m.loc === 'Neutro') m.loc = 'Casa';
}
function updPen() {
  const f = document.getElementById('mf');
  if (!f) return;
  const ko = isKO(f.elements.ph.value) && !/ – ida$/.test(f.elements.ph.value),
    ls = f.elements.loc;
  {
    const vv = f.querySelector && f.querySelector('.vs');
    if (vv) {
      const nt = isNeutro(f.elements.ph.value);
      vv.classList.toggle('neu', nt);
      const sb = f.querySelector('.swapb');
      if (sb) sb.disabled = nt;
    }
  }
  if (ls) {
    if (isNeutro(f.elements.ph.value)) {
      ls.value = 'Neutro';
      ls.disabled = true;
    } else {
      ls.disabled = false;
      if (ls.value === 'Neutro') ls.value = 'Casa';
    }
  }
  f.querySelectorAll('.pen').forEach((l) => {
    l.style.display = ko ? '' : 'none';
    l.querySelectorAll('input').forEach((e) => (e.disabled = !ko));
  });
  f.querySelectorAll('.et-btn').forEach((l) => {
    l.style.display = ko ? '' : 'none';
    l.querySelectorAll('input').forEach((e) => {
      e.disabled = !ko;
      if (!ko && e.checked) {
        e.checked = false;
        etToggle(false);
      }
    });
  });
}
function retro(name) {
  const q = (name || '').trim().toLowerCase();
  if (!q) return null;
  const r = { j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, last: '', list: [] };
  S.order.forEach((s) =>
    S.data[s].m.forEach((m) => {
      if ((m.adv || '').trim().toLowerCase() !== q) return;
      r.j++;
      r.list.unshift([m.gp + '–' + m.gc, m.c || 'Sem competição', s, (m.loc || 'Casa')[0], m.gp > m.gc ? 'w' : m.gp < m.gc ? 'l' : 'd']);
      r.gp += m.gp;
      r.gc += m.gc;
      m.gp > m.gc ? r.v++ : m.gp < m.gc ? r.d++ : r.e++;
      r.last = (m.gp > m.gc ? 'V' : m.gp < m.gc ? 'D' : 'E') + ' ' + m.gp + '–' + m.gc + ' (' + s + ')';
    }),
  );
  return r.j ? r : null;
}
function updRet() {
  const f = document.getElementById('mf'),
    el = document.getElementById('ret');
  if (!f || !el) return;
  const n = f.elements.adv.value.trim(),
    r = retro(n);
  document.getElementById('duelo').hidden = !n;
  document.getElementById('retg').hidden = !r;
  document.getElementById('retl').innerHTML = (r ? r.list : []).map(([p, c, sn, lc, rs]) => `<li><b class="jn-pill ${rs}">${p}</b> <span>${esc(sn)} · ${esc(lc)} · ${esc(c)}</span></li>`).join('');
  el.textContent = r
    ? `Retrospecto contra ${n}: ${r.j} jogo(s), ${r.v}V ${r.e}E ${r.d}D, gols ${r.gp}–${r.gc}. Último: ${r.last}. ${r.j < 3 ? 'Carrasco ou freguês: só a partir de 3 jogos.' : r.d > r.v ? 'É seu carrasco.' : r.v > r.d ? 'É seu freguês.' : 'Nem carrasco nem freguês.'}`
    : n
      ? 'Primeira vez contra este adversário.'
      : '';
}
function ties(d = D()) {
  const T = {};
  d.m.forEach((m) => {
    if (!isKO(m.ph) || !m.c) return;
    const base = m.ph.replace(legRe, ''),
      k = m.c + '|' + base;
    const t = (T[k] = T[k] || { c: m.c, base, legs: [], two: false });
    t.legs.push(m);
    if (legRe.test(m.ph)) t.two = true;
  });
  return Object.values(T).map((t) => {
    const gp = t.legs.reduce((a, m) => a + m.gp, 0),
      gc = t.legs.reduce((a, m) => a + m.gc, 0);
    const pm = [...t.legs].reverse().find((m) => m.pg != null && m.pc != null);
    const need = t.two ? 2 : 1,
      adv = t.legs[t.legs.length - 1].adv;
    let res;
    if (t.legs.length < need) res = 'andamento';
    else if (gp > gc) res = 'avancou';
    else if (gp < gc) res = 'eliminado';
    else if (pm && pm.pg > pm.pc) res = 'avancou';
    else if (pm && pm.pg < pm.pc) res = 'eliminado';
    else res = 'empate';
    return { ...t, gp, gc, pen: pm ? [pm.pg, pm.pc] : null, adv, res };
  });
}
function tieLbl(t) {
  if (t.res === 'andamento') return '⏳ Em andamento';
  if (t.res === 'empate') return '⚠️ Empate no agregado: informe os pênaltis';
  const w = t.res === 'avancou';
  if (/^Final/.test(t.base)) return w ? '🏆 Campeão' : 'Vice-campeão';
  if (/3º|bronze/.test(t.base)) return w ? 'Venceu' : 'Perdeu';
  return w ? '✅ Avançou' : '❌ Eliminado';
}
function tieSec(c) {
  const tl = ties().filter((t) => c === undefined || t.c === c);
  if (!tl.length) return '';
  return `<h3>Mata-mata</h3>${tl.map((t) => `<div class="row"><span class="sc">${t.gp}–${t.gc}</span><div><div>${esc(t.base)} vs ${esc(t.adv)}</div><div class="sub">${esc(t.c)}${t.legs.length > 1 ? ' · ' + t.legs.map((m) => m.gp + '–' + m.gc).join(' e ') : ''}${t.pen ? ' · pênaltis ' + t.pen[0] + '–' + t.pen[1] : ''}</div></div><span class="sub">${tieLbl(t)}</span><span></span></div>`).join('')}`;
}
function campanhas() {
  const best = {};
  ties().forEach((t) => {
    const st = (RULES[t.c] || [0, []])[1],
      ix = st.findIndex((s) => s.replace(legRe, '') === t.base);
    if (!best[t.c] || ix > best[t.c].ix) best[t.c] = { ...t, ix };
  });
  return Object.values(best)
    .map((t) => {
      let r = null;
      if (/^Final/.test(t.base)) {
        if (t.res === 'avancou') r = 'Campeão';
        else if (t.res === 'eliminado') r = 'Vice-campeão';
      } else if (t.res === 'eliminado') r = RES.includes(t.base) ? t.base : 'Eliminado';
      return r ? { c: t.c, r } : null;
    })
    .filter(Boolean);
}
let SUG = [];
function sugHtml() {
  SUG = campanhas().filter((x) => !D().res.some((y) => y.c === x.c && y.r));
  if (!SUG.length) return '';
  return `<p class="sub">Sugestões pelas partidas do mata-mata:</p>${SUG.map((x, i) => `<div class="row"><span>💡</span><div>${esc(x.c)}<div class="sub">${esc(x.r)}</div></div><button class="sm" data-action="run" data-on="click" data-fn="addSug" data-n="${i}">Adicionar</button><span></span></div>`).join('')}`;
}
function addSug(i) {
  if (SUG[i]) setResC(SUG[i].c, SUG[i].r);
}
const fp = (i, x, f, l) =>
  `<label>${l}<input type="number" min="0" value="${x[f] ?? ''}" data-action="ev" data-ev-change="e10" data-p0="${f}" data-p1="${i}"></label>`;

function allJson(noArch) {
  const fullClubDb = {
    clubs: Array.isArray(CLUB_DB.clubs) ? CLUB_DB.clubs : [],
    images: CLUB_DB.images || {},
    off: CLUB_DB.off || [],
    ts: CLUB_DB.ts || Date.now(),
  };
  const o = {
    v: 2,
    ix: Object.assign({}, IX, {
      cloud: undefined,
      cloudEmail: undefined,
      cloudAuth: undefined,
      cloudBase: undefined,
      cloudDirty: undefined,
      cloudLastAt: undefined,
    }),
    data: {},
    clubDb: fullClubDb,
  };
  IX.list.forEach((c) => {
    let careerData = null;
    if (c.id === IX.cur)
      careerData = Object.assign({}, S, { img: Object.assign({}, S.img || {}, CAREER_IMGS[c.id] || {}) });
    else {
      try {
        careerData = JSON.parse(localStorage.getItem(keyOf(c.id)) || 'null');
      } catch (e) {}
      if (careerData) careerData.img = Object.assign({}, careerData.img || {}, CAREER_IMGS[c.id] || {});
    }
    if (careerData) o.data[c.id] = careerData;
  });
  if (noArch) o.ix.list = o.ix.list.filter((c) => !c.arch);
  else {
    o.arch = {};
    IX.list
      .filter((c) => c.arch)
      .forEach((c) => {
        const r = localStorage.getItem('arch-' + c.id);
        if (r) o.arch[c.id] = r;
      });
  }
  return JSON.stringify(o);
}
let confC = null;
async function switchCareer(id, t) {
  save();
  IX.cur = id;
  saveIx();
  loadCur();
  await loadCareerImgs(id);
  if (CAREER_IMGS[id]) S.img = Object.assign({}, CAREER_IMGS[id]);
  shareImgs();
  draft = {};
  editK = null;
  openM = null;
  confC = null;
  tab = t || 'partidas';
  enterGame();
  render();
}
function ncPrev(f) {
  const t = f.elements.tipo.value,
    q = sNorm(f.elements.s.value, t),
    e = f.querySelector('.nc-pv');
  if (e) e.textContent = q || 'ano inválido';
}
function ncTipo(sel) {
  if (sel.form) ncPrev(sel.form);
}
const ncFields = () =>
  `<label>Tipo de temporada<select name="tipo" data-action="ev" data-ev-change="e11"><option value="eu">Europeia (agosto a maio, ex.: 2026/27)</option><option value="br">Brasileira (janeiro a dezembro, ex.: 2026)</option></select></label><label>Temporada em que a carreira começa<input name="s" type="number" inputmode="numeric" min="1000" max="9999" value="2026" data-action="ev" data-ev-input="e12"></label><p class="sub">Temporada inicial: <b class="nc-pv">2026/27</b>. Vale qualquer ano.</p>`;
function newCareer(f) {
  const fd = new FormData(f),
    n = String(fd.get('n') || '').trim();
  if (!n) return false;
  const tipo = fd.get('tipo') === 'br' ? 'br' : 'eu',
    y = yClamp(fd.get('s'));
  if (!y) {
    alert('Digite um ano com 4 dígitos.');
    return false;
  }
  save();
  const reuse = careerInfo(IX.cur).vazia,
    cur = IX.list.find((c) => c.id === IX.cur);
  if (reuse && cur) {
    cur.name = n;
  } else {
    const id = 'c' + Date.now().toString(36);
    IX.list.push({ id, name: n });
    IX.cur = id;
  }
  S = fresh(n, { tipo, y });
  fix();
  saveIx();
  save();
  draft = {};
  editK = null;
  openM = null;
  tab = 'partidas';
  enterGame();
  if (IX.imgShared) delete IX.imgShared[IX.cur];
  shareImgs();
  return false;
}
function delCareer(id) {
  try {
    localStorage.removeItem(keyOf(id));
  } catch (e) {}
  if (CAREER_IMGS && CAREER_IMGS[id]) delete CAREER_IMGS[id];
  idbDelPrefix('c:' + id + ':');
  IX.list = IX.list.filter((c) => c.id !== id);
  confC = null;
  // A lista nunca pode ficar vazia: sem carreira, o app não teria onde salvar.
  if (!IX.list.length) IX.list.push({ id: 'c' + Date.now(), name: 'Meu clube' });
  if (IX.cur === id) {
    IX.cur = IX.list[0].id;
    loadCur();
    draft = {};
    editK = null;
    openM = null;
  }
  saveIx();
  render();
}
document.addEventListener(
  'error',
  (e) => {
    const im = e.target;
    if (!im || im.tagName !== 'IMG' || im.dataset.fb) return;
    if (im.dataset.club !== undefined) {
      im.dataset.fb = '1';
      const n = im.dataset.club,
        sz = +im.getAttribute('width') || 28,
        bg = okHex(S.cor1) ? S.cor1 : hueOf(n),
        sp = document.createElement('span');
      sp.className = 'avt';
      sp.setAttribute(
        'style',
        'width:' + sz + 'px;height:' + sz + 'px;background:' + bg + ';color:' + txtOn(bg),
      );
      sp.textContent = initials(n);
      im.replaceWith(sp);
    } else if (im.dataset.troph !== undefined) {
      im.dataset.fb = '1';
      const w = document.createElement('span');
      w.innerHTML = TSVG(+im.getAttribute('width') || 24);
      im.replaceWith(w.firstChild);
    } else if (im.dataset.complogo !== undefined) {
      im.dataset.fb = '1';
      const nm = im.dataset.complogo,
        sp = document.createElement('span');
      sp.className = 'comp-logo-fallback';
      sp.setAttribute('role', 'img');
      sp.setAttribute('aria-label', nm);
      sp.setAttribute('style', '--logo-size:' + (+im.getAttribute('width') || 24) + 'px');
      sp.textContent =
        nm
          .replace(/\s*\(formato antigo\)/i, '')
          .split(/\s+/)
          .map((x) => x[0])
          .join('')
          .slice(0, 3)
          .toUpperCase() || '🏆';
      im.replaceWith(sp);
    }
  },
  true,
);
let MENU = true,
  menuView = 'home',
  deferredInstall = null;
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220"><defs><linearGradient id="lgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2e8b57"/><stop offset="1" stop-color="#0d3b2a"/></linearGradient><linearGradient id="lgo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#c8901c"/></linearGradient></defs><path d="M100 6 186 36v72c0 50-36 86-86 106C50 194 14 158 14 108V36z" fill="url(#lgg)" stroke="url(#lgo)" stroke-width="8" stroke-linejoin="round"/><g fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3"><path d="M24 112h152"/><circle cx="100" cy="112" r="38"/></g><g fill="url(#lgo)"><path id="lgs" d="m100 24 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/><use href="#lgs" x="-38" y="10"/><use href="#lgs" x="38" y="10"/></g><rect x="62" y="72" width="76" height="96" rx="10" fill="#f6f1e1"/><rect x="82" y="64" width="36" height="18" rx="6" fill="url(#lgo)"/><g stroke="#14213d" stroke-width="5" stroke-linecap="round" fill="none"><path d="m76 100 12 12m0-12-12 12"/><circle cx="118" cy="144" r="8"/><path d="M82 146c4-28 20-34 40-42" stroke="#c0392b" stroke-dasharray="7 8"/><path d="m112 100 12 3-5 11" stroke="#c0392b"/></g></svg>`;
function careerInfo(id) {
  let d = null;
  try {
    if (id === IX.cur) d = S;
    else {
      const r = localStorage.getItem(keyOf(id));
      if (r) d = mig(JSON.parse(r));
    }
  } catch (e) {
    d = null;
  }
  const base = {
    name: (IX.list.find((c) => c.id === id) || {}).name || 'Carreira',
    jogos: 0,
    titulos: 0,
    temp: '',
    ts: 0,
    vazia: true,
  };
  if (!d || !d.data || !Array.isArray(d.order)) return base;
  let j = 0,
    t = 0,
    any = false;
  d.order.forEach((s) => {
    const x = d.data[s] || {};
    j += rec(x).j;
    t += (x.res || []).filter((r) => norm(r.r) === 'campeao').length;
    if ((x.m || []).length || (x.p || []).length || (x.t || []).length || (x.aw || []).length) any = true;
  });
  return {
    name: d.club || base.name,
    jogos: j,
    titulos: t,
    temp: d.cur || '',
    ts: d.ts || 0,
    vazia: !any && (d.club || '') === 'Meu clube',
  };
}
function enterGame(t) {
  MENU = false;
  document.body.classList.remove('menu-on');
  if (t) tab = t;
  render();
  window.scrollTo(0, 0);
}
function openMenu() {
  save();
  MENU = true;
  menuView = 'home';
  render();
  window.scrollTo(0, 0);
}
function menuGo(v) {
  menuView = v;
  render();
  window.scrollTo(0, 0);
}
function menuOpen(id) {
  if (id !== IX.cur) switchCareer(id, 'home');
  else enterGame('home');
}
function menuInstall() {
  const e = deferredInstall;
  if (!e) return;
  deferredInstall = null;
  try {
    e.prompt();
  } catch (x) {}
  render();
}
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstall = e;
  if (MENU && menuView === 'home') render();
});
window.addEventListener('appinstalled', () => {
  deferredInstall = null;
  if (MENU) render();
});
function renderMenu() {
  applyAcc();
  document.body.classList.add('menu-on');
  document.getElementById('top').innerHTML = '';
  document.getElementById('tabs').innerHTML = '';
  document.getElementById('app').innerHTML = vMenu();
  renderedTab = null;
  applyInfo();
  queueMicrotask(() => {
    ui();
    armPickers();
    flashNow();
    bkOpen = false;
  });
}
function vMenu() {
  const all = IX.list
      .filter((c) => !c.arch)
      .map((c) => Object.assign({ id: c.id }, careerInfo(c.id)))
      .filter((c) => !c.vazia)
      .sort((a, b) => b.ts - a.ts),
    last = all[0];
  const sum = (c) =>
    `<b>${c.jogos}</b> <span>jogos</span> · <b>${c.titulos}</b> <span>títulos</span> · <span>${esc(c.temp)}</span>`;
  const back = `<button type="button" class="mn-back" data-action="run" data-on="click" data-fn="menuGo" data-s="home">← Voltar</button>`;
  if (menuView === 'config')
    return `<div class="menu"><div class="mn-top">${back}</div><label class="mn-skip"><input type="checkbox" ${IX.skipMenu ? 'checked' : ''} data-action="ev" data-ev-change="e13"><span>Pular o menu ao abrir o app</span></label>${vConfig()}</div>`;
  if (menuView === 'new')
    return `<div class="menu"><div class="mn-top">${back}<h2>Nova carreira</h2></div><form class="mn-new" onsubmit="return newCareer(this)"><label>Novo time para treinar<input name="n" list="dl-career-clubs" autocomplete="off" placeholder="Buscar ou digitar o clube" required></label><datalist id="dl-career-clubs">${databaseClubNames()
      .map((n) => `<option value="${esc(n)}">`)
      .join(
        '',
      )}</datalist>${ncFields()}<button class="btn">Criar carreira com este clube</button></form></div>`;
  if (menuView === 'careers')
    return `<div class="menu"><div class="mn-top">${back}<h2>Minhas carreiras</h2></div><div class="mn-actions">${all.map((c) => `<button class="mn-btn" data-action="run" data-on="click" data-fn="menuOpen" data-s="${c.id}"><span>${esc(c.name)}${c.id === IX.cur ? ' ●' : ''}</span><small>${sum(c)}</small></button>`).join('')}</div>${archMenu()}</div>`;
  return `<div class="menu"><div class="mn-hero">${LOGO_SVG}<h1>Diário do Técnico</h1><p>Registro do seu modo carreira</p></div>
  <div class="mn-actions">
   ${last ? `<button class="mn-btn main" data-action="run" data-on="click" data-fn="menuOpen" data-s="${last.id}"><span>Continuar carreira</span><small><b>${esc(last.name)}</b> · ${sum(last)}</small></button>` : ''}
   <button class="mn-btn ${last ? '' : 'main'}" data-action="run" data-on="click" data-fn="menuGo" data-s="new"><span>Iniciar nova carreira</span></button>
   ${all.length > 1 ? `<button class="mn-btn" data-action="run" data-on="click" data-fn="menuGo" data-s="careers"><span>Minhas carreiras</span><small>${all.length} <span>carreiras</span></small></button>` : ''}
   <button class="mn-btn" data-action="run" data-on="click" data-fn="menuGo" data-s="config"><span>Configurações</span><small>Aparência, backup e mais</small></button>
  </div>
  ${deferredInstall ? `<div class="mn-tiles"><button class="mn-tile" data-action="run" data-on="click" data-fn="menuInstall"><span>Instalar app</span><small>Abrir pela tela inicial, mesmo sem internet</small></button></div>` : ''}
  <p class="mn-foot"><span>Versão</span> ${APP_VERSION}</p><div class="mn-deco" aria-hidden="true">${MN_DECO}</div></div>`;
}
let NEWS_QUIET = false,
  SEQC = null,
  HLQ = [],
  hlTimer = null,
  EDCACHE = [];
const T3 = (pt, en, es) => ({ pt, en, es })[appLanguage()] || pt;
const nrm = (x) => norm(String(x || ''));
function balanceData(season) {
  const d = S.data[season];
  if (!d) return null;
  const r = rec(d),
    ms = d.m || [],
    club = S.club,
    ap = r.j ? Math.round(((r.v * 3 + r.e) / (r.j * 3)) * 100) : 0,
    ps = {};
  (d.p || []).forEach((p) => {
    ps[p.k] = { n: p.n, s: sectorOf(p.pos), j: 0, g: 0, a: 0, r: [] };
  });
  ms.forEach((m) =>
    Object.entries(m.pl || {}).forEach(([k, v]) => {
      const o = ps[k];
      if (!o) return;
      o.j++;
      o.g += +v.g || 0;
      o.a += +v.a || 0;
      const n = +v.n;
      if (v.n !== '' && v.n != null && n > 0) o.r.push(n);
    }),
  );
  const L = Object.values(ps)
      .filter((o) => o.j > 0)
      .map((o) => Object.assign(o, { avg: o.r.length ? o.r.reduce((a, b) => a + b, 0) / o.r.length : 0 })),
    minR = Math.max(3, Math.ceil(ms.length * 0.1)),
    rated = L.filter((o) => o.r.length >= minR);
  const top = (a, f) => a.slice().sort((x, y) => f(y) - f(x))[0],
    pick = (s, n) =>
      rated
        .filter((o) => o.s === s)
        .sort((a, b) => b.avg - a.avg)
        .slice(0, n);
  const sc = top(L, (o) => o.g),
    as = top(L, (o) => o.a),
    T = d.t || [],
    tk = (t) => norm(t.tipo || ''),
    buys = T.filter((t) => tk(t) === 'compra'),
    sells = T.filter((t) => tk(t) === 'venda'),
    sum = (a) => a.reduce((x, t) => x + (+t.v || 0), 0);
  let win = null,
    loss = null,
    run = 0,
    best = 0;
  ms.forEach((m) => {
    const g = m.gp - m.gc;
    if (g > 0 && (!win || g > win.gp - win.gc)) win = m;
    if (g < 0 && (!loss || g < loss.gp - loss.gc)) loss = m;
    if (g >= 0) {
      run++;
      best = Math.max(best, run);
    } else run = 0;
  });
  const titles = seasonChampions(season).filter((x) => norm(x.club) === norm(club)),
    res = (d.res || []).filter((x) => x.r);
  return {
    season,
    club,
    r,
    ap,
    J: ms.length,
    sc: sc && sc.g > 0 ? sc : null,
    as: as && as.a > 0 ? as : null,
    cr: top(rated, (o) => o.avg),
    mg: top(L, (o) => o.j),
    xi: { GOL: pick('GOL', 1), DEF: pick('DEF', 4), MEI: pick('MEI', 3), ATQ: pick('ATQ', 3) },
    buys,
    sells,
    spend: sum(buys),
    income: sum(sells),
    bigBuy: top(buys, (t) => +t.v || 0),
    bigSell: top(sells, (t) => +t.v || 0),
    win,
    loss,
    best,
    titles,
    res,
    vice: res.find((x) => /vice/.test(norm(x.r))),
  };
}
function balanceHead(b) {
  const h = [...b.season].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7),
    pk = (a) => a[h % a.length],
    club = b.club;
  if (b.titles.length > 1)
    return [
      `${club} conquista ${b.titles.length} títulos na temporada ${b.season}`,
      `Temporada histórica: ${b.titles.map((x) => jc(x.competition)).join(', ')}.`,
    ];
  if (b.titles.length === 1) {
    const k = jc(b.titles[0].competition);
    return [
      pk([`${club} é campeão: ${k}`, `Taça na vitrine: ${club} vence ${k}`]),
      `A temporada ${b.season} termina com título e ${b.ap}% de aproveitamento.`,
    ];
  }
  if (b.vice) {
    const k = jc(b.vice.c);
    return [
      pk([`Quase lá: ${club} fica com o vice em ${k}`, `Vice em ${k} deixa gosto de quero mais`]),
      `Campanha de ${b.r.v}V ${b.r.e}E ${b.r.l}D e ${b.ap}% de aproveitamento.`,
    ];
  }
  const t =
    b.ap >= 70
      ? pk([`Temporada de destaque para o ${club}`, `${club} faz campanha de gala`])
      : b.ap >= 55
        ? pk([`${club} fecha a temporada com saldo positivo`, `Boa temporada para o ${club}`])
        : b.ap >= 40
          ? pk([`Temporada irregular para o ${club}`, `${club} oscila e termina no meio-termo`])
          : pk([`Temporada para esquecer no ${club}`, `${club} sofre e busca recomeço`]);
  return [
    t,
    `Foram ${b.r.j} jogos: ${b.r.v}V ${b.r.e}E ${b.r.l}D, com ${b.r.gp} gols marcados e ${b.r.gc} sofridos (${b.ap}% de aproveitamento).`,
  ];
}
function vBalance(season) {
  const b = balanceData(season);
  if (!b) return '';
  const [hl, bd] = balanceHead(b),
    f = (n) => String(n).replace('.', ',');
  const li = (k, v) => `<li><span>${k}</span><b>${v}</b></li>`,
    box = (t, i) => (i ? `<div class="ed-box"><h3>${t}</h3><ul class="bal-list">${i}</ul></div>` : '');
  const xi = ['GOL', 'DEF', 'MEI', 'ATQ']
    .filter((s) => b.xi[s].length)
    .map((s) => li(s, b.xi[s].map((o) => esc(o.n)).join(' · ')))
    .join('');
  const ind = [
    b.sc && li('Artilheiro', `${esc(b.sc.n)} · ${b.sc.g} gols`),
    b.as && li('Mais assistências', `${esc(b.as.n)} · ${b.as.a}`),
    b.cr && li('Craque da temporada', `${esc(b.cr.n)} · nota ${f(b.cr.avg.toFixed(1))}`),
    b.mg && li('Mais jogos', `${esc(b.mg.n)} · ${b.mg.j}`),
  ]
    .filter(Boolean)
    .join('');
  const mk =
    b.buys.length || b.sells.length
      ? [
          li('Compras', `${b.buys.length} · ${fm(b.spend)} M`),
          li('Vendas', `${b.sells.length} · ${fm(b.income)} M`),
          b.bigBuy && li('Maior contratação', `${esc(b.bigBuy.j)} · ${fm(+b.bigBuy.v || 0)} M`),
          b.bigSell && li('Maior venda', `${esc(b.bigSell.j)} · ${fm(+b.bigSell.v || 0)} M`),
        ]
          .filter(Boolean)
          .join('')
      : '';
  const mo = [
    b.win && li('Maior vitória', `${b.win.gp}–${b.win.gc} sobre ${esc(b.win.adv)}`),
    b.loss && li('Maior derrota', `${b.loss.gc}–${b.loss.gp} para ${esc(b.loss.adv)}`),
    b.best >= 4 && li('Maior sequência sem perder', `${b.best} jogos`),
  ]
    .filter(Boolean)
    .join('');
  const sal = b.r.gp - b.r.gc;
  return `<section class="paper-page"><header class="paper-masthead"><div class="paper-overline"><span>DIÁRIO DO TÉCNICO</span><span>EDIÇÃO ESPECIAL</span></div><div class="paper-underline"><span>Balanço da temporada</span><span>${esc(season)}</span></div></header>
  <article class="paper-story paper-lead"><div class="paper-story-meta"><span>${esc(b.club)}</span>${b.titles.length ? `<span>${b.titles.map((x) => trophy(x.competition, 20)).join(' ')}</span>` : ''}</div><h2>${esc(hl)}</h2><p>${esc(bd)}</p></article>
  ${box('Campanha', li('Jogos', b.r.j) + li('V · E · D', `${b.r.v} · ${b.r.e} · ${b.r.l}`) + li('Gols', `${b.r.gp}:${b.r.gc} (saldo ${sal > 0 ? '+' : ''}${sal})`) + li('Aproveitamento', b.ap + '%'))}
  ${box('Competições', b.res.map((x) => li(esc(jc(x.c)), esc(x.r))).join(''))}${box('Destaques individuais', ind)}${box('Time da temporada (4-3-3)', xi)}${box('Mercado', mk)}${box('Momentos', mo)}</section>`;
}
function showBalance(season) {
  document.querySelectorAll('.bal-modal').forEach((x) => x.remove());
  const el = document.createElement('div');
  el.className = 'bal-modal';
  el.innerHTML = `<div class="bal-wrap"><div class="bal-bar"><button type="button" class="btn" data-action="ev" data-ev-click="e14" data-p0="${esc(season)}">Salvar imagem</button>${navigator.share ? `<button type="button" class="chip2" data-action="ev" data-ev-click="e15" data-p0="${esc(season)}">Compartilhar</button>` : ''}<button type="button" class="chip2" data-action="ev" data-ev-click="e16">Fechar</button></div>${vBalance(season)}</div>`;
  document.body.appendChild(el);
}
async function saveBalanceImage(season, share) {
  const b = balanceData(season);
  if (!b) return;
  const [hl, bd] = balanceHead(b),
    W = 1080;
  let crest = null;
  const m = /src="([^"]+)"/.exec(clubBadge(S.club, 96) || '');
  if (m) {
    try {
      crest = await new Promise((ok, no) => {
        const im = new Image();
        im.onload = () => ok(im);
        im.onerror = no;
        im.src = m[1];
      });
    } catch (e) {}
  }
  const F = (w, s) => `${w} ${s}px 'Barlow Condensed','Arial Narrow',Arial,sans-serif`;
  const paint = (x, H) => {
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1d3557');
    g.addColorStop(1, '#0b1220');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#f4c542';
    x.fillRect(0, 0, W, 14);
    const wrap = (tx, X, Y, mw, lh) => {
      let line = '';
      String(tx)
        .split(' ')
        .forEach((w) => {
          const tt = line ? line + ' ' + w : w;
          if (x.measureText(tt).width > mw && line) {
            x.fillText(line, X, Y);
            Y += lh;
            line = w;
          } else line = tt;
        });
      if (line) {
        x.fillText(line, X, Y);
        Y += lh;
      }
      return Y;
    };
    if (crest) x.drawImage(crest, W - 190, 40, 130, 130);
    x.fillStyle = '#f4c542';
    x.font = F(700, 34);
    x.fillText('DIÁRIO DO TÉCNICO · EDIÇÃO ESPECIAL', 60, 90);
    x.fillStyle = '#fff';
    x.font = F(800, 76);
    let y = wrap(jc(b.club) + ' · ' + b.season, 60, 190, 860, 82);
    x.fillStyle = '#f4c542';
    x.font = F(700, 54);
    y = wrap(hl, 60, y + 34, 960, 62);
    x.fillStyle = '#cdd6e3';
    x.font = F(500, 36);
    y = wrap(bd, 60, y + 8, 960, 46) + 30;
    const cw = 240;
    [
      [b.r.j, 'jogos'],
      [`${b.r.v}-${b.r.e}-${b.r.l}`, 'V-E-D'],
      [`${b.r.gp}:${b.r.gc}`, 'gols'],
      [b.ap + '%', 'aproveit.'],
    ].forEach((cl, i) => {
      const X = 60 + i * cw;
      let s = 64;
      x.font = F(800, s);
      while (s > 32 && x.measureText(String(cl[0])).width > cw - 24) {
        s -= 4;
        x.font = F(800, s);
      }
      x.fillStyle = '#fff';
      x.fillText(String(cl[0]), X, y + 60);
      x.fillStyle = '#9fb0c8';
      x.font = F(500, 30);
      x.fillText(cl[1], X, y + 102);
    });
    y += 170;
    const line = (k, v) => {
      x.fillStyle = '#f4c542';
      x.font = F(700, 30);
      x.fillText(k, 60, y);
      x.fillStyle = '#fff';
      x.font = F(600, 38);
      y = wrap(v, 360, y, 660, 46) + 12;
    };
    if (b.titles.length) line('TÍTULOS', b.titles.map((t) => jc(t.competition)).join(', '));
    if (b.sc) line('ARTILHEIRO', `${b.sc.n} · ${b.sc.g} gols`);
    if (b.as) line('ASSISTÊNCIAS', `${b.as.n} · ${b.as.a}`);
    if (b.cr) line('CRAQUE', `${b.cr.n} · nota ${b.cr.avg.toFixed(1)}`);
    if (['GOL', 'DEF', 'MEI', 'ATQ'].some((s) => b.xi[s].length)) {
      y += 22;
      x.fillStyle = '#f4c542';
      x.font = F(700, 30);
      x.fillText('TIME DA TEMPORADA (4-3-3)', 60, y);
      y += 14;
      ['GOL', 'DEF', 'MEI', 'ATQ'].forEach((s) => {
        if (!b.xi[s].length) return;
        x.fillStyle = '#9fb0c8';
        x.font = F(700, 30);
        x.fillText(s, 60, y + 42);
        x.fillStyle = '#fff';
        x.font = F(500, 36);
        y = wrap(b.xi[s].map((o) => o.n).join(' · '), 150, y + 42, 870, 44) + 6;
      });
    }
    x.fillStyle = '#6f819c';
    x.font = F(500, 26);
    x.fillText('Diário do Técnico', 60, y + 60);
    return y + 90;
  };
  const tmp = document.createElement('canvas');
  tmp.width = W;
  tmp.height = 3000;
  const H = Math.max(1350, Math.ceil(paint(tmp.getContext('2d'), 3000))),
    cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  paint(cv.getContext('2d'), H);
  const blob = await new Promise((r) => cv.toBlob(r, 'image/png')),
    name = 'balanco-' + b.season.replace('/', '-') + '.png';
  if (share && navigator.canShare) {
    const fl = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare({ files: [fl] })) {
      try {
        await navigator.share({ files: [fl], title: 'Balanço da temporada ' + b.season });
        return;
      } catch (e) {}
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 1500);
}
var RKC = null;
function rankMap() {
  if (!RKC) {
    RKC = new Map();
    clubRankRows().forEach((r) => RKC.set(norm(r.name), r));
  }
  return RKC;
}
const REP = [
  [78, 'Mundial'],
  [62, 'Continental'],
  [45, 'Nacional'],
  [30, 'Regional'],
  [0, 'Local'],
];
const repOf = (p) => (REP.find((r) => p >= r[0]) || REP[REP.length - 1])[1];
const repNext = (p) => {
  const i = REP.findIndex((r) => p >= r[0]);
  return i > 0 ? { name: REP[i - 1][1], need: REP[i - 1][0] - p } : null;
};
function allRunnersUp() {
  const out = [];
  S.order.forEach((s) => {
    const d = S.data[s],
      seen = new Set();
    (d.res || []).forEach((x) => {
      if (/vice/.test(norm(x.r || ''))) {
        out.push({ season: s, competition: x.c, club: S.club });
        seen.add(norm(x.c));
      }
    });
    (d.champs || []).forEach((r) => {
      if (r && r.vice && r.competition && !seen.has(norm(r.competition))) {
        out.push({ season: s, competition: r.competition, club: r.vice });
        seen.add(norm(r.competition));
      }
    });
    ties(d).forEach((q) => {
      if (!/^Final/.test(q.base || '') || seen.has(norm(q.c))) return;
      if (q.res === 'avancou' && q.adv) out.push({ season: s, competition: q.c, club: q.adv });
      else if (q.res === 'eliminado') out.push({ season: s, competition: q.c, club: S.club });
    });
  });
  return out;
}
function clubRankRows() {
  const clubs = new Map(),
    add = (n) => {
      n = String(n || '').trim();
      if (!n || /^sele[cç][aã]o /i.test(n)) return;
      const k = norm(n);
      if (!clubs.has(k)) clubs.set(k, n);
    };
  databaseClubNames().forEach(add);
  add(S.club);
  S.order.forEach((s) => {
    const d = S.data[s];
    d.m.forEach((m) => add(m.adv));
    d.t.forEach((x) => add(x.cl));
    seasonChampions(s).forEach((x) => add(x.club));
  });
  const vices = allRunnersUp();
  vices.forEach((v) => add(v.club));
  const order = new Map(S.order.map((s, i) => [s, i])),
    titles = allChampions(),
    decay = (x) => Math.max(0.2, 1 - Math.max(0, S.order.length - 1 - (order.get(x.season) || 0)) * 0.1);
  return [...clubs.entries()]
    .map(([key, name]) => {
      let raw = 0,
        nt = 0,
        nv = 0;
      titles
        .filter((x) => norm(x.club) === key)
        .forEach((x) => {
          raw += compTitlePoints(x.competition) * decay(x);
          nt++;
        });
      vices
        .filter((x) => norm(x.club) === key)
        .forEach((x) => {
          raw += compTitlePoints(x.competition) * 0.4 * decay(x);
          nv++;
        });
      const base = baseClubPoints(name) * 0.85,
        bonus = Math.min(15, raw),
        points = Math.min(100, base + bonus);
      return {
        name,
        points: +points.toFixed(1),
        titles: nt,
        vices: nv,
        base: +base.toFixed(1),
        bonus: +bonus.toFixed(1),
        rep: repOf(base + bonus * 3),
        repPts: +(base + bonus * 3).toFixed(1),
      };
    })
    .sort(
      (a, b) =>
        b.points - a.points ||
        b.base - a.base ||
        b.titles - a.titles ||
        a.name.localeCompare(b.name, 'pt-BR'),
    )
    .map((x, i) => ({ ...x, rank: i + 1 }));
}
function vClubRank() {
  const rows = clubRankRows(),
    me = rows.find((x) => norm(x.name) === norm(S.club)),
    nx = me && repNext(me.repPts);
  const card = me
    ? `<div class="rk-me"><h3>Seu clube</h3><ul class="bal-list"><li><span>Posição</span><b>${me.rank}º</b></li><li><span>Nota</span><b>${me.points.toFixed(1)}</b></li><li><span>Reputação</span><b>${me.rep}</b></li>${nx ? `<li><span>Próximo nível</span><b>${nx.name} (faltam ${nx.need.toFixed(1)})</b></li>` : ''}</ul></div>`
    : '';
  return `<details class="stats-extra"><summary>Ranking de clubes</summary><p class="sub">A nota-base é uma estimativa própria do app para a grandeza e a força atual de cada clube, feita com referência em rankings reais, na tradição do clube e no nível da liga em que joga, e vai até 85. Títulos e vice-campeonatos registrados somam um bônus de até 15 pontos (o vice vale 40% do título e os mais antigos valem menos), então a nota máxima é 100. A reputação combina a nota-base com os títulos e vices, que pesam mais aqui, e evolui entre Local, Regional, Nacional, Continental e Mundial. Esta base é um retrato offline, não atualiza sozinha. <a href="https://www.iffhs.com/" target="_blank" rel="noopener">Referência IFFHS</a> · <a href="https://www.concacaf.com/competitions/champions-cup/news/toluca-fc-leads-the-latest-concacaf-club-rankings" target="_blank" rel="noopener">Referência CONCACAF</a></p>${card}<label>Buscar clube<input type="search" placeholder="Digite o nome do clube" data-action="ev" data-ev-input="e17"></label><div class="scroll"><table id="club-rank-table"><thead><tr><th>#</th><th>Clube</th><th>Reputação</th><th>Nota-base</th><th>Bônus</th><th>Nota</th><th>Títulos</th><th>Vices</th></tr></thead><tbody>${rows.map((x) => `<tr data-club="${esc(norm(x.name))}"><td>${x.rank}</td><td>${esc(x.name)}</td><td>${x.rep}</td><td>${x.base.toFixed(1)}</td><td>${x.bonus.toFixed(1)}</td><td><b>${x.points.toFixed(1)}</b></td><td>${x.titles}</td><td>${x.vices}</td></tr>`).join('')}</tbody></table></div></details>`;
}
function favInfo(adv) {
  const m = rankMap(),
    me = m.get(norm(S.club)),
    op = m.get(norm(adv));
  if (!me || !op) return null;
  const diff = me.points - op.points;
  return { label: diff >= 8 ? 'Favorito' : diff <= -8 ? 'Azarão' : 'Equilibrado', diff, me, op };
}
function updFav() {
  const f = document.getElementById('mf'),
    el = document.getElementById('fav');
  if (!f || !el) return;
  const n = f.elements.adv.value.trim(),
    i = n && favInfo(n);
  el.textContent = i
    ? `${i.label}: ${S.club} (${i.me.rank}º, nota ${i.me.points.toFixed(1)}) × ${n} (${i.op.rank}º, nota ${i.op.points.toFixed(1)})`
    : '';
}
function autoTie(force) {
  const f = document.getElementById('mf');
  if (!f || !f.elements.adv) return;
  const adv = f.elements.adv,
    aw = f.elements.away;
  if (f.dataset.autoAdv !== undefined) {
    if (adv.value === f.dataset.autoAdv) adv.value = '';
    if (f.dataset.autoSwap === '1') swapSides();
    delete f.dataset.autoAdv;
    delete f.dataset.autoSwap;
  }
  const c = f.elements.c.value.trim();
  let ph = f.elements.ph.value || '';
  if (force && f.dataset.noForce !== '1') {
    const o = ties().find((x) => x.c === c && x.legs.length === 1 && / – ida$/.test(x.legs[0].ph || ''));
    if (o) {
      const v = o.base + ' – volta';
      if ([...f.elements.ph.options].some((z) => z.value === v && !z.disabled)) {
        f.elements.ph.value = v;
        ph = v;
      }
    }
  }
  if (force) delete f.dataset.noForce;
  if (/ – volta$/.test(ph)) {
    const q = ties().find((x) => x.c === c && x.base === ph.replace(legRe, '') && x.legs.length === 1);
    if (q) {
      const p = q.legs[0];
      adv.value = p.adv;
      f.dataset.autoAdv = p.adv;
      const want = p.loc === 'Casa' ? '1' : '0';
      if (p.loc !== 'Neutro' && aw.value !== want) {
        swapSides();
        f.dataset.autoSwap = '1';
      }
    }
  }
  updVs();
  updRet();
}
function updStage() {
  updStageCore();
  applyCal();
  autoTie(true);
}
var CALM = '',
  CALSEL = '',
  CALEDIT = null,
  CALDRAFT = null;
const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];
function calMonth() {
  const b = seasonBounds(S.cur);
  if (!b.min) return '';
  if (!CALM || CALM < b.min.slice(0, 7) || CALM > b.max.slice(0, 7))
    CALM = (defaultMatchDate(S.cur) || b.min).slice(0, 7);
  return CALM;
}
function calNav(n) {
  const b = seasonBounds(S.cur),
    [y, m] = calMonth().split('-').map(Number),
    k = new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
  if (k >= b.min.slice(0, 7) && k <= b.max.slice(0, 7)) {
    CALM = k;
    CALSEL = '';
    CALEDIT = null;
    render();
  }
}
function calPick(dt) {
  CALSEL = CALSEL === dt ? '' : dt;
  CALEDIT = null;
  render();
}
function calJumpPick(dt) {
  const b = seasonBounds(S.cur);
  if (!b.min || dt < b.min || dt > b.max) return;
  const ym = dt.slice(0, 7);
  if (ym !== calMonth()) CALM = ym;
  calPick(dt);
}
function calStageState(c, editId) {
  const r = RULES[c],
    st = stagesFor(c, r ? r[1] : c ? ['Jogo único'] : ['']),
    used = [
      ...D()
        .m.filter((x) => x.c === c)
        .map((x) => x.ph),
      ...D()
        .cal.filter((x) => x.id !== editId && x.c === c)
        .map((x) => x.ph),
    ].filter(Boolean),
    last = Math.max(-1, ...used.map((x) => st.indexOf(x)).filter((i) => i >= 0));
  return { st, next: last + 1 };
}
function calStageOpts(c, sel, editId) {
  const { st, next } = calStageState(c, editId);
  return (
    '<option value="">— definir ao registrar —</option>' +
    st
      .filter(Boolean)
      .map(
        (x, i) =>
          `<option value="${esc(x)}"${x === sel ? ' selected' : !sel && i === next ? ' selected' : ''}${i < next && x !== sel ? ' disabled' : ''}>${esc(x)}${i < next && x !== sel ? ' · bloqueada' : ''}</option>`,
      )
      .join('')
  );
}
function calStages(sel) {
  const f = sel.form,
    id = f.elements.id.value;
  f.elements.ph.innerHTML = calStageOpts(sel.value, '', id);
}
function calPhaseTag(ph) {
  const s = String(ph || '').trim();
  if (!s) return '';
  let m = s.match(/^(?:Rodada|Jogo|Partida)\s+(\d+)/i);
  if (m) return `${m[1]}°R`;
  m = s.match(/^(\d+)[ªº°]\s*rodada/i);
  if (m) return `${m[1]}°R`;
  m = s.match(/^(\d+)[ªº°]\s*(?:fase|turno)/i);
  if (m) return `${m[1]}°F`;
  m = s.match(/(?:Fase preliminar|Fase)\s+(\d+)/i);
  if (m) return `${m[1]}°F`;
  if (/64-avos/i.test(s)) return '64A';
  if (/32-avos/i.test(s)) return '32A';
  if (/16-avos/i.test(s)) return '16A';
  if (/semifinal/i.test(s)) return 'SM';
  if (/quartas/i.test(s)) return 'QT';
  if (/oitavas/i.test(s)) return 'OT';
  if (/^final|^grande final/i.test(s)) return 'F';
  if (/playoff|repescagem/i.test(s)) return 'PO';
  if (/fase de grupos/i.test(s)) return 'FG';
  if (/fase de liga/i.test(s)) return 'FL';
  if (/pr[eé]-temporada/i.test(s)) return 'PRÉ';
  if (/amistoso/i.test(s)) return 'AM';
  return s.slice(0, 4).toUpperCase();
}
function calCompShort(c) {
  const n = norm(jc(c || ''));
  if (!n) return 'JOGO';
  if (/^(ligue [12]\b|la ?liga|premier league|serie [ab]\b|bundesliga|eredivisie|liga portugal|championship|brasileirao)/.test(n)) return 'LIGA';
  if (n.includes('torneio de pre-temporada')) return 'PRÉ';
  if (n.includes('supercopa da uefa')) return 'UEFA SC';
  if (/uefa champions|^champions league/.test(n)) return 'UCL';
  if (/uefa europa|^europa league/.test(n)) return 'UEL';
  if (/uefa conference|^conference league/.test(n)) return 'UECL';
  const sc = [
    ['community shield', 'ENG'],
    ['supercopa de espana', 'ESP'],
    ['supercopa da alemanha', 'GER'],
    ['supercoppa', 'ITA'],
    ['trophee des champions', 'FRA'],
    ['candido', 'POR'],
    ['cruyff', 'NED'],
    ['supercopa do brasil', 'BRA'],
  ].find((x) => n.includes(x[0]));
  if (sc) return sc[1] + ' SC';
  if (n.includes('champions')) return 'CHAMP';
  if (n.includes('europa league')) return 'EURO';
  if (n.includes('conference')) return 'CONF';
  if (n.includes('libertadores')) return 'LIBER';
  if (n.includes('sul-americana') || n.includes('sudamericana')) return 'SULA';
  if (n.includes('mundial') || n.includes('intercontinental')) return 'MUND';
  if (/supercopa|supertaca|super cup|shield|recopa|trophee/.test(n)) return 'SUPER';
  if (/amistoso|pre-temporada/.test(n)) return 'AMIST';
  if (/paulista|carioca|mineiro|gaucho/.test(n)) return 'ESTAD';
  if (/copa|cup|taca|pokal|coupe|coppa|beker/.test(n)) return 'COPA';
  if (/liga|league|serie|bundesliga|eredivisie|brasileir|premiership|championship/.test(n)) return 'LIGA';
  return jc(c || 'JOGO')
    .slice(0, 5)
    .toUpperCase();
}
// Uniformes e cores originais dos principais clubes (plain | sleeves | vstripes | hstripes | band)
const CLUB_KITS_RAW = [
  ['Valencia|Valencia CF', '#f4f6f8', '#14181f', '#14181f', 'sleeves', '#e07a22'],
  ['Barcelona|FC Barcelona', '#154284', '#a50044', '#f5c542', 'vstripes', '#22b573'],
  ['Real Madrid', '#f7f8fa', '#d4a73a', '#1a2230', 'plain', '#2e8540'],
  ['Atlético de Madrid|Atletico Madrid', '#cb2833', '#f4f6fa', '#ffffff', 'vstripes', '#228b5b'],
  ['Sevilla', '#f5f7fa', '#d92b3a', '#d92b3a', 'sleeves', '#f0b429'],
  ['Athletic Club|Athletic Bilbao', '#c81d25', '#f5f7fa', '#ffffff', 'vstripes', '#1f2937'],
  ['Real Betis', '#1e8c4c', '#f5f7fa', '#ffffff', 'vstripes', '#e07a22'],
  ['Real Sociedad', '#1d5bbf', '#f5f7fa', '#ffffff', 'vstripes', '#e07a22'],
  ['Villarreal', '#f2c938', '#173b6c', '#173b6c', 'plain', '#2563eb'],
  ['Girona', '#cf2632', '#f5f7fa', '#ffffff', 'vstripes', '#2563eb'],
  ['Celta de Vigo', '#7bb6e8', '#f5f7fa', '#12263f', 'plain', '#d97706'],
  ['Osasuna|Mallorca', '#b91c1c', '#172554', '#ffffff', 'plain', '#eab308'],
  ['Rayo Vallecano', '#f5f7fa', '#dc2626', '#111827', 'band', '#2563eb'],
  ['Getafe|Espanyol', '#1d4ed8', '#f5f7fa', '#ffffff', 'vstripes', '#eab308'],
  ['Las Palmas', '#facc15', '#1d4ed8', '#172554', 'plain', '#16a34a'],
  ['Alavés|Deportivo La Coruña', '#1d4ed8', '#f5f7fa', '#ffffff', 'vstripes', '#dc2626'],
  ['Real Valladolid', '#6d28d9', '#f5f7fa', '#ffffff', 'vstripes', '#eab308'],
  ['Arsenal|Arsenal FC', '#d01326', '#f5f7fa', '#ffffff', 'sleeves', '#22b573'],
  ['Chelsea', '#124494', '#f5f7fa', '#ffffff', 'plain', '#f0b429'],
  ['Liverpool', '#c8102e', '#f4f6f8', '#ffffff', 'plain', '#26a65b'],
  ['Manchester City|Man City', '#6cabdd', '#f5f7fa', '#10253f', 'plain', '#e07a22'],
  ['Manchester United|Man United|Manchester Utd', '#c70101', '#14181f', '#ffffff', 'plain', '#22b573'],
  ['Tottenham|Spurs', '#f5f7fa', '#132257', '#132257', 'sleeves', '#eab308'],
  ['Newcastle United|Newcastle', '#14181f', '#f5f7fa', '#ffffff', 'vstripes', '#22b573'],
  ['Aston Villa|West Ham|West Ham United|Burnley', '#7a263a', '#87bfe8', '#ffffff', 'sleeves', '#22b573'],
  ['Brighton|Brighton & Hove Albion', '#0057b8', '#f5f7fa', '#ffffff', 'vstripes', '#eab308'],
  ['Everton|Leicester City|Leicester', '#003399', '#f5f7fa', '#ffffff', 'plain', '#e07a22'],
  ['Fulham', '#f5f7fa', '#14181f', '#14181f', 'sleeves', '#22b573'],
  ['Wolves|Wolverhampton Wanderers', '#fdb913', '#14181f', '#14181f', 'sleeves', '#2563eb'],
  ['Crystal Palace', '#1b458f', '#c4122e', '#ffffff', 'vstripes', '#eab308'],
  ['Bournemouth|AFC Bournemouth', '#b50e12', '#14181f', '#ffffff', 'vstripes', '#22b573'],
  ['Brentford|Southampton|Sunderland|Stoke City', '#d01326', '#f5f7fa', '#ffffff', 'vstripes', '#1e293b'],
  ["Nottingham Forest|Nott'm Forest", '#dd0000', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Leeds United', '#f5f7fa', '#1d428a', '#1d428a', 'plain', '#eab308'],
  ['Ipswich Town', '#1d4ed8', '#f5f7fa', '#ffffff', 'plain', '#16a34a'],
  ['Milan|AC Milan', '#c4161c', '#141414', '#ffffff', 'vstripes', '#84cc16'],
  ['Inter de Milão|Inter', '#0f4aa3', '#141414', '#ffffff', 'vstripes', '#eab308'],
  ['Juventus|Udinese', '#f5f7fa', '#14181f', '#111827', 'vstripes', '#22b573'],
  ['Napoli', '#1992d4', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Roma', '#8e1f2f', '#f0b429', '#f5c542', 'plain', '#22b573'],
  ['Lazio', '#7cc3ec', '#f5f7fa', '#0f2540', 'plain', '#eab308'],
  ['Atalanta', '#17458f', '#141414', '#ffffff', 'vstripes', '#eab308'],
  ['Fiorentina', '#5b2c83', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Bologna|Genoa', '#9e1b32', '#16284c', '#ffffff', 'vstripes', '#eab308'],
  ['Torino', '#7c1c24', '#f5f7fa', '#ffffff', 'plain', '#22b573'],
  ['Parma', '#f5f7fa', '#1d4ed8', '#111827', 'band', '#eab308'],
  ['Como', '#1e56a0', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Sampdoria', '#1b54a8', '#f5f7fa', '#ffffff', 'band', '#eab308'],
  ['Bayern de Munique', '#dc052d', '#f5f7fa', '#ffffff', 'plain', '#1e293b'],
  ['Borussia Dortmund', '#fde100', '#14181f', '#14181f', 'sleeves', '#e07a22'],
  ['Bayer Leverkusen', '#e32221', '#14181f', '#ffffff', 'sleeves', '#22b573'],
  ['RB Leipzig', '#f5f7fa', '#dd0741', '#dd0741', 'sleeves', '#1e3a8a'],
  ['Eintracht Frankfurt', '#14181f', '#d91c24', '#ffffff', 'vstripes', '#eab308'],
  ['Stuttgart', '#f5f7fa', '#e32219', '#14181f', 'band', '#22b573'],
  ['Wolfsburg|Werder Bremen', '#1f9d55', '#f5f7fa', '#ffffff', 'plain', '#e07a22'],
  ["Borussia M'gladbach|Hamburgo", '#f5f7fa', '#161c24', '#14181f', 'plain', '#22b573'],
  ['Freiburg|Union Berlin', '#c81d25', '#f5f7fa', '#ffffff', 'sleeves', '#1e293b'],
  ['Hoffenheim|Schalke 04', '#005ca9', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Paris Saint-Germain|PSG', '#132448', '#ce1b28', '#ffffff', 'band', '#22b573'],
  ['Lyon', '#f5f7fa', '#163a8c', '#163a8c', 'band', '#f0b429', '#d11f2f'],
  ['Marseille', '#f5f7fa', '#2faee0', '#103654', 'sleeves', '#eab308'],
  ['Monaco', '#d91c24', '#f5f7fa', '#ffffff', 'sleeves', '#eab308'],
  ['Lille|Reims|Nice|Lens|Rennes', '#c81d25', '#18202c', '#ffffff', 'sleeves', '#eab308'],
  ['Saint-Étienne', '#15803d', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Nantes', '#facc15', '#15803d', '#14532d', 'vstripes', '#2563eb'],
  ['Metz', '#7a1c32', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Bordeaux', '#132247', '#f5f7fa', '#ffffff', 'band', '#e07a22'],
  ['Strasbourg', '#1d5bbf', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Toulouse', '#5e2b82', '#f5f7fa', '#ffffff', 'vstripes', '#eab308'],
  ['Benfica|Braga', '#d41920', '#f5f7fa', '#ffffff', 'sleeves', '#1e293b'],
  ['Porto|FC Porto', '#134ea2', '#f4f7fb', '#ffffff', 'vstripes', '#e07a22'],
  ['Sporting CP|Celtic', '#1b8a4b', '#f5f7fa', '#111827', 'hstripes', '#e07a22'],
  ['Ajax', '#f5f7fa', '#d2122e', '#ffffff', 'vstripes', '#1e293b'],
  ['PSV|Feyenoord', '#d2122e', '#f5f7fa', '#ffffff', 'vstripes', '#1e293b'],
  ['Rangers', '#1b458f', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Galatasaray', '#a90432', '#fdb912', '#ffffff', 'vstripes', '#22b573'],
  ['Fenerbahçe', '#132b5e', '#f7d117', '#ffffff', 'vstripes', '#22b573'],
  ['Beşiktaş', '#f5f7fa', '#14181f', '#14181f', 'vstripes', '#22b573'],
  ['Flamengo|Vitória|Sport|Athletico Paranaense', '#c8102e', '#141414', '#ffffff', 'hstripes', '#2b7de9'],
  ['Palmeiras|Goiás', '#006437', '#f5f7fa', '#ffffff', 'plain', '#2563eb'],
  ['São Paulo', '#f5f7fa', '#c8102e', '#14181f', 'band', '#2563eb', '#14181f'],
  ['Corinthians|Vasco da Gama|Ponte Preta', '#f5f7fa', '#14181f', '#14181f', 'band', '#e07a22'],
  ['Santos', '#f5f7fa', '#14181f', '#14181f', 'plain', '#2563eb'],
  ['Grêmio', '#1d7ec2', '#14181f', '#ffffff', 'vstripes', '#eab308'],
  ['Internacional', '#c8102e', '#f5f7fa', '#ffffff', 'plain', '#1e293b'],
  ['Cruzeiro', '#14489c', '#f5f7fa', '#ffffff', 'plain', '#eab308'],
  ['Atlético Mineiro|Botafogo|Ceará', '#14181f', '#f5f7fa', '#ffffff', 'vstripes', '#e07a22'],
  ['Fluminense', '#7a1c2e', '#136f43', '#ffffff', 'vstripes', '#2563eb'],
  ['Bahia|Fortaleza', '#174896', '#cf202e', '#ffffff', 'vstripes', '#eab308'],
  ['Bragantino', '#f5f7fa', '#d11f2f', '#14181f', 'plain', '#1e293b'],
  ['Coritiba|Juventude', '#157347', '#f5f7fa', '#14532d', 'hstripes', '#2563eb'],
  ['Criciúma', '#facc15', '#14181f', '#14181f', 'hstripes', '#2563eb'],
  ['Boca Juniors', '#132d63', '#f2c11d', '#ffffff', 'band', '#22b573'],
  ['River Plate', '#f5f7fa', '#d11f2f', '#14181f', 'band', '#22b573'],
  ['Racing Club', '#59ace0', '#f5f7fa', '#0f2540', 'vstripes', '#eab308'],
  ['Independiente|Peñarol', '#c81d25', '#f5f7fa', '#ffffff', 'plain', '#1e293b'],
  ['San Lorenzo', '#182e5c', '#c81d25', '#ffffff', 'vstripes', '#eab308'],
  ['Nacional (URU)|Vélez Sarsfield', '#f5f7fa', '#163a8c', '#163a8c', 'band', '#e07a22'],
  ['Colo-Colo|LDU Quito', '#f5f7fa', '#14181f', '#14181f', 'plain', '#eab308'],
  ['Atlético Nacional', '#168a45', '#f5f7fa', '#ffffff', 'vstripes', '#eab308'],
  ['Independiente del Valle', '#1b3668', '#14181f', '#ffffff', 'vstripes', '#e07a22'],
];
let CLUB_KITS = null;
function clubKitOf(name, isMe) {
  if (!CLUB_KITS) {
    CLUB_KITS = {};
    CLUB_KITS_RAW.forEach(([names, c1, c2, num, pat, gk1, c3]) => {
      names.split('|').forEach((nm) => {
        CLUB_KITS[norm(nm)] = { c1, c2, num, pat, gk1: gk1 || '#e07a22', c3 };
      });
    });
    CLUB_KITS[norm('Peñarol')] = {
      c1: '#f2c11d',
      c2: '#14181f',
      num: '#ffffff',
      pat: 'vstripes',
      gk1: '#2563eb',
    };
  }
  const k = CLUB_KITS[norm(name || '')];
  if (k) return k;
  if (isMe && okHex(S.cor1)) {
    const c1 = S.cor1,
      c2 = okHex(S.cor2) ? S.cor2 : '#f4f6f8';
    return {
      c1,
      c2,
      num: txtOn(c1),
      pat: c2.toLowerCase() !== c1.toLowerCase() ? 'sleeves' : 'plain',
      gk1: '#e07a22',
    };
  }
  const c1 = hueOf(name || 'Clube');
  return { c1, c2: '#f4f6f8', num: '#ffffff', pat: 'plain', gk1: '#e07a22' };
}
let kitUid = 0;
function kitSvg(nr, isGK) {
  const k = clubKitOf(S.club, true),
    id = 'kt' + ++kitUid,
    body = isGK ? k.gk1 || '#e07a22' : k.c1,
    trim = isGK ? '#18202c' : k.c2,
    numC = isGK ? txtOn(body) : k.num,
    pat = isGK ? 'plain' : k.pat;
  let pr = '';
  if (pat === 'vstripes')
    pr = `<rect x="21" y="10" width="6.5" height="48" fill="${trim}"/><rect x="36.5" y="10" width="6.5" height="48" fill="${trim}"/>`;
  else if (pat === 'hstripes')
    pr = `<rect x="14" y="17" width="36" height="6.5" fill="${trim}"/><rect x="14" y="30" width="36" height="6.5" fill="${trim}"/><rect x="14" y="43" width="36" height="6.5" fill="${trim}"/>`;
  else if (pat === 'band')
    pr = `<rect x="14" y="21" width="36" height="5" fill="${k.c3 || trim}"/><rect x="14" y="26" width="36" height="5" fill="${trim}"/>`;
  const slv = pat === 'sleeves' ? trim : body,
    nbg =
      pat === 'vstripes' || pat === 'hstripes'
        ? `<rect x="20" y="22" width="24" height="20" rx="4" fill="${body}" fill-opacity=".84"/>`
        : '';
  return `<svg class="fc-kit" viewBox="0 0 64 60" aria-hidden="true"><defs><clipPath id="${id}"><path d="M18 11 L25 8 C28 13 36 13 39 8 L46 11 L58 21 L52 31 L46 27 V53 C46 54.5 44.8 55.5 43.2 55.5 H20.8 C19.2 55.5 18 54.5 18 53 V27 L12 31 L6 21 Z"/></clipPath></defs><g clip-path="url(#${id})"><rect x="0" y="0" width="64" height="60" fill="${body}"/>${pr}<rect x="0" y="8" width="18" height="26" fill="${slv}"/><rect x="46" y="8" width="18" height="26" fill="${slv}"/></g><path d="M18 11 L25 8 C28 13 36 13 39 8 L46 11 L58 21 L52 31 L46 27 V53 C46 54.5 44.8 55.5 43.2 55.5 H20.8 C19.2 55.5 18 54.5 18 53 V27 L12 31 L6 21 Z" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="1.6"/><path d="M25 8 C28 13.5 36 13.5 39 8" fill="none" stroke="${trim}" stroke-width="2.4"/>${nbg}<text x="32" y="38.5" text-anchor="middle" fill="${numC}" font-family="'Barlow Condensed',Barlow,sans-serif" font-weight="700" font-size="19">${nr ? esc(String(nr)) : '–'}</text></svg>`;
}
function clubCode3(name) {
  const ws = String(name || 'CLB')
    .trim()
    .split(/[\s-]+/)
    .filter((w) => w && !/^(?:de|da|do|dos|das|del|la|el|fc|cf|ac|sc|cd|ud|rc|rcd|afc)$/i.test(w));
  const u = ws.length
    ? ws
    : String(name || 'CLB')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
  if (!u.length) return 'CLB';
  if (u.length === 1) return u[0].slice(0, 3).toUpperCase();
  return (u[0][0] + u[1].slice(0, 2)).toUpperCase();
}
function calShieldSvg(name, hid) {
  const k = clubKitOf(name, false),
    id = 'cs' + ++kitUid,
    ini = clubCode3(name),
    st =
      k.pat === 'vstripes' || k.pat === 'hstripes'
        ? `<rect x="11" y="3" width="5" height="28" fill="${k.c2}" opacity=".9"/><rect x="20" y="3" width="5" height="28" fill="${k.c2}" opacity=".9"/>`
        : `<path d="M18 3 L32 3 L32 33 L18 33 Z" fill="${k.c2}" opacity=".22"/>`;
  return `<svg class="fc-crest-svg"${hid ? ' style="display:none"' : ''} viewBox="0 0 36 36" aria-label="${esc(name)}"><defs><clipPath id="${id}"><path d="M5,4 L31,4 L31,19 C31,27 24,32 18,34 C12,32 5,27 5,19 Z"/></clipPath></defs><g clip-path="url(#${id})"><rect x="3" y="2" width="30" height="33" fill="${k.c1}"/>${st}<rect x="3" y="13" width="30" height="10" fill="rgba(8,15,28,.75)"/></g><path d="M5,4 L31,4 L31,19 C31,27 24,32 18,34 C12,32 5,27 5,19 Z" fill="none" stroke="rgba(255,255,255,.78)" stroke-width="1.7"/><text x="18" y="21" text-anchor="middle" fill="#fff" font-family="'Barlow Condensed',Barlow,sans-serif" font-weight="700" font-size="9.2" letter-spacing=".3">${esc(ini)}</text></svg>`;
}
function calCrest(name) {
  const key = 'club:' + norm(name),
    custom = (CLUB_DB.images && CLUB_DB.images[norm(name)]) || (S.img && S.img[key]);
  if (typeof custom === 'string' && custom.startsWith('data:image/'))
    return `<img class="fc-crest-img" src="${custom}" alt="${esc(name)}">`;
  const f = clubBadgeFile(name);
  if (f)
    return (
      `<img class="fc-crest-img" src="./assets/clubs/${f}" alt="${esc(name)}" loading="lazy" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block'">` +
      calShieldSvg(name, true)
    );
  return calShieldSvg(name, false);
}
function calSave(f) {
  const o = Object.fromEntries(new FormData(f)),
    d = D();
  d.cal = Array.isArray(d.cal) ? d.cal : [];
  if (!validMatchDate(o.date, S.cur) || !(o.adv || '').trim()) return false;
  const id = o.id || '',
    conflict = d.cal.some((x) => x.id !== id && x.date === o.date) || d.m.some((x) => x.date === o.date);
  if (conflict) {
    alert('Já existe uma partida ou compromisso nessa data. Escolha outra data.');
    return false;
  }
  const e = {
      id: id || 'c-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      date: o.date,
      adv: o.adv.trim(),
      c: (o.c || '').trim(),
      ph: o.ph || '',
      loc: o.loc || 'Casa',
    },
    i = d.cal.findIndex((x) => x.id === e.id);
  if (i >= 0) d.cal[i] = e;
  else d.cal.push(e);
  d.calMonths = Object.assign({}, d.calMonths, { [e.date.slice(0, 7)]: 1 });
  CALEDIT = null;
  CALM = e.date.slice(0, 7);
  CALSEL = '';
  save();
  render();
  return false;
}
function calDel(id) {
  const d = D();
  bub('Apagar este lembrete?', () => {
    d.cal = (d.cal || []).filter((x) => x.id !== id);
    save();
    render();
  });
}
function calEdit(id) {
  const e = (D().cal || []).find((x) => x.id === id);
  if (!e) return;
  CALEDIT = id;
  CALSEL = e.date;
  render();
}
function calUse(id) {
  const e = (D().cal || []).find((x) => x.id === id);
  if (!e) return;
  CALDRAFT = e;
  tab = 'partidas';
  sub.pm = 'r';
  fo.m = true;
  render();
  setTimeout(() => {
    const f = document.getElementById('mf');
    if (f) f.scrollIntoView({ block: 'center' });
  }, 150);
}
function calDone(m, f) {
  const d = D(),
    cid = f && f.dataset ? f.dataset.calId : '';
  if (cid || (d.cal || []).some((e) => e.date === m.date))
    d.calMonths = Object.assign({}, d.calMonths, { [(m.date || '').slice(0, 7)]: 1 });
  d.cal = (d.cal || []).filter(
    (e) => e.id !== cid && !(e.date === m.date && norm(e.adv) === norm(m.adv) && e.c === m.c),
  );
}
function calChips() {
  const l = (D().cal || [])
    .slice()
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .slice(0, 4);
  return l.length
    ? `<div class="cal-chips"><small>Agendados:</small>${l.map((e) => `<button type="button" class="chip2" data-action="run" data-on="click" data-fn="calUse" data-s="${esc(e.id)}">${e.date.slice(8, 10)}/${e.date.slice(5, 7)} ${esc(e.adv)}</button>`).join('')}</div>`
    : '';
}
function applyCal() {
  const e = CALDRAFT;
  if (!e) return;
  CALDRAFT = null;
  const f = document.getElementById('mf');
  if (!f) return;
  if (e.c && [...f.elements.c.options].some((o) => o.value === e.c) && f.elements.c.value !== e.c) {
    f.elements.c.value = e.c;
    updStageCore();
  }
  if (e.ph && [...f.elements.ph.options].some((o) => o.value === e.ph && !o.disabled))
    f.elements.ph.value = e.ph;
  if (e.date) f.elements.date.value = e.date;
  if (e.adv) f.elements.adv.value = e.adv;
  const want = e.loc === 'Fora' ? '1' : '0';
  if (e.loc !== 'Neutro' && f.elements.away.value !== want) swapSides();
  f.dataset.calId = e.id;
  f.dataset.noForce = '1';
}
function calByDate(v) {
  const f = document.getElementById('mf');
  if (!f) return;
  const l = (D().cal || []).filter((e) => e.date === v);
  if (l.length === 1 && !f.elements.adv.value.trim()) {
    CALDRAFT = l[0];
    applyCal();
    updVs();
    updRet();
  }
}
const TODAY = () => {
  const n = new Date();
  return (
    n.getFullYear() +
    '-' +
    String(n.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(n.getDate()).padStart(2, '0')
  );
};
function vCal() {
  const d = D(),
    b = seasonBounds(S.cur),
    comps = d.res.map((x) => x.c);
  if (!b.min) return '<p class="empty">O calendário funciona com temporadas no formato 2026/27 ou 2026.</p>';
  d.cal = Array.isArray(d.cal) ? d.cal : [];
  const ym = calMonth(),
    [y, mo] = ym.split('-').map(Number),
    lead = new Date(Date.UTC(y, mo - 1, 1, 12)).getUTCDay(),
    days = new Date(Date.UTC(y, mo, 0)).getUTCDate(),
    prevDays = new Date(Date.UTC(y, mo - 1, 0)).getUTCDate(),
    tot = Math.ceil((lead + days) / 7) * 7,
    td = TODAY();
  const prevOk = new Date(Date.UTC(y, mo - 2, 1)).toISOString().slice(0, 7) >= b.min.slice(0, 7),
    nextOk = new Date(Date.UTC(y, mo, 1)).toISOString().slice(0, 7) <= b.max.slice(0, 7);
  const cells = [];
  for (let idx = 0; idx < tot; idx++) {
    const off0 = idx - lead + 1;
    let dn = off0,
      adj = false,
      dt = '';
    if (off0 < 1) {
      dn = prevDays + off0;
      adj = true;
      dt = new Date(Date.UTC(y, mo - 2, dn)).toISOString().slice(0, 10);
    } else if (off0 > days) {
      dn = off0 - days;
      adj = true;
      dt = new Date(Date.UTC(y, mo, dn)).toISOString().slice(0, 10);
    } else dt = `${ym}-${String(dn).padStart(2, '0')}`;
    const off = dt < b.min || dt > b.max,
      pl = d.m.filter((m) => m.date === dt),
      sc = d.cal.filter((e) => e.date === dt),
      gm = pl[0] || sc[0] || null,
      phRaw = (pl[0] && pl[0].ph) || (sc[0] && sc[0].ph) || '',
      phTxt = phRaw ? calPhaseTag(phRaw) : '';
    let body = '',
      rc = '',
      loc = '';
    if (gm) {
      const played = pl.length > 0,
        lc = gm.loc || 'Casa';
      rc = played ? (gm.gp > gm.gc ? 'rw' : gm.gp < gm.gc ? 'rl' : 're') : 'rs';
      loc = lc === 'Fora' ? '✈' : lc === 'Neutro' ? '⚑' : '🏠';
      body = `<div class="fc-cd-body"><div class="fc-cd-crest">${calCrest(gm.adv)}</div><b class="fc-sc">${played ? gm.gp + '-' + gm.gc : 'vs'}</b><span class="fc-comp-lbl">${esc(calCompShort(gm.c))}</span></div>`;
    }
    const cls = [
      'fc-cd',
      adj ? 'adj' : '',
      off ? 'off' : '',
      gm ? 'has-game' : '',
      rc,
      dt === td ? 'today' : '',
      CALSEL === dt ? 'on' : '',
      idx >= tot - 7 ? 'last-row' : '',
    ]
      .filter(Boolean)
      .join(' ');
    cells.push(
      `<button type="button" class="${cls}"${off ? ' disabled' : ''} data-action="run" data-on="click" data-fn="${adj ? 'calJumpPick' : 'calPick'}" data-s="${dt}"><div class="fc-cd-top"><span class="fc-day-n">${dn}</span>${loc ? `<span class="cal-loc">${loc}</span>` : ''}</div>${body}</button>`,
    );
  }
  let panel = '';
  const isNew = CALSEL === 'new';
  if (CALSEL && !d.m.some((m) => m.date === CALSEL)) {
    const sc = d.cal.filter((e) => e.date === CALSEL),
      pl = d.m.filter((m) => m.date === CALSEL),
      ed = CALEDIT && d.cal.find((e) => e.id === CALEDIT),
      c0 = ed ? ed.c : comps[0] || '';
    panel = `<div class="cal-modal" data-action="calBg" data-s="${CALSEL}"><div class="rk-me cal-day cal-sheet"><button type="button" class="chip2 cal-x" data-action="run" data-on="click" data-fn="calPick" data-s="${CALSEL}">Fechar</button><h3>${isNew ? 'Novo jogo' : CALSEL.slice(8, 10) + '/' + CALSEL.slice(5, 7) + '/' + CALSEL.slice(0, 4)}</h3>${pl
      .map((m) => {
        const rs = m.gp > m.gc ? ['w', 'V'] : m.gp < m.gc ? ['l', 'D'] : ['e', 'E'];
        return `<div class="cal-item">${calCrest(m.adv)}<div><b>${esc(S.club)} ${m.gp} × ${m.gc} ${esc(m.adv)}</b><small>${esc(jc(m.c || ''))}${m.ph ? ' · ' + esc(m.ph) : ''} · ${esc(m.loc || 'Casa')} (registrado)</small></div><span class="fc-rb ${rs[0]}">${rs[1]}</span></div>`;
      })
      .join(
        '',
      )}${sc.map((e) => `<div class="cal-item">${calCrest(e.adv)}<div><b>${esc(e.adv)}</b><small>${esc(jc(e.c || 'Sem competição'))}${e.ph ? ' · ' + esc(e.ph) : ''} · ${esc(e.loc)}</small></div><button type="button" class="sm" data-action="run" data-on="click" data-fn="calUse" data-s="${esc(e.id)}">Registrar</button><button type="button" class="sm" data-action="run" data-on="click" data-fn="calEdit" data-s="${esc(e.id)}">Editar</button><button type="button" class="x" aria-label="Remover do calendário" data-action="run" data-on="click" data-fn="calDel" data-s="${esc(e.id)}">✕</button></div>`).join('')}
    ${!ed && sc.length ? '' : `<form class="cal-form" data-action="calForm">${ed || isNew ? `<label>Data<input type="date" name="date" value="${isNew ? '' : CALSEL}" min="${b.min}" max="${b.max}" required></label>` : `<input type="hidden" name="date" value="${CALSEL}">`}<input type="hidden" name="id" value="${ed ? esc(ed.id) : ''}"><label>Competição<select name="c" data-action="calStg">${comps.map((c) => `<option${c === c0 ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label><label>Rodada / fase<select name="ph">${calStageOpts(c0, ed ? ed.ph : '', ed ? ed.id : '')}</select></label><label>Adversário<input name="adv" list="dl-times" autocomplete="off" placeholder="Selecionar" value="${ed ? esc(ed.adv) : ''}" required></label><label>Local<select name="loc">${['Casa', 'Fora', 'Neutro'].map((x) => `<option${ed && ed.loc === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label><button class="btn">${ed ? 'Salvar alteração' : 'Adicionar ao calendário'}</button></form>`}</div></div>`;
  }
  const mLbl = MESES[mo - 1][0].toUpperCase() + MESES[mo - 1].slice(1) + ' ' + y,
    month = d.m.filter((m) => (m.date || '').slice(0, 7) === ym).sort((p, q) => p.date.localeCompare(q.date)),
    cnt = [month.length, month.filter((m) => m.gp > m.gc).length, month.filter((m) => m.gp === m.gc).length, month.filter((m) => m.gp < m.gc).length],
    g = d.m.find((m) => m.date === CALSEL) || month[month.length - 1];
  const card = g
    ? `<div class="cal-card ${g.gp > g.gc ? 'rw' : g.gp < g.gc ? 'rl' : 're'}"><div>${esc(jc(g.c || 'Sem competição'))} · ${g.date.slice(8, 10)}/${g.date.slice(5, 7)} · ${esc(g.loc || 'Casa')}</div>${g.ph ? `<span class="cal-rd">${esc(g.ph)}</span>` : ''}<div class="cal-vs"><div>${calCrest(S.club)}<b>${esc(S.club)}</b></div><strong>${g.gp} × ${g.gc}</strong><div>${calCrest(g.adv)}<b>${esc(g.adv)}</b></div></div></div>`
    : '';
  return `<div class="fc-cal-top"><button type="button" class="fc-nav-btn" data-action="run" data-on="click" data-fn="calNav" data-n="-1"${prevOk ? '' : ' disabled'} aria-label="Mês anterior">‹</button><h2>${mLbl}</h2><button type="button" class="fc-nav-btn" data-action="run" data-on="click" data-fn="calNav" data-n="1"${nextOk ? '' : ' disabled'} aria-label="Próximo mês">›</button></div><div class="cal-sum">${['Jogos', 'Vitórias', 'Empates', 'Derrotas'].map((t, i) => `<div><b>${cnt[i]}</b>${t}</div>`).join('')}</div><div class="fc-cal-panel"><div class="fc-cal-dow">${['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'].map((x) => `<span>${x}</span>`).join('')}</div><div class="fc-cal-grid">${cells.join('')}</div></div>${card}<button type="button" class="cal-plus" aria-label="Adicionar jogo" data-action="run" data-on="click" data-fn="calPick" data-s="new">+</button>${panel}`;
}
function vPartidas() {
  if (sub.pm !== 'e') {
    lnSel = null;
    if (lpSlot != null) {
      lpSlot = null;
      lpShow();
    }
  }
  return (
    pills(
      'pm',
      [
        ['r', 'Registrar'],
        ['c', 'Calendário'],
        ['e', 'Escalação'],
      ],
      'r',
    ) + (sub.pm === 'e' ? vLineup() : sub.pm === 'c' ? vCal() : vPartidasBase())
  );
}
function vRank() {
  return vRankBase() + goalsBox();
}
function isGone(k) {
  const ref = [...S.order].reverse().find((s) => S.data[s].p.length);
  return !ref || !S.data[ref].p.some((p) => p.k === k && !p.out);
}
var CL = { busy: false, msg: '', err: false, timer: null, conflict: null, last: 0 };
const CLOUD_DEFAULT = { key: '', db: '' };
const cloudCfg = () => {
  const c = IX.cloud || {};
  return {
    key: String(c.key || CLOUD_DEFAULT.key || '').trim(),
    db: String(c.db || CLOUD_DEFAULT.db || '')
      .trim()
      .replace(/\/+$/, ''),
  };
};
const cloudReady = () => {
  const c = cloudCfg();
  return !!(c.key && c.db);
};
const cloudIn = () => !!(IX.cloudAuth && IX.cloudAuth.rf);
const cloudKeep = () => {
  const k = {};
  ['cloud', 'cloudAuth', 'cloudAuto', 'cloudEmail'].forEach((f) => {
    if (IX[f] !== undefined) k[f] = IX[f];
  });
  return k;
};
const CL_ERR = {
  EMAIL_EXISTS: 'Este e-mail já tem conta. Use Entrar.',
  EMAIL_NOT_FOUND: 'E-mail ou senha incorretos.',
  INVALID_PASSWORD: 'E-mail ou senha incorretos.',
  INVALID_LOGIN_CREDENTIALS: 'E-mail ou senha incorretos.',
  WEAK_PASSWORD: 'Senha fraca: use pelo menos 6 caracteres.',
  INVALID_EMAIL: 'E-mail inválido.',
  MISSING_PASSWORD: 'Digite a senha.',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Muitas tentativas. Espere um pouco e tente de novo.',
  OPERATION_NOT_ALLOWED: 'O login por e-mail e senha não está ativado no Firebase.',
  'Permission denied': 'O Firebase recusou o acesso. Confira as regras do banco (passo 4 do README).',
  'API key not valid': 'Chave da API inválida. Confira o código de conexão.',
  SESSION_EXPIRED: 'Sessão expirada. Entre novamente.',
};
function cloudErr(e) {
  const m = String((e && e.message) || e);
  if (/Failed to fetch|NetworkError|Load failed/i.test(m))
    return 'Sem conexão com a internet. Tente de novo mais tarde.';
  const k = Object.keys(CL_ERR).find((x) => m.indexOf(x) >= 0);
  return k ? CL_ERR[k] : 'Erro: ' + m.slice(0, 140);
}
function cloudSay(m, err) {
  CL.msg = m || '';
  CL.err = !!err;
  if (tab === 'config' || MENU) render();
}
async function clFetch(url, opt) {
  const r = await fetch(url, opt);
  let j = null;
  try {
    j = await r.json();
  } catch (e) {}
  if (!r.ok) {
    const m = j && j.error && (j.error.message || j.error);
    throw new Error(String(m || 'HTTP ' + r.status));
  }
  return j;
}
const IDT = 'https://identitytoolkit.googleapis.com/v1/';
async function cloudSign(mode, email, pw) {
  const c = cloudCfg(),
    j = await clFetch(
      IDT +
        (mode === 'up' ? 'accounts:signUp' : 'accounts:signInWithPassword') +
        '?key=' +
        encodeURIComponent(c.key),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pw, returnSecureToken: true }),
      },
    );
  IX.cloudAuth = {
    email: j.email || email,
    uid: j.localId,
    id: j.idToken,
    rf: j.refreshToken,
    exp: Date.now() + (+j.expiresIn - 60) * 1000,
  };
  IX.cloudEmail = email;
  IX.cloudBase = null;
  IX.cloudDirty = false;
  saveIx();
}
async function cloudToken() {
  const a = IX.cloudAuth;
  if (!a) throw new Error('SESSION_EXPIRED');
  if (Date.now() < a.exp) return a;
  const c = cloudCfg();
  try {
    const j = await clFetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(c.key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.rf),
    });
    Object.assign(a, { id: j.id_token, rf: j.refresh_token, exp: Date.now() + (+j.expires_in - 60) * 1000 });
    saveIx();
    return a;
  } catch (e) {
    if (/INVALID_REFRESH_TOKEN|TOKEN_EXPIRED|USER_NOT_FOUND|USER_DISABLED/.test(String(e.message))) {
      IX.cloudAuth = null;
      saveIx();
      throw new Error('SESSION_EXPIRED');
    }
    throw e;
  }
}
async function dbReq(path, method, body, extra) {
  const a = await cloudToken(),
    c = cloudCfg(),
    url = c.db + '/users/' + a.uid + path + '.json?auth=' + encodeURIComponent(a.id) + (extra || '');
  return clFetch(url, {
    method,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}
async function sha1(s) {
  if (window.crypto && crypto.subtle) {
    const b = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  let h1 = 0xdeadbeef,
    h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16) + s.length.toString(16);
}
const cloudDevice = () =>
  /Android/i.test(navigator.userAgent)
    ? 'Android'
    : /iPhone|iPad/i.test(navigator.userAgent)
      ? 'iPhone'
      : /Windows/i.test(navigator.userAgent)
        ? 'Windows'
        : 'Navegador';
async function cloudPush() {
  try {
    await waitMediaReady();
  } catch (_) {}
  const mark = CL.n || 0;
  const obj = JSON.parse(allJson(true)),
    imgs = {};
  const sw = async (m) => {
    if (!m || typeof m !== 'object') return;
    for (const k of Object.keys(m)) {
      const v = m[k];
      if (typeof v === 'string' && v.startsWith('data:image')) {
        const h = await sha1(v);
        imgs[h] = v;
        m[k] = '@img:' + h;
      }
    }
  };
  await sw(obj.clubDb && obj.clubDb.images);
  for (const id in obj.data) if (obj.data[id]) await sw(obj.data[id].img);
  const remote = (await dbReq('/imgs', 'GET', undefined, '&shallow=true')) || {},
    miss = Object.keys(imgs).filter((h) => !remote[h]);
  for (let i = 0; i < miss.length; i += 4)
    await Promise.all(miss.slice(i, i + 4).map((h) => dbReq('/imgs/' + h, 'PUT', imgs[h])));
  await dbReq('/core', 'PUT', JSON.stringify(obj));
  const meta = { ts: Date.now(), device: cloudDevice(), v: 1 };
  await dbReq('/meta', 'PUT', meta);
  IX.cloudBase = meta.ts;
  IX.cloudDirty = (CL.n || 0) !== mark;
  if (IX.cloudDirty && IX.cloudAuto !== false) CL.timer = setTimeout(() => cloudSync(true), 45000);
  saveIx();
}
async function cloudPull(meta) {
  const core = await dbReq('/core', 'GET');
  if (typeof core !== 'string') throw new Error('Os dados na nuvem estão vazios ou inválidos.');
  const obj = JSON.parse(core),
    hs = new Set(),
    scan = (o) => {
      if (o && typeof o === 'object')
        for (const k in o) {
          const v = o[k];
          if (typeof v === 'string' && v.startsWith('@img:')) hs.add(v.slice(5));
          else scan(v);
        }
    };
  scan(obj);
  const imgs = {},
    list = [...hs];
  for (let i = 0; i < list.length; i += 6)
    await Promise.all(
      list.slice(i, i + 6).map(async (h) => {
        imgs[h] = await dbReq('/imgs/' + h, 'GET');
      }),
    );
  const put = (o) => {
    if (o && typeof o === 'object')
      for (const k in o) {
        const v = o[k];
        if (typeof v === 'string' && v.startsWith('@img:')) o[k] = imgs[v.slice(5)] || '';
        else put(v);
      }
  };
  put(obj);
  prepareRestore(JSON.stringify(obj));
  if (!pendingRestore) throw new Error('Os dados da nuvem não puderam ser lidos.');
  pendingRestore.cloud = true;
  await commitRestore();
  if (!RESTORE_OK) throw new Error(bkm || 'Não foi possível aplicar os dados da nuvem.');
  IX.cloudBase = meta.ts;
  IX.cloudDirty = false;
  saveIx();
}
async function cloudSync(auto) {
  if (BROKEN || CL.busy || !cloudIn() || !cloudReady()) return;
  CL.busy = true;
  CL.last = Date.now();
  let msg = '',
    err = false;
  try {
    const meta = await dbReq('/meta', 'GET'),
      has = !careerInfo(IX.cur).vazia || IX.list.length > 1,
      first = IX.cloudBase == null,
      dirty = !!IX.cloudDirty || (first && has);
    if (!meta) {
      if (has || dirty) {
        await cloudPush();
        msg = 'Dados enviados para a nuvem.';
      } else msg = 'Conta pronta. Ainda não há dados para sincronizar.';
    } else if (!first && meta.ts === IX.cloudBase) {
      if (IX.cloudDirty) {
        await cloudPush();
        msg = 'Alterações enviadas para a nuvem.';
      } else msg = 'Tudo em dia.';
    } else if (!dirty) {
      await cloudPull(meta);
      msg = 'Dados da nuvem carregados neste aparelho.';
    } else {
      CL.conflict = { meta };
      msg = 'Este aparelho e a nuvem têm mudanças diferentes. Escolha qual versão manter.';
      err = true;
      if (auto) cloudToast('Sincronização: escolha qual versão manter.');
    }
    if (!CL.conflict) {
      IX.cloudLastAt = Date.now();
      saveIx();
    }
  } catch (e) {
    msg = cloudErr(e);
    err = true;
  }
  CL.busy = false;
  cloudSay(msg, err);
}
async function cloudResolve(useCloud) {
  const c = CL.conflict;
  if (!c || CL.busy) return;
  CL.busy = true;
  let msg = '',
    err = false;
  try {
    if (useCloud) {
      if (!(await downloadBk())) throw new Error('Não consegui baixar a cópia deste aparelho. Nada foi trocado.');
      await cloudPull(c.meta);
    }
    else await cloudPush();
    CL.conflict = null;
    IX.cloudLastAt = Date.now();
    saveIx();
    msg = useCloud
      ? 'Dados da nuvem carregados neste aparelho.'
      : 'Os dados deste aparelho foram enviados para a nuvem.';
  } catch (e) {
    msg = cloudErr(e);
    err = true;
  }
  CL.busy = false;
  cloudSay(msg, err);
}
async function cloudLogin(mode) {
  // Lê o DOM antes de qualquer render: cloudSay() reconstrói a tela e zeraria os campos.
  const e = ((document.getElementById('cl-email') || {}).value || '').trim(),
    p = (document.getElementById('cl-pw') || {}).value || '';
  if (!e || !p) {
    cloudSay('Digite e-mail e senha.', true);
    return;
  }
  if (CL.busy) return;
  CL.busy = true;
  CL.msg = '';
  CL.err = false;
  render();
  try {
    await cloudSign(mode, e, p);
    CL.busy = false;
    await cloudSync(false);
  } catch (x) {
    CL.busy = false;
    cloudSay(cloudErr(x), true);
  }
}
async function cloudReset() {
  const e = ((document.getElementById('cl-email') || {}).value || '').trim();
  if (!e) {
    cloudSay('Digite seu e-mail para receber o link de nova senha.', true);
    return;
  }
  try {
    await clFetch(IDT + 'accounts:sendOobCode?key=' + encodeURIComponent(cloudCfg().key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestType: 'PASSWORD_RESET', email: e }),
    });
    cloudSay('Enviamos um e-mail com o link para criar uma nova senha.');
  } catch (x) {
    cloudSay(cloudErr(x), true);
  }
}
function cloudOut() {
  IX.cloudAuth = null;
  IX.cloudBase = null;
  IX.cloudDirty = false;
  CL.conflict = null;
  saveIx();
  cloudSay('Você saiu da conta. Os dados continuam neste aparelho.');
}
function cloudSaveCode() {
  const v = ((document.getElementById('clcode') || {}).value || '').trim(),
    p = v.split(';').map((x) => x.trim()),
    k = p[0],
    d = p[1] || '';
  if (!k || !/^https:\/\/[^\s;]+$/.test(d) || !/(firebaseio\.com|firebasedatabase\.app)/.test(d)) {
    cloudSay('Código inválido. Use o formato chave;endereço-do-banco (veja o README).', true);
    return;
  }
  IX.cloud = { key: k, db: d.replace(/\/+$/, '') };
  saveIx();
  cloudSay('Código salvo. Agora entre ou crie a sua conta.');
}
function cloudMark() {
  if (!cloudIn()) return;
  CL.n = (CL.n || 0) + 1;
  if (!IX.cloudDirty) {
    IX.cloudDirty = true;
    saveIx();
  }
  if (IX.cloudAuto !== false) {
    clearTimeout(CL.timer);
    CL.timer = setTimeout(() => cloudSync(true), 45000);
  }
}
function cloudToast(t) {
  const el = document.createElement('div');
  el.className = 'hl-toast';
  el.innerHTML = `<div style="flex:1;min-width:0"><small>☁ Sincronização</small><b>${esc(t)}</b></div><button type="button" class="chip2" data-action="ev" data-ev-click="e18">Abrir</button><button type="button" class="chip2" aria-label="Fechar" data-action="ev" data-ev-click="e19">×</button>`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 9000);
}
function openCloud() {
  MENU = false;
  document.body.classList.remove('menu-on');
  tab = 'config';
  render();
  setTimeout(() => {
    const s = [...document.querySelectorAll('summary')].find((x) =>
      /Sincronizar com a nuvem/.test(x.textContent),
    );
    if (s) {
      s.parentElement.open = true;
      s.scrollIntoView({ block: 'center' });
    }
  }, 200);
}
function cloudBox() {
  const cfg = cloudReady(),
    inn = cloudIn(),
    a = IX.cloudAuth || {};
  const msg =
    CL.msg && !CL.conflict
      ? `<p class="sub"${CL.err ? ' style="color:var(--loss)"' : ''}>${esc(CL.msg)}</p>`
      : '';
  let body;
  if (!cfg)
    body = `<p class="sub">Entre com e-mail e senha para ter a mesma carreira em vários aparelhos. Primeiro conecte o app ao seu Firebase gratuito (passo a passo no README).</p><label>Código de conexão<input id="clcode" autocomplete="off" placeholder="chave;endereço-do-banco"></label><button type="button" class="btn" data-action="run" data-on="click" data-fn="cloudSaveCode">Salvar código</button>`;
  else if (!inn)
    body = `<label>E-mail<input id="cl-email" type="email" autocomplete="username" value="${esc(IX.cloudEmail || '')}"></label><label>Senha<input id="cl-pw" type="password" autocomplete="current-password" data-action="ev" data-ev-input="e20" value="${esc(pwDraft || '')}"></label><div class="backup-actions"><button type="button" class="btn" data-action="run" data-on="click" data-fn="cloudLogin" data-s="in">Entrar</button><button type="button" class="chip2" data-action="run" data-on="click" data-fn="cloudLogin" data-s="up">Criar conta</button><button type="button" class="chip2" data-action="run" data-on="click" data-fn="cloudReset">Esqueci a senha</button></div><p class="sub"><a href="#" data-action="ev" data-ev-click="e21">Trocar o código de conexão</a></p>`;
  else
    body = `<p class="sub">Conectado como <b>${esc(a.email || '')}</b>${IX.cloudLastAt ? '<br>Última sincronização: ' + new Date(IX.cloudLastAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : ''}${IX.cloudDirty ? '<br>Há alterações aguardando envio.' : ''}</p>${CL.conflict ? `<div class="rk-me"><p>Este aparelho e a nuvem têm mudanças diferentes. Qual versão manter?</p><div class="backup-actions"><button type="button" class="btn" data-action="ev" data-ev-click="e22">Usar a nuvem</button><button type="button" class="chip2" data-action="ev" data-ev-click="e23">Usar este aparelho</button></div><p class="sub">Se usar a nuvem, o que está neste aparelho é substituído. Se usar este aparelho, a nuvem é substituída.</p></div>` : ''}<div class="backup-actions"><button type="button" class="btn" data-action="ev" data-ev-click="e24">Sincronizar agora</button><button type="button" class="chip2" data-action="run" data-on="click" data-fn="cloudOut">Sair</button></div><label class="mn-skip"><input type="checkbox" ${IX.cloudAuto === false ? '' : 'checked'} data-action="ev" data-ev-change="e25"><span>Sincronizar automaticamente</span></label>`;
  return `<details class="bkd"${CL.conflict ? ' open' : ''}><summary>Sincronizar com a nuvem</summary>${msg}${body}</details>`;
}
function reconcileNews() {
  const d = S.data[S.cur];
  if (!d || !Array.isArray(d.news) || !d.news.length) return false;
  const ids = new Set((d.m || []).map((m) => String(m.id))),
    tid = new Set((d.t || []).map((t) => String(t.id))),
    chs = new Set(
      seasonChampions(S.cur)
        .filter((c) => norm(c.club) === norm(S.club))
        .map((c) => norm(c.competition)),
    );
  const keep = d.news.filter((x) => {
    const k = String(x.key || '');
    if (k.indexOf('champion:') === 0) return chs.has(k.slice(9));
    if (k.indexOf('match:') === 0) return ids.has(k.slice(6));
    if (k.indexOf('ms:') === 0) return ids.has(k.split(':')[1]);
    if (k.indexOf('transfer:') === 0) return tid.has(k.slice(9));
    return true;
  });
  if (keep.length === d.news.length) return false;
  d.news = keep;
  return true;
}
function pruneNews() {
  let ch = reconcileNews();
  S.order.forEach((s) => {
    const d = S.data[s];
    if (s !== S.cur && d && Array.isArray(d.news) && d.news.length) {
      d.news = [];
      ch = true;
    }
  });
  return ch;
}
const jc = (x) => String(x == null ? '' : x).replace(/\s*\(formato antigo\)/gi, '');
function careerSeq() {
  const out = [];
  S.order.forEach((s) => {
    const ms = (S.data[s].m || []).map((m, i) => ({ m, season: s, i }));
    if (ms.length && ms.every((x) => x.m.date))
      ms.sort((a, b) => (a.m.date < b.m.date ? -1 : a.m.date > b.m.date ? 1 : a.i - b.i));
    out.push(...ms);
  });
  return out;
}
function milestoneNews(match, season) {
  const d = S.data[season];
  if (!d || !match || !match.id) return;
  const pre = 'ms:' + match.id + ':';
  d.news = (d.news || []).filter((x) => !x.key || x.key.indexOf(pre) !== 0);
  const seq = SEQC || careerSeq(),
    idx = seq.findIndex((x) => x.m === match);
  if (idx < 0) return;
  const club = S.club,
    cur = match,
    past = seq.slice(0, idx),
    W = (x) => x.gp > x.gc,
    Lz = (x) => x.gp < x.gc;
  const add = (t, imp, T, B) =>
    addNews(season, {
      key: pre + t,
      kind: 'milestone',
      matchDate: match.date || '',
      importance: imp,
      title: T[0],
      titleByLang: { pt: T[0], en: T[1], es: T[2] },
      body: B[0],
      bodyByLang: { pt: B[0], en: B[1], es: B[2] },
      competition: match.c || '',
    });
  const hb = histBase(),
    n = idx + 1,
    wins = seq.slice(0, n).filter((x) => W(x.m)).length,
    pc = Math.round((wins / n) * 100);
  {
    const n = idx + 1 + hb.tj,
      w2 = wins + hb.tv,
      pc = Math.round((w2 / n) * 100);
    if (n >= 50 && n % 50 === 0)
      add(
        'games',
        n >= 100 ? 76 : 70,
        [
          `Marco: ${n} jogos no comando do ${club}`,
          `Milestone: ${n} matches in charge of ${club}`,
          `Hito: ${n} partidos al mando del ${club}`,
        ],
        [
          `${club} chega a ${n} partidas sob o seu comando, com ${w2} vitórias (${pc}%).`,
          `${club} reach ${n} matches under your command, with ${w2} wins (${pc}%).`,
          `${club} llega a ${n} partidos bajo tu mando, con ${w2} victorias (${pc}%).`,
        ],
      );
  }
  const nameOf = (s, k) => {
      const p = (S.data[s].p || []).find((q) => String(q.k) === String(k));
      return p ? p.n : null;
    },
    goals = {};
  Object.entries(hb.p).forEach(([k, v]) => {
    goals[k] = (goals[k] || 0) + v.g;
  });
  past.forEach((x) =>
    Object.entries(x.m.pl || {}).forEach(([k, v]) => {
      const nm = nameOf(x.season, k);
      if (nm && +v.g > 0) goals[nm] = (goals[nm] || 0) + +v.g;
    }),
  );
  Object.entries(cur.pl || {}).forEach(([k, v]) => {
    const nm = nameOf(season, k),
      g = +v.g || 0;
    if (!nm || !g) return;
    const b = goals[nm] || 0,
      m = [50, 100, 150, 200, 250, 300, 400, 500].find((z) => b < z && b + g >= z);
    if (m)
      add(
        'g:' + nm + ':' + m,
        m >= 50 ? 78 : 72,
        [
          `${nm} chega aos ${m} gols pelo ${club}`,
          `${nm} reaches ${m} goals for ${club}`,
          `${nm} llega a los ${m} goles con el ${club}`,
        ],
        [
          `O gol número ${m} de ${nm} saiu contra o ${cur.adv}.`,
          `${nm} scored goal number ${m} against ${cur.adv}.`,
          `${nm} marcó el gol número ${m} ante ${cur.adv}.`,
        ],
      );
  });
  const mg = cur.gp - cur.gc;
  if (mg >= 3 && past.length >= 10 && !past.some((x) => W(x.m) && x.m.gp - x.m.gc >= mg))
    add(
      'rout',
      mg >= 4 ? 80 : 74,
      [
        `Maior vitória da carreira: ${cur.gp}–${cur.gc} sobre o ${cur.adv}`,
        `Biggest win of the career: ${cur.gp}–${cur.gc} over ${cur.adv}`,
        `Mayor victoria de la carrera: ${cur.gp}–${cur.gc} ante ${cur.adv}`,
      ],
      [
        `Nenhum resultado anterior teve uma diferença tão grande.`,
        `No previous result had such a big margin.`,
        `Ningún resultado anterior tuvo una diferencia tan grande.`,
      ],
    );
  const all = past.map((x) => x.m).concat([cur]);
  let u = 0,
    w = 0,
    l = 0;
  for (let i = all.length - 1; i >= 0 && !Lz(all[i]); i--) u++;
  for (let i = all.length - 1; i >= 0 && W(all[i]); i--) w++;
  for (let i = all.length - 1; i >= 0 && Lz(all[i]); i--) l++;
  if (!Lz(cur) && [10, 15, 20, 25, 30].includes(u))
    add(
      'unb',
      u >= 10 ? 78 : 70,
      [
        `${club} chega a ${u} jogos sem perder`,
        `${club} reach ${u} games unbeaten`,
        `${club} suma ${u} partidos sin perder`,
      ],
      [
        `A sequência invicta passa por todas as competições.`,
        `The unbeaten run covers all competitions.`,
        `La racha invicta abarca todas las competiciones.`,
      ],
    );
  if (W(cur) && [5, 10, 15].includes(w))
    add(
      'wins',
      w >= 5 ? 72 : 66,
      [
        `${w} vitórias seguidas para o ${club}`,
        `${w} wins in a row for ${club}`,
        `${w} victorias seguidas para el ${club}`,
      ],
      [
        `A última vitória foi sobre o ${cur.adv}.`,
        `The latest win came against ${cur.adv}.`,
        `La última victoria fue ante ${cur.adv}.`,
      ],
    );
  if (Lz(cur) && [5, 10, 15].includes(l))
    add(
      'loss',
      l >= 4 ? 72 : 62,
      [
        `${l} derrotas seguidas: a pressão aumenta`,
        `${l} straight defeats: pressure builds`,
        `${l} derrotas seguidas: aumenta la presión`,
      ],
      [
        `O ${club} não vence há ${l} jogos.`,
        `${club} have lost ${l} in a row.`,
        `El ${club} lleva ${l} partidos sin ganar.`,
      ],
    );
  const vs = past.filter((x) => nrm(x.m.adv) === nrm(cur.adv));
  if (W(cur) && vs.length >= 3 && !vs.some((x) => W(x.m)))
    add(
      'h2h',
      76,
      [
        `Enfim! ${club} vence o ${cur.adv} após ${vs.length} jogos`,
        `At last! ${club} beat ${cur.adv} after ${vs.length} games`,
        `¡Por fin! ${club} vence al ${cur.adv} tras ${vs.length} partidos`,
      ],
      [
        `Era a primeira vitória sobre o ${cur.adv} na carreira.`,
        `It was the first win over ${cur.adv} of the career.`,
        `Era la primera victoria sobre el ${cur.adv} de la carrera.`,
      ],
    );
  {
    const ad = (t, imp, ti, bo) => add(t, imp, [ti, ti, ti], [bo, bo, bo]),
      pk = (a, sd) => a[[...String(sd)].reduce((x, c) => x + c.charCodeAt(0), 0) % a.length],
      full = seq.slice(0, idx + 1),
      nmx = (x, k) => nameOf(x.season, k),
      st = {};
    past.forEach((x) =>
      Object.entries(x.m.pl || {}).forEach(([k, v]) => {
        const q = nmx(x, k);
        if (!q) return;
        const e = st[q] || (st[q] = { j: 0, g: 0, a: 0 });
        e.j++;
        e.g += +v.g || 0;
        e.a += +v.a || 0;
      }),
    );
    Object.entries(hb.p).forEach(([q, v]) => {
      const e = st[q] || (st[q] = { j: 0, g: 0, a: 0 });
      e.j += v.j;
      e.g += v.g;
      e.a += v.a;
    });
    const cr = (arr, from, to) => arr.find((z) => from < z && to >= z);
    Object.entries(cur.pl || {}).forEach(([k, v]) => {
      const q = nameOf(season, k);
      if (!q) return;
      const b = st[q] || { j: 0, g: 0, a: 0 },
        g = +v.g || 0,
        a = +v.a || 0;
      const mj = cr([50, 100, 150, 200, 250, 300, 400, 500], b.j, b.j + 1);
      if (mj)
        ad(
          'j:' + q + ':' + mj,
          mj >= 50 ? 70 : 64,
          pk(
            [
              `${q} chega aos ${mj} jogos pelo ${club}`,
              `${mj} jogos: ${q} já faz parte da história do ${club}`,
            ],
            q + mj,
          ),
          `${q} entrou em campo pela ${mj}ª vez com a camisa do ${club}, diante do ${cur.adv}.`,
        );
      const pa = b.g + b.a,
        pn = pa + g + a,
        mp = cr([50, 100, 150, 200, 250, 300, 400, 500], pa, pn);
      if (mp)
        ad(
          'p:' + q + ':' + mp,
          mp >= 50 ? 76 : 70,
          pk(
            [`${q} chega a ${mp} participações em gols`, `${mp} participações diretas em gols para ${q}`],
            q + mp,
          ),
          `${q} soma ${b.g + g} gols e ${b.a + a} assistências pelo ${club}, ${pn} participações no total.`,
        );
      const ma = cr([50, 100, 150, 200, 250, 300], b.a, b.a + a);
      if (ma)
        ad(
          'a:' + q + ':' + ma,
          ma >= 50 ? 74 : 68,
          pk([`${q} chega às ${ma} assistências`, `${ma} assistências: ${q} é o garçom do ${club}`], q + ma),
          `A assistência número ${ma} de ${q} saiu no jogo contra o ${cur.adv}.`,
        );
      if (g > 0) {
        let c = 0;
        for (let i = full.length - 1; i >= 0; i--) {
          const x = full[i];
          if (!Object.entries(x.m.pl || {}).some(([kk, vv]) => nmx(x, kk) === q && (+vv.g || 0) > 0)) break;
          c++;
        }
        if ([5, 10, 15].includes(c))
          ad(
            'gs:' + q + ':' + c,
            c >= 5 ? 76 : 68,
            pk(
              [
                `${q} marca em ${c} jogos seguidos`,
                `Fase artilheira: ${q} balança a rede pela ${c}ª partida seguida`,
              ],
              q + c,
            ),
            `A sequência do camisa passa por ${c} partidas do ${club}; o gol de hoje foi contra o ${cur.adv}.`,
          );
      }
    });
    const cg = past.reduce((t, x) => t + x.m.gp, 0),
      mG = [50, 100, 150, 200, 250, 300, 400, 500, 750, 1000].find((z) => cg < z && cg + cur.gp >= z);
    if (mG)
      ad(
        'cg:' + mG,
        mG >= 200 ? 74 : 68,
        `${club} chega aos ${mG} gols na carreira`,
        pk(
          [
            `O gol número ${mG} sob o seu comando saiu contra o ${cur.adv}.`,
            `${mG} gols marcados desde que você assumiu; o último foi sobre o ${cur.adv}.`,
          ],
          mG,
        ),
      );
    const wc = past.filter((x) => W(x.m)).length + (W(cur) ? 1 : 0);
    if (W(cur) && [50, 100, 150, 200, 250, 300, 400, 500].includes(wc))
      ad(
        'wc:' + wc,
        wc >= 50 ? 74 : 66,
        pk([`${wc}ª vitória do ${club} no seu comando`, `${club} chega a ${wc} vitórias na carreira`], wc),
        `A vitória de número ${wc} veio sobre o ${cur.adv}, por ${cur.gp}–${cur.gc}.`,
      );
    let cs = 0;
    for (let i = full.length - 1; i >= 0 && full[i].m.gc === 0; i--) cs++;
    if (cur.gc === 0 && [5, 10, 15].includes(cs))
      ad(
        'cs:' + cs,
        cs >= 5 ? 74 : 66,
        pk([`${cs} jogos sem sofrer gols`, `Defesa fechada: ${cs} partidas sem levar gol`], cs),
        `O ${club} não é vazado há ${cs} jogos, contando o duelo com o ${cur.adv}.`,
      );
    let sc = 0;
    for (let i = full.length - 1; i >= 0 && full[i].m.gp > 0; i--) sc++;
    if (cur.gp > 0 && [10, 15, 20].includes(sc))
      ad(
        'sc:' + sc,
        sc >= 10 ? 72 : 64,
        `${club} balança a rede há ${sc} jogos seguidos`,
        `O ataque marcou em ${sc} partidas consecutivas; hoje foram ${cur.gp} gol${cur.gp > 1 ? 's' : ''} no ${cur.adv}.`,
      );
    if (mg <= -3 && past.length >= 10 && !past.some((x) => Lz(x.m) && x.m.gp - x.m.gc <= mg))
      ad(
        'bigloss',
        mg <= -4 ? 78 : 72,
        `Pior derrota da carreira: ${cur.gp}–${cur.gc} para o ${cur.adv}`,
        `Nenhum resultado anterior teve uma diferença tão grande contra o ${club}.`,
      );
  }
  {
    const rm = rankMap(),
      me = rm.get(nrm(club)),
      op = rm.get(nrm(cur.adv)),
      add1 = (k, i, ti, bo) => add(k, i, [ti, ti, ti], [bo, bo, bo]),
      pl = vs.filter((x) => Lz(x.m)).length;
    if (Lz(cur) && vs.length >= 2 && pl >= 2 && !vs.some((x) => W(x.m)))
      add1(
        'carrasco',
        72,
        `${cur.adv}, o carrasco, vence o ${club} de novo`,
        `Já são ${pl + 1} derrotas em ${vs.length + 1} jogos contra o ${cur.adv}, sem nenhuma vitória.`,
      );
    if (Lz(cur) && me && op && me.points - op.points >= 10)
      add1(
        'azarao',
        76,
        `Azarão derruba o ${club}: ${cur.adv} vence por ${cur.gc}–${cur.gp}`,
        `O ${cur.adv} (${op.rank}º no ranking interno) superou o ${club} (${me.rank}º) em ${cur.c || 'jogo'}.`,
      );
  }
}
function buildEditions() {
  const seq = careerSeq(),
    map = new Map(),
    sidx = (s) => S.order.indexOf(s);
  const get = (season, id, start, kind) => {
    const key = season + '|' + id;
    if (!map.has(key)) map.set(key, { key, season, kind, start, ms: [], news: [] });
    return map.get(key);
  };
  const edOf = (x) => {
    if (x.m.date) {
      const k = x.m.date.slice(0, 7);
      return get(x.season, k, k + '-01', 'm');
    }
    const ch = Math.floor(x.i / 10);
    return get(x.season, 'r' + ch, '1' + String(ch).padStart(3, '0'), 'retro');
  };
  seq.forEach((x) => {
    if (x.season === S.cur) edOf(x).ms.push(x);
  });
  [S.cur].forEach((s) => {
    (S.data[s].news || []).forEach((n) => {
      if (!n || n.kind === 'interview') return;
      let e = null;
      if (n.kind === 'close') {
        e = map.get(s + '|' + n.month);
        if (!e) return;
      } else if (n.kind === 'match' || n.kind === 'milestone') {
        const id = String(n.key).split(':')[1],
          x = seq.find((q) => q.m.id === id);
        if (!x) return;
        e = edOf(x);
      } else if (n.kind === 'champion') {
        const f = seq.find(
          (q) => q.season === s && nrm(q.m.c) === nrm(n.competition) && /^Final/.test(q.m.ph || ''),
        );
        if (f) e = edOf(f);
      }
      if (!e) {
        const list = [...map.values()]
          .filter((q) => q.season === s)
          .sort((a, b) => (a.start < b.start ? -1 : 1));
        e = (n.kind === 'champion' ? list[list.length - 1] : list[0]) || get(s, 'pre', '0', 'pre');
      }
      e.news.push(n);
    });
  });
  const eds = [...map.values()].sort(
    (a, b) => sidx(a.season) - sidx(b.season) || (a.start < b.start ? -1 : a.start > b.start ? 1 : 0),
  );
  eds.forEach((e, i) => (e.no = i + 1));
  return eds;
}
function edRange(e, locale) {
  if (e.kind === 'retro' && e.ms.length)
    return (
      T3('Retrospectiva · jogos', 'Retrospective · games', 'Retrospectiva · partidos') +
      ' ' +
      (e.ms[0].i + 1) +
      '–' +
      (e.ms[e.ms.length - 1].i + 1)
    );
  if (e.kind !== 'm') return T3('Pré-temporada', 'Pre-season', 'Pretemporada');
  const mm = MESES[+e.start.slice(5, 7) - 1];
  return mm[0].toUpperCase() + mm.slice(1) + ' de ' + e.start.slice(0, 4);
}
function edGo(i) {
  const e = EDCACHE[i];
  if (e) {
    sub.ed = e.key;
    render();
    window.scrollTo(0, 0);
  }
}
function jnTogglePaper() {
  IX.jnPaper = !IX.jnPaper;
  saveIx();
  render();
}
// Dossiê Vivo: três abas simples (Agora, História, Galeria), calculadas a partir das partidas.
let DVT = 'agora';
function dvBox() {
  const d = D(),
    lev = /leverkusen/i.test(S.club),
    jogos = d.m
      .map((m, i) => ({ m, i, gp: +m.gp || 0, gc: +m.gc || 0 }))
      .sort((a, b) => String(a.m.date || '').localeCompare(String(b.m.date || '')) || a.i - b.i),
    res = (j) => (j.gp > j.gc ? 'V' : j.gp < j.gc ? 'D' : 'E'),
    marcos = [];
  let inv = 0,
    ders = 0,
    venceu = false;
  jogos.forEach((j, n) => {
    const r = res(j),
      add = (ico, titulo) => marcos.push({ ico, titulo, sub: `Jogo ${n + 1} · ${j.gp}x${j.gc} ${j.m.adv}` });
    inv = r === 'D' ? 0 : inv + 1;
    ders = r === 'D' ? ders + 1 : 0;
    if (n === 0) add('🎬', 'A estreia');
    if (r === 'V' && !venceu) {
      venceu = true;
      add('✅', 'A primeira vitória');
    }
    if (lev && /col[oô]nia|k[oö]ln/i.test(j.m.adv || '')) add('⚔️', r === 'V' ? 'O clássico é nosso' : r === 'D' ? 'O clássico escapou' : 'Clássico empatado');
    Object.entries(j.m.pl || {}).forEach(([k, x]) => {
      const p = d.p.find((y) => String(y.k) === String(k));
      if (p && +x.g >= 3) add('⚽', `Noite de ${p.n}: ${+x.g} gols`);
    });
    if (j.gp - j.gc >= 4) add('🔥', 'Goleada');
    if (inv && inv % 5 === 0) add('🛡️', `${inv} jogos sem perder`);
    if (ders === 3) add('⛈️', 'Três derrotas seguidas');
  });
  // Títulos de todas as temporadas desta carreira.
  const meus = S.order.flatMap((sn) => S.data[sn].res.filter((r) => r.r === 'Campeão').map((r) => ({ sn: String(sn), c: r.c }))),
    ano = parseInt(S.cur, 10) || 2021,
    ultimo = Math.max(lev ? 1993 : 0, ...meus.map((t) => (parseInt(t.sn, 10) || 0) + 1)),
    jejum = !ultimo ? '' : ano - ultimo > 0 ? `${ano - ultimo} anos sem um título` : 'Campeão recente',
    ult = jogos[jogos.length - 1],
    ultimos = jogos.slice(-5),
    pts = ultimos.reduce((t, j) => t + ({ V: 3, E: 1, D: 0 })[res(j)], 0),
    aprov = ultimos.length ? pts / (ultimos.length * 3) : 0,
    humor = !ult ? 'A temporada vai começar.' : aprov >= 0.66 && res(ult) !== 'D' ? 'O clube vive um grande momento.' : aprov >= 0.4 ? 'Momento de altos e baixos.' : 'O clima está pesado.',
    manchete = ult && { V: 'Vitória', E: 'Empate', D: 'Derrota' }[res(ult)];
  const agora = ult
    ? `<h3>${manchete} por ${ult.gp}x${ult.gc} contra o ${esc(ult.m.adv)}</h3><p class="sub">${esc(ult.m.c || 'Amistoso')}</p><div class="dots">${ultimos.map((j) => `<span class="dot ${res(j)}">${res(j)}</span>`).join('')}</div><p><b>${humor}</b></p><label class="so">Sua frase sobre o jogo<input value="${esc(ult.m.frase || '')}" maxlength="160" data-action="dvFrase" data-i="${ult.i}"></label>`
    : `<p class="sub">${humor} Registre a primeira partida.</p>`;
  const historia = marcos.length
    ? marcos.reverse().map((m) => `<p>${m.ico} <b>${esc(m.titulo)}</b><br><span class="sub">${esc(m.sub)}</span></p>`).join('')
    : '<p class="sub">Os momentos marcantes aparecem aqui.</p>';
  const galeria = `<h3>Nesta carreira</h3>${meus.length ? meus.map((t) => `<p>🏆 <b>${esc(t.c)}</b> · ${esc(t.sn)}</p>`).join('') : '<p class="sub">Nenhum título ainda.</p>'}${
    lev
      ? '<h3>Antes de você</h3><p>🏆 <b>Copa da UEFA</b> · 1988</p><p>🏆 <b>Copa da Alemanha</b> · 1993</p><p class="sub">Vice da Bundesliga: 1997, 1999, 2000, 2002 e 2011. Vice da Liga dos Campeões: 2002. Finais de copa perdidas: 2002, 2009 e 2020.</p>'
      : ''
  }`;
  const abas = [
    ['agora', 'Agora', agora],
    ['hist', 'História', historia],
    ['gal', 'Galeria', galeria],
  ];
  return `<details class="bkd"><summary>📖 Dossiê Vivo</summary><p class="sub">${esc(S.club)} · ${esc(String(S.cur))}${jejum ? ' · ' + jejum : ''}</p><div class="pf-chips">${abas.map(([k, t]) => `<button type="button" class="chip2${DVT === k ? ' on' : ''}" data-action="dvTab" data-k="${k}">${t}</button>`).join('')}</div>${abas.map(([k, , html]) => `<div data-dv="${k}"${DVT === k ? '' : ' hidden'}>${html}</div>`).join('')}</details>`;
}
// Mapa da temporada: estádios cadastrados (apelidos;lat;lon;estádio;cidade)
const ESTADIOS = `bayer leverkusen|leverkusen;51.038;7.002;BayArena;Leverkusen
bayern|bayern munich|bayern de munique;48.219;11.625;Allianz Arena;Munique
dortmund|borussia dortmund;51.493;7.452;Signal Iduna Park;Dortmund
koln|colonia;50.933;6.875;RheinEnergieStadion;Colônia
hertha|hertha berlin;52.515;13.239;Olympiastadion;Berlim
union berlin;52.457;13.568;An der Alten Försterei;Berlim
leipzig|rb leipzig;51.346;12.348;Red Bull Arena;Leipzig
monchengladbach|borussia monchengladbach|m'gladbach;51.175;6.385;Borussia-Park;Mönchengladbach
frankfurt|eintracht frankfurt;50.069;8.645;Waldstadion;Frankfurt
wolfsburg;52.432;10.804;Volkswagen Arena;Wolfsburg
freiburg;48.022;7.830;Europa-Park Stadion;Friburgo
hoffenheim;49.239;8.888;PreZero Arena;Sinsheim
mainz;49.984;8.224;Mewa Arena;Mainz
stuttgart;48.792;9.232;Mercedes-Benz Arena;Stuttgart
augsburg;48.323;10.886;WWK Arena;Augsburg
bochum;51.490;7.237;Ruhrstadion;Bochum
arminia|arminia bielefeld|bielefeld;52.032;8.517;Schüco-Arena;Bielefeld
greuther furth|furth;49.487;10.999;Sportpark Ronhof;Fürth
schalke|schalke 04;51.554;7.068;Veltins-Arena;Gelsenkirchen
werder|werder bremen;53.066;8.838;Weserstadion;Bremen
lyon;45.765;4.982;Groupama Stadium;Lyon
psg|paris saint-germain;48.841;2.253;Parc des Princes;Paris
marseille|olympique de marseille;43.270;5.396;Vélodrome;Marselha
monaco;43.727;7.415;Louis II;Mônaco
lille;50.612;3.130;Pierre-Mauroy;Lille
nice;43.705;7.193;Allianz Riviera;Nice
real madrid;40.453;-3.688;Santiago Bernabéu;Madri
atletico de madrid|atletico madrid;40.436;-3.599;Metropolitano;Madri
barcelona;41.381;2.123;Camp Nou;Barcelona
sevilla|sevilha;37.384;-5.971;Ramón Sánchez-Pizjuán;Sevilha
betis|real betis;37.356;-5.982;Benito Villamarín;Sevilha
villarreal;39.944;-0.104;La Cerámica;Villarreal
valencia;39.475;-0.358;Mestalla;Valência
real sociedad;43.301;-1.974;Anoeta;San Sebastián
manchester city|man city;53.483;-2.200;Etihad;Manchester
manchester united|man united;53.463;-2.291;Old Trafford;Manchester
liverpool;53.431;-2.961;Anfield;Liverpool
chelsea;51.482;-0.191;Stamford Bridge;Londres
arsenal;51.555;-0.108;Emirates;Londres
tottenham;51.604;-0.066;Tottenham Stadium;Londres
west ham;51.539;-0.017;Estádio de Londres;Londres
juventus;45.110;7.641;Allianz Stadium;Turim
milan|ac milan|inter|inter de milao|internazionale;45.478;9.124;San Siro;Milão
roma|lazio;41.934;12.455;Olímpico;Roma
napoli;40.828;14.193;Diego Armando Maradona;Nápoles
atalanta;45.709;9.681;Gewiss Stadium;Bérgamo
ajax;52.314;4.942;Johan Cruijff Arena;Amsterdã
psv;51.442;5.467;Philips Stadion;Eindhoven
feyenoord;51.894;4.523;De Kuip;Roterdã
porto;41.162;-8.584;Estádio do Dragão;Porto
benfica;38.753;-9.185;Estádio da Luz;Lisboa
sporting|sporting cp;38.761;-9.161;José Alvalade;Lisboa
celtic;55.850;-4.206;Celtic Park;Glasgow
rangers;55.853;-4.309;Ibrox;Glasgow
ferencvaros;47.475;19.095;Groupama Aréna;Budapeste
salzburg|rb salzburg;47.816;12.998;Red Bull Arena;Salzburgo
club brugge|brugge;51.193;3.181;Jan Breydel;Bruges
basel|basileia;47.541;7.620;St. Jakob-Park;Basileia
galatasaray;41.103;28.991;Rams Park;Istambul
olympiacos;37.946;23.665;Karaiskakis;Pireu`
  .split('\n')
  .map((l) => {
    const [a, lat, lon, est, cid] = l.split(';');
    return { a: a.split('|'), lat: +lat, lon: +lon, est, cid };
  });
let MZ = 1;
const achaEstadio = (nome) => {
  const t = String(nome || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  return ESTADIOS.find((e) => e.a.includes(t));
};
function mapaBox() {
  if (typeof MAPA === 'undefined') return '';
  const casa = achaEstadio(S.club),
    rad = Math.PI / 180,
    my = (a) => Math.log(Math.tan(Math.PI / 4 + (a * rad) / 2)),
    xy = (e) => [(e.lon - MAPA.L0) * rad * MAPA.k, (my(MAPA.B1) - my(e.lat)) * MAPA.k],
    km = (a, b) => Math.round(12742 * Math.asin(Math.sqrt(Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lon - a.lon) * rad) / 2) ** 2))),
    pontos = new Map(),
    fora = new Set();
  let total = 0,
    longe = null;
  D().m.filter((m) => m.loc === 'Fora').forEach((m) => {
    const e = achaEstadio(m.adv);
    if (!e) return fora.add(m.adv);
    const gp = +m.gp || 0,
      gc = +m.gc || 0,
      dist = casa ? km(casa, e) : 0;
    total += dist * 2;
    if (casa && (!longe || dist > longe.dist)) longe = { dist, cid: e.cid };
    const p = pontos.get(e.est) || { e, jogos: [], dist };
    p.jogos.push(`${gp}x${gc} contra o ${m.adv}`);
    p.cor = gp > gc ? 'var(--win)' : gp < gc ? 'var(--loss)' : 'var(--draw)';
    pontos.set(e.est, p);
  });
  const info = (e, txt) => esc(`${e.est} · ${e.cid}${txt ? ' · ' + txt : ''}`),
    dots = [...pontos.values()]
      .map((p) => {
        const [x, y] = xy(p.e);
        return `<circle cx="${x}" cy="${y}" r="${6 / MZ}" style="fill:${p.cor};stroke:#0d1117;stroke-width:${1.5 / MZ};cursor:pointer" data-action="map" data-op="pin" data-t="${info(p.e, p.jogos.join(', ') + (casa ? ` · ${p.dist} km de casa` : ''))}"/>`;
      })
      .join('');
  let lar = '';
  if (casa) {
    const [x, y] = xy(casa);
    lar = `<path transform="translate(${x} ${y}) scale(${1 / MZ})" d="M0-10L10-1H7V8H2V2H-2V8H-7V-1H-10Z" style="fill:#7ab8d6;stroke:#0d1117;stroke-width:1.5;cursor:pointer" data-action="map" data-op="pin" data-t="${info(casa, 'Sua casa')}"/>`;
  }
  return `<details class="bkd" id="mapa-box"><summary>🗺️ Mapa da temporada</summary>
    <div class="backup-actions"><button type="button" class="sm" data-action="map" data-op="out">− Zoom</button><button type="button" class="sm" data-action="map" data-op="in">+ Zoom</button></div>
    <div id="mapa-area" style="overflow:auto;max-height:70vh;border-radius:16px;background:#0f1a2a"><svg viewBox="0 0 ${MAPA.W} ${MAPA.H}" style="display:block;width:${MZ * 100}%;max-width:none;height:auto;max-height:none"><path d="${MAPA.d}" style="fill:#1f2b3a;stroke:#3b4d63;stroke-width:${0.6 / MZ}"/>${dots}${lar}</svg></div>
    <p id="mapa-info">Toque em um ponto.</p>
    ${casa ? `<p><b>${total.toLocaleString('pt-BR')} km</b> <span class="sub">ida e volta, em linha reta</span>${longe ? `<br><b>${esc(longe.cid)}</b> <span class="sub">viagem mais longa: ${longe.dist.toLocaleString('pt-BR')} km</span>` : ''}</p>` : '<p class="sub">O estádio do seu clube ainda não está cadastrado.</p>'}
    ${fora.size ? `<p class="sub">Sem localização: ${esc([...fora].join(', '))}</p>` : ''}
  </details>`;
}
// Zoom 1x, 2x, 4x ou 8x, mantendo o centro da vista; o primeiro zoom centraliza na casa.
function mapaAct(el) {
  const area = document.getElementById('mapa-area');
  if (el.dataset.op === 'pin') {
    document.getElementById('mapa-info').textContent = el.dataset.t;
    return;
  }
  const antes = MZ,
    casa = achaEstadio(S.club);
  MZ = Math.max(1, Math.min(8, el.dataset.op === 'in' ? MZ * 2 : MZ / 2));
  let fx = (area.scrollLeft + area.clientWidth / 2) / area.scrollWidth,
    fy = (area.scrollTop + area.clientHeight / 2) / area.scrollHeight;
  if (antes === 1 && casa) {
    const rad = Math.PI / 180,
      my = (a) => Math.log(Math.tan(Math.PI / 4 + (a * rad) / 2));
    fx = ((casa.lon - MAPA.L0) * rad * MAPA.k) / MAPA.W;
    fy = ((my(MAPA.B1) - my(casa.lat)) * MAPA.k) / MAPA.H;
  }
  const tmp = document.createElement('div');
  tmp.innerHTML = mapaBox();
  area.innerHTML = tmp.querySelector('#mapa-area').innerHTML;
  area.scrollLeft = fx * area.scrollWidth - area.clientWidth / 2;
  area.scrollTop = fy * area.scrollHeight - area.clientHeight / 2;
}
function vJornal() {
  if (reconcileNews()) persist();
  ensureJournalArticles();
  if (IX.hlUnread && IX.hlUnread.length) {
    IX.hlUnread = [];
    saveIx();
  }
  const lang = appLanguage(),
    locale = lang === 'en' ? 'en-US' : lang === 'es' ? 'es-ES' : 'pt-BR',
    eds = buildEditions();
  EDCACHE = eds;
  const paperCls = IX.jnPaper ? ' jn-paper' : '';
  if (!eds.length)
    return `<section class="jn-page${paperCls}"><p class="empty" style="text-align:center">${T3('O jornal ainda não tem partidas ou acontecimentos registrados.', 'There are no matches or events recorded yet.', 'Todavía no hay partidos ni acontecimientos registrados.')}</p></section>`;
  let at = eds.findIndex((x) => x.key === sub.ed);
  if (at < 0) at = eds.length - 1;
  const e = eds[at];
  sub.ed = e.key;
  const wk = e.kind === 'm',
    per = wk ? (monthClosed(S.data[e.season], e.key.split('|')[1]) ? T3('do mês', 'of the month', 'del mes') : T3('até aqui', 'so far', 'hasta ahora')) : T3('do período', 'of the period', 'del período'),
    rangeLbl = edRange(e, locale),
    mesCurto = wk ? rangeLbl.split(' ')[0] : rangeLbl;
  const club = S.club,
    ms = e.ms.map((x) => x.m),
    J = ms.length,
    V = ms.filter((m) => m.gp > m.gc).length,
    E = ms.filter((m) => m.gp === m.gc).length,
    D = J - V - E,
    GP = ms.reduce((a, m) => a + (+m.gp || 0), 0),
    GC = ms.reduce((a, m) => a + (+m.gc || 0), 0),
    sal = GP - GC,
    ap = J ? Math.round(((V * 3 + E) / (J * 3)) * 100) : 0,
    cs = ms.filter((m) => +m.gc === 0).length;
  const perf = {};
  let totY = 0,
    totR = 0;
  e.ms.forEach((x) => {
    const mvSet = mvpKeys(x.m);
    Object.entries(x.m.pl || {}).forEach(([k, v]) => {
      totY += +v.y || 0;
      totR += +v.r || 0;
      const p = (S.data[x.season].p || []).find((q) => String(q.k) === String(k));
      if (!p) return;
      const o =
        perf[p.k] ||
        (perf[p.k] = { k: p.k, n: p.n, pos: p.pos, j: 0, g: 0, a: 0, df: 0, y: 0, rc: 0, mv: 0, r: [] });
      o.n = p.n;
      o.pos = p.pos;
      o.j++;
      o.g += +v.g || 0;
      o.a += +v.a || 0;
      o.df += +v.def || 0;
      o.y += +v.y || 0;
      o.rc += +v.r || 0;
      if (mvSet.has(String(k))) o.mv++;
      if (v.n !== '' && v.n != null && Number.isFinite(+v.n)) o.r.push(+v.n);
    });
  });
  const pList = Object.values(perf).map((o) => {
    const avg = o.r.length ? o.r.reduce((a, b) => a + b, 0) / o.r.length : 0;
    return { ...o, avg, score: o.g * 3 + o.a * 2 + o.mv * 2 + (o.pos === 'GOL' ? o.df * 0.25 : 0) + avg };
  });
  const star =
    pList
      .filter((o) => o.g + o.a > 0 || o.avg >= 7.2 || (o.pos === 'GOL' && o.df >= 4))
      .sort((a, b) => b.score - a.score)[0] || null;
  const starDet = (o) => {
    if (!o) return '';
    const pts = [];
    if (o.pos === 'GOL' && o.df) pts.push(o.df + ' DEF');
    if (o.g) pts.push(o.g + ' G');
    if (o.a) pts.push(o.a + ' A');
    if (o.avg) pts.push('média ' + o.avg.toFixed(1));
    return pts.join(' · ') || o.j + ' J';
  };
  const hotCand = pList.filter((o) => !star || o.k !== star.k).sort((a, b) => b.score - a.score)[0] || null;
  const hot =
    hotCand && (hotCand.g + hotCand.a > 0 || hotCand.avg >= 7.1 || (hotCand.pos === 'GOL' && hotCand.df >= 3))
      ? { n: hotCand.n, d: starDet(hotCand) }
      : cs >= 2 && J >= 3
        ? { n: 'Sistema defensivo', d: `${cs} jogos sem sofrer gol` }
        : null;
  const dryFwd = pList
    .filter((o) => sectorOf(o.pos) === 'ATQ' && o.j >= 3 && o.g === 0 && o.a === 0)
    .sort((a, b) => b.j - a.j)[0];
  const lowPl = pList.filter((o) => o.r.length >= 2 && o.avg < 6.5).sort((a, b) => a.avg - b.avg)[0];
  const alertBox = dryFwd
    ? { n: dryFwd.n, d: `passou ${dryFwd.j} jogos em branco` }
    : lowPl
      ? { n: lowPl.n, d: `média ${lowPl.avg.toFixed(1)} (${lowPl.r.length} J)` }
      : totR >= 1 || totY >= 7
        ? { n: 'Disciplina', d: `${totY} amarelos${totR ? ' e ' + totR + ' vermelho(s)' : ''}` }
        : J >= 3 && GC >= Math.ceil(J * 1.8)
          ? { n: 'Defesa vazada', d: `${GC} gols sofridos em ${J} jogos` }
          : { n: 'Elenco estável', d: 'sem baixas críticas no período' };

  const h = [...e.key].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7),
    pick = (a, sh = 0) => a[(h + sh) % a.length];
  const pt = (x) => jc((x.titleByLang && x.titleByLang[lang]) || x.title),
    bd = (x) => jc((x.bodyByLang && x.bodyByLang[lang]) || x.body);
  const champNews = e.news.filter((n) => n.kind === 'champion'),
    transNews = e.news.filter((n) => n.kind === 'transfer'),
    mileNews = e.news
      .filter((n) => n.kind === 'milestone')
      .sort((a, b) => (b.importance || 0) - (a.importance || 0));

  let kicker = wk ? `Balanço de ${mesCurto}` : 'Balanço da edição',
    leadT = '',
    leadB = '',
    quote = '',
    qWho = 'Coletiva de fechamento';
  if (champNews.length) {
    const cp = jc(champNews[0].competition || 'o torneio');
    kicker = '🏆 Edição histórica · Título';
    leadT =
      champNews.length > 1
        ? `${club} faz história e levanta ${champNews.length} taças em ${mesCurto}`
        : pick([
            `É campeão! ${club} conquista ${cp} e coroa ${mesCurto.toLowerCase()}`,
            `Taça na galeria: ${club} vence ${cp} em mês memorável`,
            `Noite de glória: ${cp} é do ${club}`,
            `Festa da torcida: ${club} fecha ${mesCurto.toLowerCase()} com o título de ${cp}`,
          ]);
    leadB = J
      ? `Além da conquista, a equipe somou ${V}V ${E}E ${D}D em ${J} jogos no período (${GP} gols pró e ${GC} contra).`
      : bd(champNews[0]);
    quote = pick(
      [
        '"Trabalhamos o ano inteiro por esse momento. Essa taça é do grupo e da torcida."',
        '"Ninguém ganha título por acaso. O elenco soube decidir na hora certa."',
        '"Entramos para a história do clube, mas a fome de vencer continua."',
      ],
      1,
    );
    qWho = star ? `${star.n}, após o título` : 'Vestiário campeão';
  } else if (J === 0) {
    kicker = 'Bastidores · Pré-temporada';
    leadT = transNews.length
      ? pt(transNews[0])
      : `Expectativa no ${club} para a abertura da temporada ${e.season}`;
    leadB = transNews.length
      ? bd(transNews[0])
      : 'Elenco finaliza preparação antes dos primeiros compromissos oficiais.';
    quote = '"O grupo trabalhou forte. Agora é transformar treino em resultado."';
  } else if (J === 1) {
    const m = ms[0],
      w1 = m.gp > m.gc,
      d1 = m.gp === m.gc;
    kicker = `Compromisso único · ${jc(m.c || 'Temporada')}`;
    leadT = w1
      ? pick([
          `${club} vence o ${m.adv} por ${m.gp}–${m.gc} no único duelo ${per}`,
          `Largada positiva: ${club} supera o ${m.adv} (${m.gp}–${m.gc})`,
          `Eficiência: ${club} bate o ${m.adv} e confirma boa estreia`,
        ])
      : d1
        ? pick([
            `Tudo igual: ${club} e ${m.adv} empatam por ${m.gp}–${m.gc}`,
            `${club} soma um ponto diante do ${m.adv} (${m.gp}–${m.gc})`,
          ])
        : pick([
            `Tropeço: ${club} cai diante do ${m.adv} por ${m.gc}–${m.gp}`,
            `Alerta ligado após revés para o ${m.adv} (${m.gc}–${m.gp})`,
          ]);
    leadB = `Em ${jc(m.c || 'jogo')}${m.ph ? ' (' + m.ph + ')' : ''}, placar fechou em ${m.gp}–${m.gc}.${star ? ' Destaque para ' + star.n + ' (' + starDet(star) + ').' : ''}`;
    quote = w1
      ? '"Resultado importante para dar tranquilidade na sequência."'
      : d1
        ? '"Faltou caprichar no último passe, mas o ponto conta."'
        : '"Não fizemos o nosso jogo. É corrigir rápido para o próximo mês."';
  } else if (V === J) {
    kicker = `Balanço ${per} · 100% de aproveitamento`;
    leadT = pick([
      `${mesCurto} perfeito: ${club} vence todos os ${J} jogos`,
      `Rolo compressor: ${V} vitórias em ${J} partidas para o ${club}`,
      `Imparável: ${club} fecha ${mesCurto.toLowerCase()} com 100% dos pontos`,
      `Mês de almanaque: ${club} atropela rivais e soma ${V} vitórias`,
      `Domínio total: ${J} jogos, ${V} vitórias e ${GP} gols marcados`,
    ]);
    leadB = `Campanha impecável (${V}V 0E 0D), com ${GP} gols marcados e apenas ${GC} sofridos${cs >= 2 ? ` — ${cs} partidas sem ser vazado` : ''}.`;
    quote = pick(
      [
        '"Foi um mês especial, mas pés no chão: regularidade é o que ganha campeonato."',
        '"Tudo funcionou, da marcação lá na frente à segurança atrás."',
        '"A confiança está lá em cima, porém ninguém relaxa aqui dentro."',
      ],
      2,
    );
  } else if (D === 0 && V > E) {
    kicker = `Balanço ${per} · Grande fase`;
    leadT = pick([
      `${mesCurto} invicto: ${club} embala com ${V} vitórias em ${J} jogos`,
      `Sem saber perder: ${club} fecha ${mesCurto.toLowerCase()} com ${ap}% de aproveitamento`,
      `Fase sólida: ${club} soma ${V}V e ${E}E e ganha embalo`,
      `Mês de afirmação coloca o ${club} em alta na temporada`,
      `Consistência premiada: zero derrotas e ${GP} gols em ${mesCurto.toLowerCase()}`,
    ]);
    leadB = `Em ${J} compromissos (${V}V ${E}E 0D), a equipe balançou a rede ${GP} vezes e sofreu ${GC}${cs >= 2 ? `, passando ${cs} jogos sem levar gol` : ''}.`;
    quote = pick(
      [
        '"Encontramos equilíbrio. Um time difícil de ser batido vai longe."',
        '"Foi o nosso melhor momento recente, mas ainda temos margem para crescer."',
        '"O grupo entendeu o peso de cada rodada neste mês."',
      ],
      3,
    );
  } else if (D === 0) {
    kicker = `Balanço ${per} · Invencibilidade`;
    leadT = pick([
      `Invicto, mas com empates: ${club} fecha ${mesCurto.toLowerCase()} com ${V}V e ${E}E`,
      `Difícil de bater: ${club} passa ${mesCurto.toLowerCase()} sem derrotas`,
      `Defesa segura sustenta série sem perder em ${J} jogos`,
      `${club} não perde no período, mas deixa pontos pelo caminho`,
    ]);
    leadB = `Foram ${J} jogos (${V}V ${E}E 0D), com ${GP} gols a favor e ${GC} contra (${ap}% de aproveitamento).`;
    quote = pick(
      [
        '"Não perder é importante, agora precisamos transformar empates em vitórias."',
        '"Faltou matar alguns jogos, mas a organização defensiva agradou."',
      ],
      1,
    );
  } else if (ap >= 58) {
    kicker = `Balanço ${per} · Saldo positivo`;
    leadT = pick([
      `Saldo positivo: ${club} vence ${V} de ${J} jogos em ${mesCurto.toLowerCase()}`,
      `Passo firme: ${club} fecha ${mesCurto.toLowerCase()} com ${ap}% dos pontos`,
      `Boa colheita: ataque marca ${GP} vezes e garante mês forte`,
      `Apesar de tropeço, ${club} mantém ritmo forte em ${mesCurto.toLowerCase()}`,
      `${V} vitórias em ${J} partidas mantêm o ${club} nos trilhos`,
    ]);
    leadB = `O período terminou com ${V}V ${E}E ${D}D, ${GP} gols pró e ${GC} sofridos (saldo ${sal > 0 ? '+' : ''}${sal}).`;
    quote = pick(
      [
        '"O balanço é positivo. Reagimos bem quando fomos testados."',
        '"Somamos pontos importantes para seguir firmes nos nossos objetivos."',
        '"Nenhum mês é fácil, e o elenco mostrou maturidade."',
      ],
      2,
    );
  } else if (ap >= 38) {
    kicker = `Balanço ${per} · Oscilação`;
    leadT = pick([
      `Altos e baixos: ${club} oscila e fecha ${mesCurto.toLowerCase()} com ${V}V ${E}E ${D}D`,
      `${mesCurto} irregular cobra preço e liga alerta no ${club}`,
      `Entre reação e tropeços, ${club} fica nos ${ap}% em ${mesCurto.toLowerCase()}`,
      `Falta sequência: ${club} alterna bons jogos e deslizes no período`,
      `Mês de turbulência deixa lições para o ${club}`,
    ]);
    leadB = `Em ${J} partidas (${V}V ${E}E ${D}D), o time marcou ${GP} gols e sofreu ${GC}, buscando maior regularidade.`;
    quote = pick(
      [
        '"Oscilamos mais do que podíamos. Precisamos ser mais constantes nos 90 minutos."',
        '"Perdemos pontos que estavam na mão, mas o grupo sabe onde ajustar."',
        '"Não falta entrega; falta manter a concentração do início ao fim."',
      ],
      1,
    );
  } else {
    kicker = `Balanço ${per} · Pressão`;
    leadT = pick([
      `Sinal vermelho: ${club} vence só ${V} de ${J} jogos em ${mesCurto.toLowerCase()}`,
      `Pressão aumenta após mês difícil com ${D} derrotas`,
      `${mesCurto} para esquecer testa o vestiário do ${club}`,
      `Momento delicado: ${club} fecha período com ${ap}% de aproveitamento`,
      `Cobrança sobe na arquibancada após sequência negativa`,
    ]);
    leadB = `Foram ${J} jogos (${V}V ${E}E ${D}D), com ${GP} gols marcados e ${GC} sofridos no período.`;
    quote = pick(
      [
        '"Assumo a responsabilidade. Hora de falar menos e dar resposta em campo."',
        '"Momento duro, mas é na dificuldade que se vê o caráter do elenco."',
        '"A cobrança da torcida é justa. Vamos virar essa página no próximo mês."',
      ],
      2,
    );
  }

  const aberto = wk && !monthClosed(S.data[e.season], e.key.split('|')[1]);
  if (aberto && J) {
    const lm = ms[ms.length - 1],
      art = e.news.find((n) => n.key === 'match:' + lm.id);
    if (art) {
      kicker = 'Última partida';
      leadT = pt(art);
      leadB = bd(art);
      quote = lm.gp > lm.gc ? '"Vitória importante, mas já pensamos no próximo."' : lm.gp < lm.gc ? '"Vamos corrigir os erros no treino."' : '"Faltou o detalhe. Seguimos trabalhando."';
      qWho = 'Coletiva pós-jogo';
    }
  }

  // Notas curtas da edição
  const notes = [],
    usedKeys = new Set();
  const pushNote = (id, tag, t, s) => {
    if (notes.length < 6 && !usedKeys.has(id) && t) {
      usedKeys.add(id);
      notes.push({ tag, t, s });
    }
  };

  // 1) Partida de destaque do mês (goleada, vitória sobre gigante, mata-mata, ou revés duro)
  if (J >= 1) {
    const scored = ms
      .map((m) => {
        const w = m.gp > m.gc,
          l = m.gp < m.gc,
          mg = Math.abs(m.gp - m.gc),
          op = baseClubPoints(m.adv),
          us = baseClubPoints(club),
          ko = /final|semi|quartas|oitavas|16-avos|playoff/i.test(m.ph || '');
        const sc =
          (w ? 20 : l ? 12 : 5) + mg * 8 + (w && op - us >= 10 ? 18 : 0) + (ko ? 14 : 0) + (m.gp + m.gc);
        return { m, w, l, mg, ko, op, us, sc };
      })
      .sort((a, b) => b.sc - a.sc)[0];
    if (scored) {
      const { m, w, l, mg, ko } = scored,
        comp = jc(m.c || 'Temporada') + (m.ph ? ' · ' + m.ph : '');
      if (w && mg >= 3)
        pushNote(
          'mbest',
          '⚡ Goleada da edição',
          `${m.gp}–${m.gc} sobre o ${m.adv}`,
          `Vitória mais elástica ${per}, em ${comp}.`,
        );
      else if (w && ko)
        pushNote(
          'mbest',
          '🌍 Decisão no período',
          `Vitória por ${m.gp}–${m.gc} contra o ${m.adv}`,
          `Resultado decisivo em ${comp}.`,
        );
      else if (w)
        pushNote(
          'mbest',
          '⭐ Jogo de destaque',
          `${club} ${m.gp}–${m.gc} ${m.adv}`,
          `Melhor resultado ${per} (${comp}).`,
        );
      else if (l && mg >= 3)
        pushNote(
          'mbest',
          '⚠️ Baque do período',
          `Revés por ${m.gc}–${m.gp} para o ${m.adv}`,
          `Placar pesado em ${comp} ligou o sinal de alerta.`,
        );
      else if (l && ko)
        pushNote(
          'mbest',
          '🏆 Mata-mata',
          `Tropeço por ${m.gc}–${m.gp} diante do ${m.adv}`,
          `Duelo eliminatório por ${comp}.`,
        );
    }
  }
  // 2) Marcos reais batidos no mês
  mileNews.slice(0, 2).forEach((n, i) => pushNote('ms' + i, '🎯 Marco atingido', pt(n), bd(n)));
  // 3) Mercado no mês (se houve transferência registrada)
  transNews.slice(0, 1).forEach((n) => pushNote('tr', '💼 Mercado', pt(n), bd(n)));
  // 4) Muralha / Artilharia / Jejum / Bastidores para completar 4 notas curtas
  const gk = pList.filter((o) => o.pos === 'GOL').sort((a, b) => b.df - a.df || b.avg - a.avg)[0];
  if (gk && (cs >= 3 || gk.df >= 10))
    pushNote(
      'gk',
      '🧤 Muralha',
      `${gk.n} segura lá atrás`,
      cs >= 3
        ? `Equipe passou ${cs} dos ${J} jogos sem sofrer gol.`
        : `Foram ${gk.df} defesas registradas no período.`,
    );
  const topG = pList.filter((o) => o.g >= 3).sort((a, b) => b.g - a.g)[0];
  if (topG)
    pushNote(
      'sc',
      '⚽ Artilharia quente',
      `${topG.n} marca ${topG.g} vezes ${wk ? 'no mês' : 'no período'}`,
      `Responsável por ${GP ? Math.round((topG.g / GP) * 100) : 0}% dos gols da equipe na edição.`,
    );
  if (dryFwd)
    pushNote(
      'dry',
      '🥶 Seca no ataque',
      `${dryFwd.n} fecha o período em branco`,
      `Atacante atuou em ${dryFwd.j} partidas sem gols ou assistências.`,
    );
  if (star && (star.avg >= 7.7 || star.g + star.a >= 4))
    pushNote(
      'buzz',
      '👀 Bastidores',
      `Fase de ${star.n} repercute na imprensa`,
      `Atuações (${starDet(star)}) colocam atleta em evidência.`,
    );
  if (J >= 2 && notes.length < 6)
    pushNote(
      'bal',
      '📊 Aproveitamento',
      `${ap}% dos pontos disputados`,
      `Saldo de ${sal > 0 ? '+' : ''}${sal} (${GP} marcados e ${GC} sofridos).`,
    );

  if (J) {
    const gols = (GP / J).toFixed(1);
    pushNote('num', '🔢 Números', `${gols} gols por jogo`, `${cs} partida(s) sem sofrer gols em ${J} disputadas.`);
    const home = ms.filter((m) => (m.loc || 'Casa') === 'Casa');
    if (home.length)
      pushNote('casa', '🏟️ Mando de campo', `${home.filter((m) => m.gp > m.gc).length} vitória(s) em ${home.length} jogo(s) em casa`, 'O fator casa em pauta.');
    const nx = [...(S.data[e.season].cal || [])].sort((a, b) => a.date.localeCompare(b.date))[0];
    if (aberto && nx)
      pushNote('prox', '🗓️ Agenda', `Próximo: ${nx.adv}`, `${nx.date.slice(8)}/${nx.date.slice(5, 7)} · ${nx.loc}. O elenco já se prepara.`);
  }

  // Termômetro da torcida no fim do mês
  let pct = J
    ? Math.max(
        6,
        Math.min(
          96,
          Math.round(
            ap * 0.88 + (champNews.length ? 25 : 0) + (D === 0 && J >= 2 ? 8 : 0) - (D >= 3 ? 10 : 0),
          ),
        ),
      )
    : 55;
  const mood =
    pct >= 80
      ? { t: '🤩 Empolgada', s: 'Resultados fortes colocaram a arquibancada ao lado do time.' }
      : pct >= 62
        ? { t: '😄 Confiante', s: 'Campanha consistente mantém clima positivo no estádio.' }
        : pct >= 45
          ? { t: '🙂 Estável', s: 'Torcida acompanha com cautela e espera mais regularidade.' }
          : pct >= 28
            ? { t: '😐 Desconfiada', s: 'Tropeços recentes aumentaram murmúrios nas arquibancadas.' }
            : { t: '😡 Na bronca', s: 'Sequência ruim gera protestos e pressão por reação imediata.' };

  const rows = e.ms
    .map((x) => {
      const m = x.m,
        w = m.gp > m.gc ? 'w' : m.gp < m.gc ? 'l' : 'd',
        dt = m.date ? m.date.slice(8, 10) + '/' + m.date.slice(5, 7) : '#' + (x.i + 1);
      return `<div class="jn-rrow"><span class="jn-dt">${dt}</span><div class="jn-opp">${clubBadge(m.adv, 20)} <span>${esc(m.adv)}</span><small>${esc(jc(m.c || 'Amistoso'))}${m.ph ? ' · ' + esc(m.ph) : ''}</small></div><span class="jn-pill ${w}">${m.gp}–${m.gc}</span></div>`;
    })
    .join('');
  const formPills = ms
    .map((m) => {
      const w = m.gp > m.gc,
        d = m.gp === m.gc;
      return `<i class="jn-pill ${w ? 'w' : d ? 'd' : 'l'}" style="min-width:0;padding:0">${w ? 'V' : d ? 'E' : 'D'}</i>`;
    })
    .join('');
  const opts = [...eds]
    .reverse()
    .map(
      (x) =>
        `<option value="${esc(x.key)}"${x === e ? ' selected' : ''}>${T3('Nº', 'No.', 'Nº')} ${x.no} · ${esc(edRange(x, locale))} · ${esc(x.season)}</option>`,
    )
    .join('');

  return `<section class="jn-page${paperCls}">
  <header class="jn-mast">
    <div class="jn-top"><span>${T3('DIÁRIO DO TÉCNICO · EDIÇÃO MENSAL', 'THE MANAGER DIARY · MONTHLY', 'DIARIO DEL TÉCNICO · MENSUAL')}</span><span class="jn-tbar"><span>Nº ${e.no}</span><button type="button" class="jn-mode" data-action="run" data-on="click" data-fn="jnTogglePaper">${IX.jnPaper ? '🌙 Tema do app' : '📰 Papel'}</button></span></div>
    <div class="jn-title"><h1>${wk ? 'Crônica do Mês' : esc(rangeLbl)}</h1><span class="jn-badge">${esc(club)} · ${esc(e.season)}</span></div>
    <div class="jn-sub"><span>📅 ${esc(rangeLbl)}</span><span>${J} ${J === 1 ? 'partida' : 'partidas'}</span></div>
  </header>
  <div class="ed-nav"><button type="button" class="chip2" data-action="run" data-on="click" data-fn="edGo" data-n="${at - 1}" ${at ? '' : 'disabled'} aria-label="${T3('Edição anterior', 'Previous edition', 'Edición anterior')}">←</button><select data-action="ev" data-ev-change="e26">${opts}</select><button type="button" class="chip2" data-action="run" data-on="click" data-fn="edGo" data-n="${at + 1}" ${at < eds.length - 1 ? '' : 'disabled'} aria-label="${T3('Próxima edição', 'Next edition', 'Edición siguiente')}">→</button></div>
  <article class="jn-lead"><div class="jn-kick">${esc(kicker)}</div><h2>${esc(leadT)}</h2><p>${esc(leadB)}</p>${quote ? `<div class="jn-quote">${esc(quote)} <span>— ${esc(qWho)}</span></div>` : ''}</article>
  ${
    J
      ? `<div class="jn-box"><div class="jn-bh"><span>Em números</span><span>${esc(rangeLbl)}</span></div>
    <div class="jn-kpis"><div class="jn-kpi"><b>${V}V ${E}E ${D}D</b><small>${ap}% aprov.</small></div><div class="jn-kpi"><b>${GP} : ${GC}</b><small>gols (saldo ${sal > 0 ? '+' : ''}${sal})</small></div><div class="jn-kpi"><b>${cs} de ${J}</b><small>sem sofrer gol</small></div><div class="jn-kpi"><b>${J}</b><small>${J === 1 ? 'partida' : 'partidas'}</small></div></div>
    <div class="jn-trio">
      <div class="jn-mini"><div class="jl" style="color:var(--jacc)">⭐ Craque ${per}</div><b>${star ? esc(star.n) : '–'}</b><span>${star ? esc(starDet(star)) : 'sem notas/gols'}</span></div>
      <div class="jn-mini"><div class="jl" style="color:var(--win)">📈 Em alta</div><b>${hot ? esc(hot.n) : '–'}</b><span>${hot ? esc(hot.d) : 'atuação equilibrada'}</span></div>
      <div class="jn-mini"><div class="jl" style="color:var(--loss)">📉 Alerta</div><b>${esc(alertBox.n)}</b><span>${esc(alertBox.d)}</span></div>
    </div></div>
  <div class="jn-box"><div class="jn-bh"><span>Resultados ${per}</span><span>${J} ${J === 1 ? 'jogo' : 'jogos'}</span></div><div class="jn-res">${rows}</div></div>`
      : ''
  }
  ${notes.length ? `<div class="jn-box"><div class="jn-bh"><span>Notas curtas</span><span>Destaques da edição</span></div><div class="jn-notes">${notes.map((n) => `<div class="jn-note"><span class="jn-ntag">${esc(n.tag)}</span><b>${esc(n.t)}</b><span>${esc(n.s)}</span></div>`).join('')}</div></div>` : ''}
  ${J ? `<div class="jn-box"><div class="jn-bh"><span>Clima no fim ${per}</span><span>Arquibancada</span></div><div class="jn-mood"><b>${mood.t}</b><span style="font-size:12.5px;color:var(--jmut)">${mood.s}</span></div><div class="jn-bar"><i class="jn-pin" style="left:${pct}%"></i></div><div class="jn-form">${formPills}</div></div>` : ''}
  <footer class="jn-foot"><span>Diário do Técnico · Fechamento ${wk ? 'mensal' : 'do período'}</span><span>Edição Nº ${e.no}</span></footer>
  </section>`;
}
function editionOf(key) {
  return buildEditions().find((e) => e.news.some((n) => n.key === key));
}
function hlNew(item) {
  const mode = IX.hlMode || 'destaques';
  if (mode === 'off' || item.kind === 'interview') return;
  const big = item.kind === 'champion';
  if (mode === 'destaques' && (item.importance || 0) < 75 && !big) return;
  IX.hlUnread = (IX.hlUnread || []).concat(item.key).slice(-20);
  saveIx();
  HLQ.push(item);
  clearTimeout(hlTimer);
  hlTimer = setTimeout(showHl, 450);
}
function showHl() {
  const q = HLQ.splice(0).sort((a, b) => (b.importance || 0) - (a.importance || 0));
  if (!q.length) return;
  const it = q[0],
    lang = appLanguage(),
    title = jc((it.titleByLang && it.titleByLang[lang]) || it.title),
    body = jc((it.bodyByLang && it.bodyByLang[lang]) || it.body || ''),
    more = q.length > 1 ? ` (+${q.length - 1})` : '';
  document.querySelectorAll('.hl-toast,.hl-modal').forEach((x) => x.remove());
  const el = document.createElement('div');
  if (it.kind === 'champion') {
    el.className = 'hl-modal';
    el.innerHTML = `<div class="hl-card"><div style="font-size:34px">📰</div><small>${T3('EDIÇÃO EXTRA', 'EXTRA EDITION', 'EDICIÓN EXTRA')}</small><h2>${esc(title)}</h2><p>${esc(body)}</p><div class="hl-actions"><button type="button" class="btn" data-k="${esc(it.key)}" data-action="ev" data-ev-click="e27">${T3('Ler no Jornal', 'Read in the paper', 'Leer en el periódico')}</button><button type="button" class="chip2" data-action="ev" data-ev-click="e28">${T3('Fechar', 'Close', 'Cerrar')}</button></div></div>`;
  } else {
    el.className = 'hl-toast';
    el.innerHTML = `<div style="flex:1;min-width:0"><small>📰 ${T3('Destaque no Jornal', 'Newspaper highlight', 'Destacado en el periódico')}${more}</small><b>${esc(title)}</b></div><button type="button" class="chip2" data-k="${esc(it.key)}" data-action="ev" data-ev-click="e27">${T3('Ler', 'Read', 'Leer')}</button><button type="button" class="chip2" aria-label="${T3('Fechar', 'Close', 'Cerrar')}" data-action="ev" data-ev-click="e19">×</button>`;
    setTimeout(() => el.remove(), 9000);
  }
  document.body.appendChild(el);
}
function openHl(key) {
  document.querySelectorAll('.hl-toast,.hl-modal').forEach((x) => x.remove());
  const e = editionOf(key);
  if (e) sub.ed = e.key;
  MENU = false;
  document.body.classList.remove('menu-on');
  tab = 'home';
  sub.home = 'n';
  render();
  window.scrollTo(0, 0);
}
let storagePersisted = null;
async function protectStorage() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      storagePersisted = (await navigator.storage.persisted()) || (await navigator.storage.persist());
    }
  } catch (e) {}
}
const storageNote = () =>
  storagePersisted === true
    ? '<p class="sub">Armazenamento protegido: o navegador não deve apagar estes dados sozinho.</p>'
    : storagePersisted === false
      ? '<p class="sub">O navegador não garantiu proteção contra limpeza automática. Instale o app na tela inicial e faça backups com frequência.</p>'
      : '';
function restoreFromPastedText() {
  const el = document.getElementById('bk-paste-text');
  const val = ((el && el.value) || pasteDraft || '').trim();
  if (!val) {
    bkm = 'Cole o texto do arquivo JSON na caixa antes de carregar.';
    render();
    return;
  }
  pasteDraft = val;
  prepareRestore(val);
}
let pasteDraft = '',
  pwDraft = '';
function backupBox() {
  return (
    '<details class="bkd"' +
    (pendingRestore || pasteDraft ? ' open' : '') +
    '><summary>Backup dos dados' +
    (IX.lastBk ? ' · último: ' + new Date(IX.lastBk).toLocaleDateString('pt-BR') : '') +
    '</summary><p class="sub">Suas alterações são salvas automaticamente neste aparelho com suporte a imagens no IndexedDB (sem limite de 5 MB). O backup inclui temporadas, elenco, partidas, transferências, campeões registrados, notícias e imagens personalizadas.</p>' +
    storageNote() +
    '<label>Lembrete de backup<select data-action="ev" data-ev-change="e29"><option value="7"' +
    (IX.bkRemind == null || IX.bkRemind == 7 ? ' selected' : '') +
    '>A cada 7 dias</option><option value="30"' +
    (IX.bkRemind == 30 ? ' selected' : '') +
    '>A cada 30 dias</option><option value="0"' +
    (IX.bkRemind === 0 ? ' selected' : '') +
    '>Nunca lembrar</option></select></label><div class="backup-actions"><button class="btn" data-action="run" data-on="click" data-fn="downloadBk">Baixar backup (.json)</button> <button class="sm" type="button" data-action="run" data-on="click" data-fn="exportCSV">Exportar CSV</button></div><label>Restaurar de um arquivo<input type="file" accept=".json,application/json" data-action="ev" data-ev-change="e30"></label><div class="backup-paste-zone" style="margin-top:14px;padding:12px;background:var(--surf);border:1px dashed var(--line);border-radius:10px"><label style="margin:0 0 6px 0;font-weight:600">Ou cole o texto do arquivo de backup (.json)<textarea id="bk-paste-text" data-action="ev" data-ev-input="e31" placeholder="Cole aqui todo o texto copiado de um arquivo .json de backup..." style="width:100%;height:85px;margin-top:6px;font-family:monospace;font-size:11px;padding:8px;border-radius:6px;border:1px solid var(--line);background:var(--bg);color:inherit;resize:vertical;box-sizing:border-box">' +
    (pasteDraft ? esc(pasteDraft) : '') +
    '</textarea></label><button type="button" class="btn sm" style="margin-top:6px" data-action="run" data-on="click" data-fn="restoreFromPastedText">Carregar backup colado</button></div>' +
    (pendingRestore
      ? '<div class="restore-confirm" role="group" aria-label="Confirmar restauração" style="margin-top:14px;padding:12px;background:rgba(46,125,50,0.15);border:1px solid #2e7d32;border-radius:8px"><p role="status" style="margin:0 0 8px 0;font-weight:600">✓ Backup reconhecido com sucesso! A confirmação abaixo vai carregar os dados neste aparelho.</p><button class="btn" type="button" data-action="run" data-on="click" data-fn="commitRestore">Confirmar restauração</button> <button class="sm" type="button" data-action="run" data-on="click" data-fn="cancelRestore">Cancelar</button></div>'
      : '') +
    '</details>'
  );
}
function markBackup() {
  IX.lastBk = new Date().toISOString();
  saveIx();
}
async function downloadBk() {
  try {
    // Garante que as imagens do IndexedDB já estejam em memória antes de montar o JSON.
    if (typeof waitMediaReady === 'function') {
      try {
        await waitMediaReady();
      } catch (_) {}
    }
    const blob = new Blob([allJson()], { type: 'application/json' }),
      url = URL.createObjectURL(blob),
      a = document.createElement('a');
    a.href = url;
    a.download = 'diario-do-tecnico-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    markBackup();
    bkm = 'Backup baixado. Guarde o arquivo em um local seguro.';
    render();
    return true;
  } catch (e) {
    bkm =
      'Não foi possível baixar o backup: ' + ((e && e.message) || 'erro desconhecido') + '. Tente novamente.';
    render();
    return false;
  }
}
function restoreFile(file) {
  if (!file) return;
  const rd = new FileReader();
  rd.onerror = () => {
    bkm = 'Não foi possível ler o arquivo de backup.';
    render();
  };
  rd.onload = () => restoreText(String(rd.result || ''));
  rd.readAsText(file);
}
function restoreText(text) {
  const box = document.getElementById('bk');
  if (box) box.value = text;
  return prepareRestore(text);
}
function vConfig() {
  return `<h2>Configurações</h2>${appearBox()}${assetLibraryBox()}${checkBox()}${pedidoBox()}${matchBox()}${rulesBox()}${careersBox()}${backupBox()}${aiBox()}${cloudBox()}<p class="mn-foot"><span>Versão</span> ${APP_VERSION}</p>`;
}
function assetClubNames() {
  const names = new Set(
    [
      ...Object.keys(CLUB_BADGES),
      ...(CLUB_DB.clubs || []),
      ...(S.assetClubs || []),
      String(S.nome || S.club || '').trim(),
    ].filter(Boolean),
  );
  S.order.forEach((se) =>
    S.data[se].m.forEach((m) => {
      if (m.adv) names.add(String(m.adv).trim());
    }),
  );
  return [...names].filter((n) => !(CLUB_DB.off || []).includes(norm(n))).sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
function assetRow(kind, name) {
  const key = (kind === 'club' ? 'club:' : 'comp:') + norm(name);
  if (kind === 'club') {
    const current = CLUB_DB.images && CLUB_DB.images[norm(name)],
      fallback = clubBadgeFile(name) ? './assets/clubs/' + clubBadgeFile(name) : '';
    return `<div class="asset-item"><img class="asset-preview" data-club="${esc(name)}" src="${current || fallback || './icons/icon-192.png'}" alt=""><span class="asset-name">${esc(name)}</span><span class="asset-actions"><label class="sm">${current ? 'Trocar escudo' : 'Adicionar escudo'}<input type="file" accept="image/*" hidden data-asset-key="${esc(key)}" data-action="ev" data-ev-change="e32"></label>${current ? `<button type="button" class="x" title="Remover escudo personalizado" data-asset-key="${esc(key)}" data-action="ev" data-ev-click="e33">✕</button>` : ''}<button type="button" class="sm" data-action="delItem" data-kind="club" data-name="${esc(name)}">Excluir time</button></span></div>`;
  }
  const logoKey = key,
    trophyKey = 'trophy:' + norm(name),
    logo = S.img && S.img[logoKey],
    cup = S.img && (S.img[trophyKey] || S.img[name]);
  return `<div class="asset-item comp-asset-item"><span class="asset-name">${esc(name)}</span><div class="asset-previews"><div><small>Logo</small>${compLogo(name, 36)}</div><div><small>Troféu</small>${trophy(name, 36)}</div></div><span class="asset-actions"><label class="sm">${logo ? 'Trocar logo' : 'Adicionar logo'}<input type="file" accept="image/*" hidden data-asset-key="${esc(logoKey)}" data-action="ev" data-ev-change="e32"></label>${logo ? `<button type="button" class="x" title="Remover logo personalizado" data-asset-key="${esc(logoKey)}" data-action="ev" data-ev-click="e33">✕</button>` : ''}<label class="sm">${cup ? 'Trocar troféu' : 'Adicionar troféu'}<input type="file" accept="image/*" hidden data-asset-key="${esc(trophyKey)}" data-action="ev" data-ev-change="e32"></label>${cup ? `<button type="button" class="x" title="Remover troféu personalizado" data-comp="${esc(name)}" data-action="ev" data-ev-click="e34">✕</button>` : ''}<button type="button" class="sm" data-action="delItem" data-kind="comp" data-name="${esc(name)}">Excluir competição</button></span></div>`;
}
var BX = {};
function goalAdd(f) {
  const t = String(new FormData(f).get('t') || '').trim();
  if (!t) return false;
  const d = D();
  d.goals = Array.isArray(d.goals) ? d.goals : [];
  d.goals.push({ t: t.slice(0, 120), done: false });
  save();
  BX.g = true;
  render();
  return false;
}
function goalTog(i) {
  const g = (D().goals || [])[i];
  if (!g) return;
  g.done = !g.done;
  save();
  BX.g = true;
  render();
}
function goalDel(i) {
  const d = D();
  if (!Array.isArray(d.goals) || !d.goals[i]) return;
  bub('Apagar esta meta?', () => {
    d.goals.splice(i, 1);
    save();
    BX.g = true;
    render();
  });
}
function goalsBox() {
  const g = Array.isArray(D().goals) ? D().goals : [],
    ok = g.filter((x) => x.done).length;
  return `<details class="bkd"${BX.g ? ' open' : ''} ontoggle="BX.g=this.open"><summary>Metas da diretoria${g.length ? ' (' + ok + '/' + g.length + ')' : ''}</summary><p class="sub">Objetivos de ${esc(S.cur)} (título, vaga na Champions, não vender o craque…). Marque quando cumprir.</p>${g.map((x, i) => `<label class="chk sw"><input type="checkbox" ${x.done ? 'checked' : ''} data-action="run" data-on="change" data-fn="goalTog" data-n="${i}"><span>${esc(x.t)}</span></label><button type="button" class="x" aria-label="Apagar meta" data-action="run" data-on="click" data-fn="goalDel" data-n="${i}">✕</button>`).join('')}<form class="fc" onsubmit="return goalAdd(this)"><label>Nova meta<input name="t" maxlength="120" autocomplete="off" placeholder="Ex.: Ser campeão da liga" required></label><button class="btn">Adicionar meta</button></form></details>`;
}
function watchAdd(f) {
  const o = Object.fromEntries(new FormData(f)),
    n = String(o.n || '').trim();
  if (!n) return false;
  S.watch = Array.isArray(S.watch) ? S.watch : [];
  S.watch.push({
    n: n.slice(0, 60),
    pos: String(o.pos || '')
      .trim()
      .slice(0, 6),
    v: num(o.v),
    note: String(o.note || '')
      .trim()
      .slice(0, 100),
  });
  save();
  render();
  return false;
}
function watchDel(i) {
  if (!Array.isArray(S.watch) || !S.watch[i]) return;
  bub(
    'Remover da lista de observação?',
    () => {
      S.watch.splice(i, 1);
      save();
      render();
    },
    'Remover',
  );
}
function watchBox() {
  const w = Array.isArray(S.watch) ? S.watch : [];
  return `<h2>Lista de observação${w.length ? ' (' + w.length + ')' : ''}</h2><p class="sub">Jogadores que você quer contratar. Vale para a carreira toda e não entra no elenco.</p>${w.map((x, i) => `<div class="cal-item"><div><b>${esc(x.n)}</b><small>${[x.pos, x.v ? x.v + ' mi' : '', x.note].filter(Boolean).map(esc).join(' · ')}</small></div><button type="button" class="x" aria-label="Remover da lista" data-action="watchDel" data-i="${i}">✕</button></div>`).join('')}<form class="fc" data-action="watchAdd"><label>Jogador<input name="n" maxlength="60" autocomplete="off" required></label><label>Posição<input name="pos" maxlength="6" autocomplete="off" placeholder="Ex.: CA"></label><label>Valor-alvo (milhões)<input name="v" inputmode="decimal" autocomplete="off"></label><label>Observação<input name="note" maxlength="100" autocomplete="off"></label><button class="btn">Adicionar à lista</button></form>`;
}
var CHK = null;
function checkData() {
  const out = [];
  S.order.forEach((se) => {
    const d = S.data[se];
    if (!d) return;
    const ks = new Set(),
      dup = new Set();
    (d.p || []).forEach((p) => {
      if (ks.has(p.k)) dup.add(p.n);
      ks.add(String(p.k));
    });
    if (dup.size) out.push(se + ': jogador repetido no elenco (' + [...dup].join(', ') + ')');
    let nc = 0,
      nd = 0,
      np = 0;
    (d.m || []).forEach((m) => {
      if (!m.c) nc++;
      if (m.date && !validMatchDate(m.date, se)) nd++;
      Object.keys(m.pl || {}).forEach((k) => {
        if (!ks.has(String(k))) np++;
      });
    });
    if (nc) out.push(se + ': ' + nc + ' partida(s) sem competição');
    if (nd) out.push(se + ': ' + nd + ' partida(s) com data fora da temporada');
    if (np) out.push(se + ': ' + np + ' atuação(ões) de jogador que não está mais no elenco');
    (d.cal || []).forEach((e) => {
      if (!validMatchDate(e.date, se)) out.push(se + ': jogo agendado fora da temporada (' + e.adv + ')');
    });
  });
  return out;
}
// Texto para colar junto com os prints numa conversa nova com o Claude (Configurações > Pedido de dados).
const PEDIDO_IA = [
  'Leia os prints da tela "Player Performance" do FIFA e me devolva APENAS um bloco de código JSON, sem explicação, neste formato:',
  '',
  '{"jogadores":[{"nome":"M. Dembélé","nota":7.6,"gols":1,"assistencias":0}]}',
  '',
  'Regras:',
  '- Um item por jogador da lista do meu time, escrevendo o nome exatamente como aparece na tela.',
  '- Nota com ponto decimal. Gols (G) e assistências (AST) como números.',
  '- Se houver mais de um print, junte tudo em um bloco só. Se um jogador aparecer nos dois, coloque uma vez.',
  '- Confira se a soma de gols e assistências bate com a coluna do time à direita. Só avise se não bater.',
  '- Não invente minutos.',
].join('\n');
function pedidoBox() {
  return `<details class="bkd"><summary>Pedido de dados para o Claude</summary><p class="sub">Cole este texto numa conversa nova com o Claude, anexe os prints da tela de desempenho e envie. Copie a resposta e cole em Registrar partida > Colar dados do Claude.</p><textarea readonly rows="9" style="width:100%;box-sizing:border-box;font-size:12px">${esc(PEDIDO_IA)}</textarea><button type="button" class="btn" data-action="pedCopiar">Copiar texto</button></details>`;
}
function checkBox() {
  const r = CHK;
  return `<details class="bkd" id="chk-box"${r ? ' open' : ''}><summary>Verificar dados</summary><p class="sub">Procura inconsistências nesta carreira (partidas sem competição, datas fora da temporada, jogadores repetidos). Só mostra o que achou, não altera nada.</p><button type="button" class="btn" data-action="ev" data-ev-click="e35">Verificar agora</button>${r ? (r.length ? '<ul class="sub">' + r.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<p class="sub">Nenhum problema encontrado. ✔</p>') : ''}</details>`;
}
function assetFill() {
  const a = document.getElementById('asset-clubs'),
    b = document.getElementById('asset-comps');
  if (!a || !b || a.dataset.f) return;
  const L = assetLists();
  a.innerHTML = L.clubs.map((n) => assetRow('club', n)).join('');
  b.innerHTML = L.comps.map((n) => assetRow('comp', n)).join('');
  a.dataset.f = '1';
}
function assetLists() {
  return {
    clubs: assetClubNames(),
    comps: [
      ...new Set([
        ...COMPS,
        ...(S.assetComps || []),
        ...S.order.flatMap((se) =>
          [...S.data[se].m.map((m) => m.c), ...S.data[se].res.map((r) => r.c)].filter(Boolean),
        ),
      ]),
    ]
      .filter((n) => !(S.offComps || []).includes(norm(n)))
      .sort((a, b) => a.localeCompare(b, 'pt-BR')),
  };
}
function assetLibraryBox() {
  const { clubs, comps } = assetLists();
  return `<details class="bkd" id="asset-library" ontoggle="if(this.open)assetFill()"><summary>Bases de dados e skins</summary><p class="sub">A base de clubes é compartilhada entre todas as carreiras deste navegador. Ao atualizar um escudo aqui, ele será usado automaticamente no time treinado, nos adversários e no histórico de partidas. Cada competição mantém o logo separado do troféu personalizado. Os dois são salvos por carreira.</p><form class="asset-tools" onsubmit="return addAssetItem(this)"><label>Adicionar item à lista<select name="kind"><option value="club">Clube</option><option value="comp">Competição</option></select></label><label>Nome do item<input name="name" placeholder="Ex.: Real Sociedad" required></label><button class="btn">Adicionar</button></form><details class="asset-section" open><summary>Clubes <span class="asset-count">${clubs.length} itens</span></summary><input type="search" data-action="libq" data-list="asset-clubs" placeholder="Pesquisar clube" aria-label="Pesquisar clube"><div class="asset-list" id="asset-clubs"></div></details><details class="asset-section"><summary>Competições <span class="asset-count">${comps.length} itens</span></summary><input type="search" data-action="libq" data-list="asset-comps" placeholder="Pesquisar competição" aria-label="Pesquisar competição"><div class="asset-list" id="asset-comps"></div></details><p class="sub">Os escudos personalizados dos clubes ficam na base global e são compartilhados entre carreiras. Logos e troféus das competições são salvos separadamente em cada carreira. Use o ✕ correspondente para remover apenas a imagem escolhida.</p></details>`;
}
function addAssetItem(f) {
  const o = Object.fromEntries(new FormData(f)),
    n = String(o.name || '').trim(),
    kind = o.kind;
  if (!n) return false;
  const field = kind === 'club' ? 'assetClubs' : 'assetComps';
  if (kind === 'club') CLUB_DB.off = (CLUB_DB.off || []).filter((x) => x !== norm(n));
  else S.offComps = (S.offComps || []).filter((x) => x !== norm(n));
  saveClubDb();
  S[field] = S[field] || [];
  if (!S[field].some((x) => norm(x) === norm(n))) S[field].push(n);
  if (kind === 'club' && !CLUB_DB.clubs.some((x) => norm(x) === norm(n))) {
    CLUB_DB.clubs.push(n);
    saveClubDb();
  }
  save();
  render();
  const d = document.getElementById('asset-library');
  if (d) d.open = true;
  return false;
}
function careersBox() {
  return `<details class="bkd" open><summary>Carreiras (${IX.list.filter((c) => !c.arch).length})</summary><p class="sub">Cada carreira guarda seu próprio clube, temporadas, elenco e partidas.</p>${IX.list
    .filter((c) => !c.arch)
    .map(
      (c) =>
        `<div class="row"><span>${c.id === IX.cur ? '●' : '○'}</span><div>${esc(c.name)}</div>${c.id === IX.cur ? '<span class="sub">atual</span>' : `<button class="sm" data-action="run" data-on="click" data-fn="switchCareer" data-s="${c.id}">Abrir</button>`}<button class="sm" data-action="run" data-on="click" data-fn="archAsk" data-s="${c.id}">Arquivar</button>${IX.list.length > 1 ? (confC === c.id ? `<span><button class="sm" data-action="run" data-on="click" data-fn="delCareer" data-s="${c.id}">Apagar mesmo</button> <button class="sm" data-action="ev" data-ev-click="e36">Não</button></span>` : `<button class="x" aria-label="Apagar carreira ${esc(c.name)}" data-action="ev" data-ev-click="e37" data-p0="${c.id}">✕</button>`) : '<span></span>'}</div>`,
    )
    .join('')}
  <form onsubmit="return newCareer(this)"><label>Novo time para treinar<input name="n" list="dl-career-clubs" autocomplete="off" placeholder="Buscar ou digitar o clube" required></label><datalist id="dl-career-clubs">${databaseClubNames()
    .map((n) => `<option value="${esc(n)}">`)
    .join(
      '',
    )}</datalist>${ncFields()}<button class="btn">Criar carreira com este clube</button></form>${archBox()}</details>`;
}

function vRankBase() {
  const statSeason = sub.statSeason === 'all' || S.order.includes(sub.statSeason) ? sub.statSeason : 'all',
    statSeasons = statSeason === 'all' ? S.order : [statSeason];
  const compOpts = [
    ...new Set(
      statSeasons
        .flatMap((s) => [...S.data[s].m.map((m) => m.c), ...S.data[s].res.map((r) => r.c)])
        .filter(Boolean),
    ),
  ].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const statComp = compOpts.includes(sub.statComp) ? sub.statComp : '',
    statVenue = ['Casa', 'Fora', 'Neutro'].includes(sub.statVenue) ? sub.statVenue : '';
  const matchRows = statSeasons.flatMap((s) =>
      S.data[s].m
        .filter((m) => (!statComp || m.c === statComp) && (!statVenue || m.loc === statVenue))
        .map((m) => ({ s, m })),
    ),
    matches = matchRows.map((x) => x.m);
  const playerMap = {},
    matchScoped = !!statComp || !!statVenue;
  if (matchScoped) {
    matchRows.forEach(({ s, m }) => {
      const d = S.data[s],
        pMap = new Map(d.p.map((p) => [String(p.k), p]));
      Object.entries(m.pl || {}).forEach(([k, x]) => {
        const p = pMap.get(String(k));
        if (!p) return;
        const a = playerMap[p.k] || {
          p,
          s: { j: 0, g: 0, a: 0, y: 0, r: 0, mn: 0, df: 0, mv: 0, ns: 0, nw: 0 },
        };
        a.p = p;
        a.s.j++;
        a.s.g += +x.g || 0;
        a.s.a += +x.a || 0;
        a.s.y += +x.y || 0;
        a.s.r += +x.r || 0;
        a.s.mn += x.min != null && x.min !== '' ? +x.min || 90 : 90;
        a.s.df += +x.def || 0;
        if (mvpKeys(m).has(String(p.k))) a.s.mv++;
        if (x.n !== '' && x.n != null) {
          a.s.ns += +x.n;
          a.s.nw++;
        }
        playerMap[p.k] = a;
      });
    });
  } else
    statSeasons.forEach((s) =>
      S.data[s].p.forEach((p) => {
        const st = stats(p, S.data[s]),
          a = playerMap[p.k] || { p, s: { j: 0, g: 0, a: 0, y: 0, r: 0, mn: 0, df: 0, mv: 0, ns: 0, nw: 0 } };
        a.p = p;
        ['j', 'g', 'a', 'y', 'r', 'mn', 'df', 'mv'].forEach((k) => (a.s[k] += st[k]));
        if (st.n != null) {
          const w = Math.max(st.j, 1);
          a.s.ns += st.n * w;
          a.s.nw += w;
        }
        playerMap[p.k] = a;
      }),
    );
  const P = Object.values(playerMap).map(({ p, s }) => {
    const n = s.nw ? s.ns / s.nw : null;
    return {
      p,
      s: {
        j: s.j,
        g: s.g,
        a: s.a,
        y: s.y,
        r: s.r,
        mn: s.mn,
        df: s.df,
        mv: s.mv,
        n,
        nt: n == null ? '–' : n.toFixed(1),
      },
    };
  });
  const filters = `<div class="stats-filters"><label>Temporada<select data-action="run" data-on="change" data-fn="setStatsFilter" data-s="statSeason" data-val="1"><option value="all" ${statSeason === 'all' ? 'selected' : ''}>Todas as temporadas</option>${S.order.map((s) => `<option value="${esc(s)}" ${s === statSeason ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label><label>Competição<select data-action="run" data-on="change" data-fn="setStatsFilter" data-s="statComp" data-val="1"><option value="">Todas</option>${compOpts.map((c) => `<option value="${esc(c)}" ${c === statComp ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label><label>Mando<select data-action="run" data-on="change" data-fn="setStatsFilter" data-s="statVenue" data-val="1"><option value="" ${!statVenue ? 'selected' : ''}>Todos</option>${['Casa', 'Fora', 'Neutro'].map((v) => `<option ${v === statVenue ? 'selected' : ''}>${v}</option>`).join('')}</select></label></div><p class="sub">Temporada filtra todo o painel. Competição e mando filtram partidas, destaques, recordes, retrospecto e atuações individuais registradas. Com esses filtros ativos, números digitados como totais acumulados não podem ser atribuídos a partidas específicas.</p>`;
  const rated = P.filter((x) => x.s.n != null && x.s.j >= 3).sort(
      (a, b) => b.s.n - a.s.n || b.s.g + b.s.a - (a.s.g + a.s.a),
    ),
    cr = rated[0];
  const rows = P.map(({ p, s }) => ({
      k: p.k,
      n: p.n,
      pos: p.pos,
      j: s.j,
      g: s.g,
      a: s.a,
      mn: s.mn,
      df: s.df,
      mv: s.mv,
      nt: s.n,
    })),
    carr = statSeason === 'all',
    minp = carr ? 900 : 450,
    minj = carr ? 10 : 3;
  const p9 = (r) => ((r.g + r.a) * 90) / r.mn,
    card = (tt, arr, fmt) =>
      arr.length
        ? `<div class="ldc"><h4>${tt}</h4><ol>${arr
            .slice(0, 5)
            .map(
              (r) =>
                `<li><button type="button" class="lk${isGone(r.k) ? ' gone-n' : ''}" data-action="perfil" data-k="${r.k}">${posBadge(r.pos)} ${esc(r.n)}</button><b>${fmt(r)}</b></li>`,
            )
            .join('')}</ol></div>`
        : '';
  const cards = [
    card(
      'Artilheiros',
      rows.filter((r) => r.g > 0).sort((a, b) => b.g - a.g),
      (r) => r.g,
    ),
    card(
      'Assistências',
      rows.filter((r) => r.a > 0).sort((a, b) => b.a - a.a),
      (r) => r.a,
    ),
    card(
      'Participações em gol',
      rows.filter((r) => r.g + r.a > 0).sort((a, b) => b.g + b.a - (a.g + a.a)),
      (r) => r.g + r.a,
    ),
    card(
      'Mais jogos',
      rows.filter((r) => r.j > 0).sort((a, b) => b.j - a.j),
      (r) => r.j,
    ),
    card(
      'Mais minutos',
      rows.filter((r) => r.mn > 0).sort((a, b) => b.mn - a.mn),
      (r) => r.mn + ' MIN',
    ),
    card(
      'Mais defesas',
      rows.filter((r) => r.df > 0).sort((a, b) => b.df - a.df),
      (r) => r.df + ' DEF',
    ),
    card(
      'Melhor G+A/90',
      rows.filter((r) => r.mn >= minp).sort((a, b) => p9(b) - p9(a)),
      (r) => fm2(p9(r)),
    ),
    card(
      'Maior nota média',
      rows.filter((r) => r.nt != null && r.j >= minj).sort((a, b) => b.nt - a.nt),
      (r) => (+r.nt).toFixed(1),
    ),
    card(
      'Mais prêmios ★ de melhor da partida',
      rows.filter((r) => r.mv > 0).sort((a, b) => b.mv - a.mv || b.g + b.a - (a.g + a.a)),
      (r) => '★' + r.mv,
    ),
  ].join('');
  // retrospecto por adversário, por nível e recordes (tudo sob os filtros do topo)
  const R = {},
    all = matches.slice();
  all.forEach((m) => {
    const k = (m.adv || '').trim().toLowerCase();
    if (!k) return;
    const r = (R[k] = R[k] || { n: m.adv.trim(), j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 });
    r.j++;
    r.gp += m.gp;
    r.gc += m.gc;
    m.gp > m.gc ? r.v++ : m.gp < m.gc ? r.d++ : r.e++;
  });
  const rl = Object.values(R).sort((a, b) => b.j - a.j || a.n.localeCompare(b.n, 'pt-BR'));
  const rm = rankMap(),
    acc = [
      ['Top 10', 1, 10],
      ['11º ao 50º', 11, 50],
      ['51º ao 150º', 51, 150],
      ['Demais clubes', 151, 1e9],
    ].map((x) => ({ n: x[0], lo: x[1], hi: x[2], j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 }));
  all.forEach((m) => {
    const r = rm.get(norm(m.adv));
    if (!r) return;
    const a = acc.find((z) => r.rank >= z.lo && r.rank <= z.hi);
    a.j++;
    a.gp += m.gp;
    a.gc += m.gc;
    m.gp > m.gc ? a.v++ : m.gp < m.gc ? a.d++ : a.e++;
  });
  const lv = acc.filter((a) => a.j),
    apv = (r) => Math.round(((r.v * 3 + r.e) / (r.j * 3)) * 100) + '%',
    rt = sub.ret === 'n' ? 'n' : 'a';
  const trow = (r, i) =>
    `<tr${rt === 'a' ? ` data-opponent="${esc(norm(r.n))}"${i >= 10 ? ' hidden' : ''}` : ''}><td>${esc(r.n)}</td><td>${r.j}</td><td>${r.v}</td><td>${r.e}</td><td>${r.d}</td><td>${r.gp}–${r.gc}</td><td>${apv(r)}</td></tr>`;
  const retTab = `<div class="chips pl"><button type="button" class="chip2${rt === 'a' ? ' on' : ''}" data-action="retTab" data-v="a">Por adversário</button><button type="button" class="chip2${rt === 'n' ? ' on' : ''}" data-action="retTab" data-v="n">Por nível</button></div>`;
  const cf = (() => {
    const q = rl.filter((r) => r.j >= 3).sort((a, b) => (a.v * 3 + a.e) / a.j - (b.v * 3 + b.e) / b.j),
      c = q[0] && q[0].d > q[0].v ? q[0] : null,
      z = q[q.length - 1],
      fr = z && z.v > z.d ? z : null,
      t = (r) => `${esc(r.n)} · ${r.j}J ${r.v}V ${r.e}E ${r.d}D · ${apv(r)}`;
    return `<p><b>Carrasco:</b> ${c ? t(c) : 'nenhum ainda (mínimo de 3 jogos)'}</p><p><b>Freguês:</b> ${fr ? t(fr) : 'nenhum ainda (mínimo de 3 jogos)'}</p>`;
  })();
  const retHtml = rl.length
    ? `${cf}${retTab}${rt === 'n' ? (lv.length ? `<p class="sub">Pela posição do adversário no ranking interno de clubes. Jogos contra clubes fora do ranking não entram nesta visão.</p><div class="scroll"><table><thead><tr><th>Nível</th><th>J</th><th>V</th><th>E</th><th>D</th><th>Gols</th><th>Aprov.</th></tr></thead><tbody>${lv.map(trow).join('')}</tbody></table></div>` : '<p class="sub">Nenhum adversário dos filtros atuais está no ranking interno de clubes.</p>') : `<label class="ret-search">Buscar adversário<input type="search" placeholder="Filtrar adversários…" data-action="retSearch" aria-label="Buscar adversário no retrospecto"></label><div class="scroll"><table id="ret-table"><thead><tr><th>Adversário</th><th>J</th><th>V</th><th>E</th><th>D</th><th>Gols</th><th>Aprov.</th></tr></thead><tbody>${rl.map(trow).join('')}</tbody></table></div><p class="sub">Exibindo os 10 adversários com mais jogos nos filtros atuais. A busca localiza outros adversários desta seleção.</p>`}`
    : '<p class="sub">Sem partidas para os filtros selecionados.</p>';
  let big = null,
    worst = null,
    u = 0,
    bu = 0,
    w = 0,
    bw = 0;
  const ht = [],
    tot = {};
  matchRows.forEach(({ s, m }) => {
    const gp = +m.gp,
      gc = +m.gc;
    if (isNaN(gp) || isNaN(gc)) return;
    const df = gp - gc;
    if (!big || df > big.df) big = { m, df, s };
    if (!worst || df < worst.df) worst = { m, df, s };
    if (df >= 0) {
      u++;
      bu = Math.max(bu, u);
    } else u = 0;
    if (df > 0) {
      w++;
      bw = Math.max(bw, w);
    } else w = 0;
    tot[s] = (tot[s] || 0) + gp;
    const pm = new Map((S.data[s].p || []).map((p) => [String(p.k), p.n]));
    Object.entries(m.pl || {}).forEach(([k, x]) => {
      const g = +(x && x.g) || 0,
        n = pm.get(String(k));
      if (n && g >= 3) ht.push(n + ' (' + s + ')');
    });
  });
  const ts = Object.entries(tot).sort((a, b) => b[1] - a[1])[0],
    sfx = (s) => (statSeason === 'all' ? ' (' + s + ')' : '');
  const recHtml = big
    ? `<div class="rw"><span>Maior goleada a favor</span><b>${big.df > 0 ? big.m.gp + '–' + big.m.gc + ' vs ' + esc(big.m.adv) + sfx(big.s) : '–'}</b></div><div class="rw"><span>Pior derrota</span><b>${worst.df < 0 ? worst.m.gp + '–' + worst.m.gc + ' vs ' + esc(worst.m.adv) + sfx(worst.s) : '–'}</b></div><div class="rw"><span>Maior sequência invicta</span><b>${bu} jogos</b></div><div class="rw"><span>Maior sequência de vitórias</span><b>${bw} jogos</b></div><div class="rw"><span>Invicto agora</span><b>${u} jogos</b></div><div class="rw"><span>Hat-tricks</span><b>${ht.length}</b></div>${ht.length ? `<p class="sub">${esc(ht.slice(0, 5).join(', '))}${ht.length > 5 ? '…' : ''}</p>` : ''}${statSeason === 'all' && ts && ts[1] > 0 ? `<div class="rw"><span>Temporada com mais gols</span><b>${esc(ts[0])} (${ts[1]})</b></div>` : ''}`
    : '<p class="sub">Sem partidas registradas.</p>';
  return `<h2>${statSeason === 'all' ? 'Estatísticas da carreira' : 'Estatísticas de ' + esc(statSeason)}</h2>${filters}
  ${cr ? `<p>🌟 <b>${statSeason === 'all' ? 'Craque da carreira' : 'Craque da temporada'}:</b> ${esc(cr.p.n)} · Nota ${cr.s.nt} · ${cr.s.j} J · ${cr.s.g} G · ${cr.s.a} A</p>` : `<p class="sub">O ${statSeason === 'all' ? 'craque da carreira' : 'craque da temporada'} aparece quando um jogador tiver nota registrada em pelo menos 3 jogos.</p>`}
  <h2>Destaques</h2>
  <div class="ldr">${cards || '<p class="empty">Os destaques aparecem quando houver atuações registradas.</p>'}</div><p class="sub">G+A/90 só entra com ${minp}+ MIN e a nota média, com ${minj}+ jogos.</p>
  <h2>Recordes</h2>
  ${recHtml}
  <h2>Retrospecto contra adversários</h2>
  ${retHtml}`;
}

function setStatsFilter(k, v) {
  sub[k] = v;
  if (k === 'statSeason') sub.statComp = '';
  render();
}

function filterOpponentRows(q) {
  const query = norm(q),
    rows = [...document.querySelectorAll('#ret-table tbody tr')];
  let shown = 0;
  rows.forEach((row) => {
    const match = !query || row.dataset.opponent.includes(query);
    row.hidden = !match || shown >= 10;
    if (match && shown < 10) shown++;
  });
}

let editT = false;
function tbSet(f, v) {
  const d = D(),
    m = recM(d),
    au = { j: d.m.length, v: m.v, e: m.e, d: m.l, gf: m.gp, gs: m.gc }[f];
  d.tb = d.tb || {};
  if (v === '') delete d.tb[f];
  else {
    const df = +v - au;
    if (df) d.tb[f] = df;
    else delete d.tb[f];
  }
  save();
  render();
}
function setResC(c, v) {
  const d = D(),
    x = d.res.find((y) => y.c === c);
  if (x) {
    x.r = v.trim();
    delete x.auto;
  } else d.res.push({ c, r: v.trim() });
  if (norm(v) === 'campeao') upsertChampion(S.cur, c, S.club);
  else
    d.champs = (d.champs || []).filter(
      (y) => !(norm(y.competition) === norm(c) && norm(y.club) === norm(S.club)),
    );
  save();
  FL = () => [...document.querySelectorAll('.cc[data-cc]')].find((z) => z.dataset.cc === c);
  render();
}
function delRes(c) {
  mark('Campeonato removido');
  const d = D();
  d.res = d.res.filter((y) => y.c !== c);
  save();
  render();
}
const NAVI = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9"/>',
  partidas:
    '<circle cx="12" cy="12" r="9"/><path d="m12 8 3.8 2.8-1.4 4.4H9.6l-1.4-4.4zM12 3v5M20.5 9.5l-4.7 1.3M17.5 19.5l-3.1-4.3M6.5 19.5l3.1-4.3M3.5 9.5l4.7 1.3"/>',
  elenco:
    '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14.2c2.2.3 3.5 2 3.5 4.3"/>',
  transf: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
  rank: '<rect x="4" y="11" width="4" height="9" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><rect x="16" y="14" width="4" height="6" rx="1"/>',
  fim: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
  config:
    '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
};

const INFO_PFX = [
    'A nota-base é uma estimativa',
    'Pela posição do adversário',
    'Marque os jogos de cada mês',
    'Entre com e-mail e senha',
    'Se usar a nuvem',
    'Suas alterações são salvas',
    'A base de clubes é compartilhada',
    'Os escudos personalizados',
    'Cada carreira guarda',
    'Temporada filtra todo o painel',
    'O craque da temporada aparece',
    'Digite os totais da temporada',
    'Soma todas as temporadas',
    'Os títulos vêm dos resultados',
    'Escolha um tom suave',
    'Em verde, o melhor valor',
    'Desligado: a partida guarda',
    'Um passo só:',
    'A idade já vem com +1',
    'Só os campeonatos desta lista',
    'Para números de antes do app',
    'As notas seguem faixas',
    'Para desfazer uma saída',
    'Compra e empréstimo recebido',
    'Valores em milhões',
    'Resultado = vendas',
    'Jogos, gols e assistências de cada jogador',
    'Registre o campeão e',
    'Toque no + de cada',
  ],
  infoOpen = new Set();

const EI_MAP = {
    '✕': '<path d="M18 6 6 18M6 6l12 12"/>',
    '✎': '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    '🏆': '<path d="M6 4h12v5a6 6 0 0 1-12 0z"/><path d="M6 6H3v1a4 4 0 0 0 3 3.9M18 6h3v1a4 4 0 0 1-3 3.9M12 15v3M8 21h8M9.5 18h5"/>',
    '🏅': '<circle cx="12" cy="15" r="5"/><path d="m8.5 11-2-7h4l1.5 4M15.5 11l2-7h-4L12 8"/>',
    '📰': '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2M7.5 9h6M7.5 12.5h6M7.5 16h4"/>',
    '☁': '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/>',
    '💰': '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.6-.8-1.6-1.2-2.8-1.2-1.7 0-2.8.8-2.8 2s1 1.7 2.8 2 2.8.8 2.8 2-1.1 2-2.8 2c-1.2 0-2.2-.4-2.8-1.2M12 6.5V8m0 8v1.5"/>',
    '⚽': '<circle cx="12" cy="12" r="9"/><path d="m12 8 3.8 2.8-1.4 4.4H9.6l-1.4-4.4zM12 3v5M20.5 9.5l-4.7 1.3M17.5 19.5l-3.1-4.3M6.5 19.5l3.1-4.3M3.5 9.5l4.7 1.3"/>',
    '⚙': '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    '💡': '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  },
  EI_RE = new RegExp('[' + Object.keys(EI_MAP).join('') + ']');
function applyEmoji() {
  const w = document.createTreeWalker(document.getElementById('app') || document.body, NodeFilter.SHOW_TEXT),
    L = [];
  let n;
  while ((n = w.nextNode())) {
    if (EI_RE.test(n.data) && !n.parentElement.closest('option,textarea,script,style,datalist')) L.push(n);
  }
  L.forEach((n) => {
    const f = document.createDocumentFragment();
    n.data
      .split(
        new RegExp(
          '(' +
            Object.keys(EI_MAP)
              .map((k) => k)
              .join('|') +
            ')',
        ),
      )
      .forEach((p) => {
        if (EI_MAP[p]) {
          const t = document.createElement('template');
          t.innerHTML = '<svg class="ei" viewBox="0 0 24 24" aria-hidden="true">' + EI_MAP[p] + '</svg>';
          f.appendChild(t.content.firstChild);
        } else if (p) f.appendChild(document.createTextNode(p));
      });
    n.replaceWith(f);
  });
}
function histBase() {
  const o = { tj: 0, tv: 0, p: {} };
  S.order.forEach((s) => {
    const d = S.data[s] || {},
      r = rec(d),
      b = d.tb || {};
    o.tj += Math.max(0, r.j - (d.m || []).length);
    o.tv += +b.v || 0;
    (d.p || []).forEach((p) => {
      const q = p.base || {};
      if (!(q.j || q.g || q.a)) return;
      const e = o.p[p.n] || (o.p[p.n] = { j: 0, g: 0, a: 0 });
      e.j += +q.j || 0;
      e.g += +q.g || 0;
      e.a += +q.a || 0;
    });
  });
  return o;
}
const fa = (x) => String(x == null ? '' : x).replace(/\s*\(formato antigo\)/gi, ' (FA)');
function mvpKeys(m) {
  const e = Object.entries(m.pl || {})
      .filter(([k, x]) => x && x.n !== '' && x.n != null)
      .map(([k, x]) => ({ k, n: +x.n, ga: (+x.g || 0) + (+x.a || 0), g: +x.g || 0 })),
    o = new Set();
  if (e.length >= 2) {
    e.sort((a, b) => b.n - a.n || b.ga - a.ga || b.g - a.g);
    const t = e[0];
    e.filter((x) => x.n === t.n && x.ga === t.ga && x.g === t.g).forEach((x) => o.add(x.k));
  }
  return o;
}
const p90 = (x) => (x && x.mn ? ((x.g + x.a) * 90) / x.mn : 0);
const posCmp = (a, b) => {
  const i = (x) => {
    const n = POS.indexOf(x.pos);
    return n < 0 ? 99 : n;
  };
  return i(a) - i(b) || a.n.localeCompare(b.n, 'pt-BR');
};
function capKey(sn = S.cur) {
  const i = S.order.indexOf(sn);
  for (let j = i; j >= 0; j--) {
    const c = S.data[S.order[j]].cap;
    if (c !== undefined) return c;
  }
  return null;
}
const isCap = (p, sn = S.cur) => {
  const c = capKey(sn);
  return c != null && String(c) === String(p.k);
};
function setCap(v) {
  D().cap = v === '' ? null : +v;
  save();
  render();
}
const capSel = () => {
  const P = D().p.filter((p) => !p.out);
  return P.length
    ? `<label class="so">Capitão<select data-action="run" data-on="change" data-fn="setCap" data-val="1"><option value="">—</option>${P.map((p) => `<option value="${p.k}"${isCap(p) ? ' selected' : ''}>${esc(p.n)}</option>`).join('')}</select></label>`
    : '';
};

const FORMS = {
  '4-3-3': [['PE', 'CA', 'PD'], ['MC', 'MC', 'MC'], ['LE', 'ZAG', 'ZAG', 'LD'], ['GOL']],
  '4-4-2': [['CA', 'CA'], ['ME', 'MC', 'MC', 'MD'], ['LE', 'ZAG', 'ZAG', 'LD'], ['GOL']],
  '4-2-3-1': [['CA'], ['PE', 'MEI', 'PD'], ['VOL', 'VOL'], ['LE', 'ZAG', 'ZAG', 'LD'], ['GOL']],
  '3-5-2': [['CA', 'CA'], ['ALE', 'MC', 'VOL', 'MC', 'ALD'], ['ZAG', 'ZAG', 'ZAG'], ['GOL']],
  '3-4-3': [['PE', 'CA', 'PD'], ['ALE', 'MC', 'MC', 'ALD'], ['ZAG', 'ZAG', 'ZAG'], ['GOL']],
  '4-1-4-1': [['CA'], ['ME', 'MC', 'MC', 'MD'], ['VOL'], ['LE', 'ZAG', 'ZAG', 'LD'], ['GOL']],
  '5-3-2': [['CA', 'CA'], ['MC', 'MC', 'MC'], ['ALE', 'ZAG', 'ZAG', 'ZAG', 'ALD'], ['GOL']],
  '4-5-1': [['CA'], ['ME', 'MC', 'MEI', 'MC', 'MD'], ['LE', 'ZAG', 'ZAG', 'LD'], ['GOL']],
  '4-3-2-1': [['CA'], ['PE', 'PD'], ['MC', 'VOL', 'MC'], ['LE', 'ZAG', 'ZAG', 'LD'], ['GOL']],
  '5-4-1': [['CA'], ['ME', 'MC', 'MC', 'MD'], ['ALE', 'ZAG', 'ZAG', 'ZAG', 'ALD'], ['GOL']],
  '4-1-2-1-2': [['CA', 'CA'], ['MEI'], ['MC', 'MC'], ['VOL'], ['LE', 'ZAG', 'ZAG', 'LD'], ['GOL']],
};
const B4 = ['LE', 'ZAG', 'ZAG', 'LD'],
  B3 = ['ZAG', 'ZAG', 'ZAG'],
  B5 = ['ALE', 'ZAG', 'ZAG', 'ZAG', 'ALD'];
const fSlots = (f) => {
  const R = FORMS[f] || FORMS['4-3-3'],
    o = [];
  R.forEach((r, ri) => {
    const yb = R.length > 1 ? 13 + (ri * 73) / (R.length - 1) : 50,
      isDef = ri === R.length - 2 && r.length >= 4;
    r.forEach((pos, i) => {
      const wing = isDef && (i === 0 || i === r.length - 1);
      o.push({ pos, x: ((i + 1) / (r.length + 1)) * 100, y: wing ? yb - 4 : yb });
    });
  });
  return o;
};
function lnGet() {
  const l = (S.lineup = S.lineup || { f: '4-3-3', s: [] });
  if (!FORMS[l.f]) l.f = '4-3-3';
  while (l.s.length < 11) l.s.push(null);
  l.s.length = 11;
  return l;
}
let lpSlot = null,
  lnSel = null;
Object.assign(FORMS, {
  '4-2-2-2': [['CA', 'CA'], ['MEI', 'MEI'], ['VOL', 'VOL'], B4, ['GOL']],
  '4-4-1-1': [['CA'], ['SA'], ['ME', 'MC', 'MC', 'MD'], B4, ['GOL']],
  '4-1-3-2': [['CA', 'CA'], ['ME', 'MEI', 'MD'], ['VOL'], B4, ['GOL']],
  '4-3-1-2': [['CA', 'CA'], ['MEI'], ['MC', 'VOL', 'MC'], B4, ['GOL']],
  '4-2-4': [['PE', 'CA', 'CA', 'PD'], ['MC', 'MC'], B4, ['GOL']],
  '4-3-3 (volante)': [['PE', 'CA', 'PD'], ['MC', 'VOL', 'MC'], B4, ['GOL']],
  '4-3-3 (falso 9)': [['PE', 'SA', 'PD'], ['MC', 'MC', 'MC'], B4, ['GOL']],
  '4-3-3 (meio ofensivo)': [['PE', 'CA', 'PD'], ['MC', 'MEI', 'MC'], B4, ['GOL']],
  '4-2-3-1 (abertos)': [['CA'], ['ME', 'MEI', 'MD'], ['VOL', 'MC'], B4, ['GOL']],
  '4-4-2 (volantes)': [['CA', 'CA'], ['ME', 'VOL', 'VOL', 'MD'], B4, ['GOL']],
  '4-5-1 (volante)': [['CA'], ['ME', 'MC', 'VOL', 'MC', 'MD'], B4, ['GOL']],
  '3-4-1-2': [['CA', 'CA'], ['MEI'], ['ALE', 'MC', 'MC', 'ALD'], B3, ['GOL']],
  '3-4-2-1': [['CA'], ['MEI', 'MEI'], ['ALE', 'MC', 'MC', 'ALD'], B3, ['GOL']],
  '3-5-1-1': [['CA'], ['SA'], ['ALE', 'MC', 'VOL', 'MC', 'ALD'], B3, ['GOL']],
  '5-2-3': [['PE', 'CA', 'PD'], ['MC', 'MC'], B5, ['GOL']],
  '5-2-1-2': [['CA', 'CA'], ['MEI'], ['MC', 'MC'], B5, ['GOL']],
});
const fEff = (l) =>
  fSlots(l.f).map((q, i) => ({
    pos: (l.r && l.r[i]) || q.pos,
    x: l.o && l.o[i] ? l.o[i][0] : q.x,
    y: l.o && l.o[i] ? l.o[i][1] : q.y,
  }));
let lnEdit = false,
  lnDragged = false,
  lnDrag = null;
function lpRole(r) {
  const l = lnGet(),
    i = lpSlot;
  if (i == null) return;
  const base = fSlots(l.f)[i];
  l.r = l.r || {};
  if (r === base.pos) delete l.r[i];
  else l.r[i] = r;
  lnChanged();
  lpShow();
}
function lnReset() {
  const l = lnGet();
  delete l.r;
  delete l.o;
  lnSel = null;
  lnChanged();
}
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest && e.target.closest('.fc-slot.edit');
  if (!b) return;
  lnDrag = {
    b,
    pt: b.parentElement.getBoundingClientRect(),
    i: +b.dataset.i,
    sx: e.clientX,
    sy: e.clientY,
    moved: false,
  };
  try {
    b.setPointerCapture(e.pointerId);
  } catch (_) {}
});
document.addEventListener('pointermove', (e) => {
  const d = lnDrag;
  if (!d) return;
  if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
  d.moved = true;
  d.x = Math.min(94, Math.max(6, ((e.clientX - d.pt.left) / d.pt.width) * 100));
  d.y = Math.min(92, Math.max(8, ((e.clientY - d.pt.top) / d.pt.height) * 100));
  d.b.style.left = d.x + '%';
  d.b.style.top = d.y + '%';
});
document.addEventListener('pointercancel', () => {
  lnDrag = null;
});
document.addEventListener('pointerup', () => {
  const d = lnDrag;
  lnDrag = null;
  if (!d || !d.moved) return;
  lnDragged = true;
  const l = lnGet();
  l.o = l.o || {};
  l.o[d.i] = [Math.round(d.x), Math.round(d.y)];
  setTimeout(() => {
    lnDragged = false;
  }, 0);
  lnChanged();
});

const lpPl = (k) => (k == null ? null : D().p.find((p) => String(p.k) === String(k) && !p.out) || null);
const SEEDED = new WeakSet();
function seedDraft() {
  if (!SEEDED.has(draft)) {
    SEEDED.add(draft);
    matchET = false;
    BANCO = lnBench();
    const l = IX.noCopyLn ? null : S.lineup;
    if (l && l.s)
      l.s.forEach((k) => {
        const p = lpPl(k);
        if (p && !draft[p.k]) draft[p.k] = { g: 0, a: 0, y: 0, r: 0, n: '', min: dMin('n'), def: 0 };
      });
  }
  return draft;
}

// ===== Escalações salvas: S.lineups=[{id,n,f,s,r,o}] =====
const lnCp = (l) => JSON.parse(JSON.stringify({ f: l.f, s: l.s, r: l.r, o: l.o, bn: l.bn, bm: l.bm }));
const lnChips = () => {
  const a = S.lineups || [];
  return a.length
    ? `<div><p class="sub">Escalações salvas</p><div class="chips">${a.map((x) => `<button type="button" class="chip2" data-action="lnUse" data-id="${esc(x.id)}">${esc(x.n)}</button>`).join('')}</div></div>`
    : '';
};
const lnSaved = () => {
  const a = S.lineups || [];
  return `<h3>Escalações salvas</h3><p class="sub">Salve a escalação atual com um nome e use de novo em qualquer jogo. Ao usar, ela vira a escalação atual e você pode ajustar à vontade sem mudar a salva.</p><div class="tools"><label class="so">Nome<input id="ln-nome" type="text" maxlength="30" autocomplete="off" placeholder="Ex.: Titular, Copa, Reservas"></label><button type="button" class="sm" data-action="lnSave">Salvar escalação atual</button></div>${a
    .map((x) => {
      const n = x.s.filter((k) => lpPl(k)).length,
        miss = x.s.filter((k) => k != null && !lpPl(k)).length;
      return `<div class="picked-player"><div><b>${esc(x.n)}</b><div class="sub">${esc(x.f)} · ${n}/11${miss ? ` · ${miss} fora do elenco` : ''}</div></div><button type="button" class="sm" data-action="lnUse" data-id="${esc(x.id)}">Usar</button></div><details class="ed"><summary>Opções de ${esc(x.n)}</summary><div class="tools"><button type="button" class="sm" data-action="lnUpd" data-id="${esc(x.id)}">Atualizar com a atual</button><button type="button" class="sm" data-action="lnRen" data-id="${esc(x.id)}">Renomear</button><button type="button" class="sm" data-action="lnDel" data-id="${esc(x.id)}">Excluir</button></div></details>`;
    })
    .join('')}`;
};
function lnSave() {
  const el = document.getElementById('ln-nome'),
    n = el ? el.value.trim() : '';
  if (!n) {
    alert('Dê um nome para a escalação.');
    return;
  }
  const l = lnGet();
  if (!l.s.some((k) => lpPl(k))) {
    alert('Escale ao menos um jogador antes de salvar.');
    return;
  }
  S.lineups = S.lineups || [];
  const one = S.lineups.find((x) => norm(x.n) === norm(n));
  if (one) {
    if (!confirm('Já existe uma escalação com esse nome. Substituir pela atual?')) return;
    mark('Escalação atualizada');
    delete one.r;
    delete one.o;
    Object.assign(one, lnCp(l));
  } else {
    mark('Escalação salva');
    S.lineups.push(Object.assign({ id: 'l' + nk(), n }, lnCp(l)));
  }
  save();
  render();
}
function lnUse(id) {
  const x = (S.lineups || []).find((y) => y.id === id);
  if (!x) return;
  const c = lnCp(x),
    miss = c.s.filter((k) => k != null && !lpPl(k)).length;
  c.s = c.s.map((k) => (lpPl(k) ? k : null));
  S.lineup = c;
  lnGet();
  BANCO = lnBench();
  lnChanged();
  const m = document.getElementById('rem-root');
  if (m) {
    m.remove();
    REMD = null;
    lnRemind();
  }
  if (miss)
    alert(
      miss +
        (miss > 1
          ? ' jogadores dessa escalação não estão mais no elenco e ficaram vagos.'
          : ' jogador dessa escalação não está mais no elenco e ficou vago.'),
    );
}
function lnUpd(id) {
  const x = (S.lineups || []).find((y) => y.id === id);
  if (!x) return;
  const l = lnGet();
  if (!l.s.some((k) => lpPl(k))) {
    alert('A escalação atual está vazia.');
    return;
  }
  if (!confirm('Substituir "' + x.n + '" pela escalação atual?')) return;
  mark('Escalação atualizada');
  delete x.r;
  delete x.o;
  Object.assign(x, lnCp(l));
  save();
  render();
}
function lnRen(id) {
  const x = (S.lineups || []).find((y) => y.id === id);
  if (!x) return;
  const n = (prompt('Novo nome da escalação', x.n) || '').trim();
  if (!n || n === x.n) return;
  if (S.lineups.some((y) => y !== x && norm(y.n) === norm(n))) {
    alert('Já existe uma escalação com esse nome.');
    return;
  }
  mark('Escalação renomeada');
  x.n = n.slice(0, 30);
  save();
  render();
}
function lnDel(id) {
  const x = (S.lineups || []).find((y) => y.id === id);
  if (!x) return;
  bub(
    'Excluir a escalação "' + x.n + '"?',
    () => {
      mark('Escalação excluída');
      S.lineups = S.lineups.filter((y) => y !== x);
      save();
      render();
    },
    'Excluir',
  );
}

// ===== Categoria de base: D().y=[{k,n,nr,nat,pos,id,ov,pot,foot}] =====
let editY = null;
const elSubs = () =>
  `<div class="chips pl"><button type="button" class="chip2${sub.el === 'b' ? '' : ' on'}" data-action="elSub" data-v="p">Elenco principal ${D().p.filter((p) => !p.out).length}</button><button type="button" class="chip2${sub.el === 'b' ? ' on' : ''}" data-action="elSub" data-v="b">Base ${(D().y || []).length}</button></div>`;
const ytFind = (k) => (D().y || []).find((y) => String(y.k) === String(k));
function vYouth() {
  const Y = D().y || [],
    sec = fsec.base || 'TODOS',
    ord = so.base || 'pot';
  const cnt = { n: Y.length, GOL: 0, DEF: 0, MEI: 0, ATQ: 0 };
  Y.forEach((y) => {
    const s = sectorOf(y.pos);
    if (cnt[s] != null) cnt[s]++;
  });
  const kf =
    {
      pot: (y) => -(y.pot || 0),
      ovr: (y) => -(y.ov || 0),
      idade: (y) => y.id || 99,
      pos: (y) => posIx(y) * 1000 - (y.ov || 0),
      nome: (y) => y.n.toLowerCase(),
    }[ord] || (() => 0);
  const l = Y.filter((y) => sec === 'TODOS' || sectorOf(y.pos) === sec).sort((a, b) => {
    const x = kf(a),
      z = kf(b);
    return typeof x === 'string' ? x.localeCompare(z, 'pt-BR') : x - z;
  });
  const chips = ['TODOS', 'GOL', 'DEF', 'MEI', 'ATQ']
    .map(
      (s) =>
        `<button type="button" class="chip2${sec === s ? ' on' : ''}" ${s !== 'TODOS' ? `style="--c:var(--s-${s})"` : ''} data-action="ytFil" data-v="${s}">${s === 'TODOS' ? 'Todos' : s} ${s === 'TODOS' ? cnt.n : cnt[s]}</button>`,
    )
    .join('');
  const ordSel = `<label class="so">Ordenar por<select data-action="ytOrd">${[
    ['pot', 'Potencial'],
    ['ovr', 'Overall'],
    ['idade', 'Idade'],
    ['pos', 'Posição (setor)'],
    ['nome', 'Nome (A–Z)'],
  ]
    .map(([v, t]) => `<option value="${v}"${ord === v ? ' selected' : ''}>${t}</option>`)
    .join('')}</select></label>`;
  const row = (y) => {
    const o = editY === y.k,
      info = [
        natTag(y.nat),
        y.id ? y.id + ' anos' : '',
        y.foot ? { Direito: 'D', Esquerdo: 'E', Ambidestro: 'Amb' }[y.foot] || y.foot : '',
      ]
        .filter(Boolean)
        .join(' · ');
    const ei = (f, lab, tp, ex) =>
      `<label>${lab}<input type="${tp}" ${ex || ''} value="${esc(y[f] || '')}" data-action="ytSet" data-k="${y.k}" data-f="${f}"></label>`;
    return `<div class="picked-player" style="box-shadow:inset 4px 0 0 var(--s-${sectorOf(y.pos)});padding-left:10px"><div><b>${y.nr ? `<span class="nn">${y.nr}</span> ` : ''}${esc(y.n)}</b><div class="sub">${posBadge(y.pos)} ${esc(info)}</div><div class="sub">Overall <b class="${ovClass(y.ov)}">${y.ov || '–'}</b> · Potencial <b class="${ovClass(y.pot)}">${y.pot || '–'}</b></div></div><button type="button" class="sm" data-action="ytUp" data-k="${y.k}">Subir</button><button type="button" class="sm" data-action="ytEd" data-k="${y.k}" aria-label="Editar ${esc(y.n)}">${o ? 'Fechar' : '✎'}</button><button type="button" class="x" data-action="ytDel" data-k="${y.k}" aria-label="Dispensar ${esc(y.n)}">✕</button></div>${o ? `<div class="ef lnbox">${ei('n', 'Nome', 'text')}${ei('nr', 'Número', 'number', 'min="1" max="99"')}${ei('nat', 'Nacionalidade', 'text', 'list="dl-nat" autocomplete="off"')}<label>Posição<select data-action="ytSet" data-k="${y.k}" data-f="pos">${posOpts(y.pos)}</select></label>${ei('id', 'Idade', 'number', 'min="14" max="50"')}${ei('ov', 'Overall', 'number', 'min="1" max="99"')}${ei('pot', 'Potencial', 'number', 'min="1" max="99"')}<label>Pé<select data-action="ytSet" data-k="${y.k}" data-f="foot">${FOOT.map((x) => `<option ${x === y.foot ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>` : ''}`;
  };
  return `<details class="add"><summary>+ Adicionar jovem</summary>
  <form data-action="ytAdd">
   <label>Nome<input name="n" required></label>
   <label>Número<input type="number" name="nr" min="1" max="99"></label>
   <label>Nacionalidade<input name="nat" list="dl-nat" autocomplete="off" placeholder="Digite e escolha"></label>
   <label>Posição<select name="pos">${posOpts(undefined, true)}</select></label>
   <label>Idade<input type="number" name="id" min="14" max="50"></label>
   <label>Overall<input type="number" name="ov" min="1" max="99"></label>
   <label>Potencial<input type="number" name="pot" min="1" max="99"></label>
   <label>Pé<select name="foot">${FOOT.map((x) => `<option>${x}</option>`).join('')}</select></label>
   <button class="btn">Adicionar à base</button></form></details>
  ${Y.length ? `<div class="tools">${ordSel}<div class="chips">${chips}</div></div>` : ''}
  ${l.length ? l.map(row).join('') : `<p class="empty">${Y.length ? 'Nenhum jovem neste setor.' : 'Base vazia nesta temporada. Adicione os jovens que você contratou para a academia.'}</p>`}
  <p class="sub">Subir leva o jovem para o elenco principal com os mesmos dados. Dispensar remove da base. Overall e potencial você atualiza no ✎ conforme eles evoluem. A base não aparece na escalação nem nas estatísticas, e vem para a próxima temporada com +1 de idade.</p>`;
}
function ytAdd(f) {
  const o = Object.fromEntries(new FormData(f)),
    n = (o.n || '').trim();
  if (!n) return;
  const d = D();
  d.y = d.y || [];
  mark('Jovem adicionado à base');
  d.y.push({
    n,
    nr: +o.nr || 0,
    nat: (o.nat || '').trim(),
    pos: o.pos,
    id: +o.id || 0,
    ov: +o.ov || 0,
    pot: +o.pot || 0,
    foot: o.foot,
    k: nk(),
  });
  save();
  render();
}
function ytUp(k) {
  const d = D(),
    y = ytFind(k);
  if (!y) return;
  mark('Jogador subiu para o elenco principal');
  d.p.push({ ...y });
  d.y = d.y.filter((x) => x !== y);
  if (editY === y.k) editY = null;
  save();
  render();
}
function ytDel(k) {
  const d = D(),
    y = ytFind(k);
  if (!y) return;
  bub(
    'Dispensar ' + y.n + ' da base?',
    () => {
      mark('Jovem dispensado da base');
      d.y = d.y.filter((x) => x !== y);
      if (editY === y.k) editY = null;
      save();
      render();
    },
    'Dispensar',
  );
}
function ytSet(k, f, el) {
  const y = ytFind(k);
  if (!y) return;
  if (['id', 'ov', 'pot', 'nr'].includes(f)) y[f] = +el.value || 0;
  else {
    const v = el.value.trim();
    if (f === 'n' && !v) {
      render();
      return;
    }
    y[f] = v;
  }
  save();
  render();
}
function lnChanged() {
  const un = Object.values(draft).every(
    (x) =>
      x &&
      !(+x.g || +x.a || +x.y || +x.r || +x.def) &&
      (x.n === '' || x.n == null) &&
      (x.min == null || +x.min === 90 || +x.min === 120),
  );
  if (un) draft = {};
  save();
  render();
}
function lnForm(f) {
  const l = lnGet(),
    old = fEff(l),
    pool = l.s.map((k, i) => ({ k, pos: old[i] && old[i].pos })).filter((x) => x.k != null),
    res = fSlots(f).map(() => null);
  fSlots(f).forEach((sl, i) => {
    const j = pool.findIndex((x) => x.pos === sl.pos);
    if (j >= 0) {
      res[i] = pool[j].k;
      pool.splice(j, 1);
    }
  });
  l.f = f;
  l.s = res;
  delete l.r;
  delete l.o;
  lnSel = null;
  lnChanged();
}
function lpShow() {
  let m = document.getElementById('lp-root');
  if (lpSlot == null) {
    if (m) m.remove();
    return;
  }
  if (!m) {
    m = document.createElement('div');
    m.id = 'lp-root';
    document.body.appendChild(m);
  }
  m.innerHTML = lpHtml();
}
function lpOpen(i) {
  lpSlot = i;
  lpShow();
}
function lpClose() {
  lpSlot = null;
  lpShow();
}
function lpPick(k) {
  const l = lnGet(),
    i = lpSlot;
  if (i == null) return;
  const j = l.s.findIndex((x) => x != null && String(x) === String(k));
  if (j >= 0 && j !== i) l.s[j] = l.s[i];
  l.s[i] = k;
  lpSlot = null;
  lnSel = null;
  lpShow();
  lnChanged();
}
function lpRemove() {
  const l = lnGet();
  if (lpSlot != null) l.s[lpSlot] = null;
  lpSlot = null;
  lnSel = null;
  lpShow();
  lnChanged();
}
function lnClear() {
  const l = lnGet();
  l.s = l.s.map(() => null);
  lnSel = null;
  lnChanged();
}
function lnAuto() {
  const l = lnGet(),
    sl = fEff(l),
    used = new Set(l.s.filter((k) => lpPl(k)).map(String)),
    pool = D()
      .p.filter((p) => !p.out && !used.has(String(p.k)))
      .sort((a, b) => (b.ov || 0) - (a.ov || 0) || posCmp(a, b));
  sl.forEach((q, i) => {
    if (lpPl(l.s[i])) return;
    let j = pool.findIndex((p) => p.pos === q.pos);
    if (j < 0) j = pool.findIndex((p) => sectorOf(p.pos) === sectorOf(q.pos));
    if (j < 0 && q.pos !== 'GOL') j = pool.findIndex((p) => p.pos !== 'GOL');
    if (j < 0 && pool.length) j = 0;
    if (j >= 0) {
      l.s[i] = pool[j].k;
      pool.splice(j, 1);
    }
  });
  lnSel = null;
  lnChanged();
}
function lnCardTap(tp, v) {
  if (tp === 's') {
    const i = +v;
    if (lnDragged) {
      lnDragged = false;
      return;
    }
    if (lnEdit) {
      lpOpen(i);
      return;
    }
    const l = lnGet(),
      p = lpPl(l.s[i]);
    if (!lnSel) {
      if (!p) lpOpen(i);
      else {
        lnSel = { t: 's', i };
        render();
      }
      return;
    }
    if (lnSel.t === 's') {
      if (lnSel.i === i) {
        lnSel = null;
        render();
        return;
      }
      const t = l.s[lnSel.i];
      l.s[lnSel.i] = l.s[i];
      l.s[i] = t;
      lnSel = null;
      lnChanged();
      return;
    }
    if (lnSel.t === 'b') {
      const k = lnSel.k,
        j = l.s.findIndex((x) => x != null && String(x) === String(k));
      if (j >= 0 && j !== i) l.s[j] = l.s[i];
      l.s[i] = k;
      lnSel = null;
      lnChanged();
    }
    return;
  }
  if (!lnSel) {
    lnSel = { t: 'b', k: v };
    render();
    return;
  }
  if (lnSel.t === 'b') {
    lnSel = String(lnSel.k) === String(v) ? null : { t: 'b', k: v };
    render();
    return;
  }
  if (lnSel.t === 's') {
    const l = lnGet(),
      i = lnSel.i,
      j = l.s.findIndex((x) => x != null && String(x) === String(v));
    if (j >= 0 && j !== i) l.s[j] = l.s[i];
    l.s[i] = v;
    lnSel = null;
    lnChanged();
  }
}
const fcPitchSvg = () => {
  const gid = 'fpg' + ++kitUid;
  return `<svg class="fc-pitch-svg" viewBox="0 0 800 540" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#182230" stop-opacity=".94"/><stop offset="100%" stop-color="#1f2d3e" stop-opacity=".98"/></linearGradient></defs><polygon points="122,18 678,18 784,522 16,522" fill="url(#${gid})" stroke="#4c627a" stroke-width="2.2"/><polygon points="102,115 698,115 718,212 82,212" fill="#fff" fill-opacity=".022"/><polygon points="60,310 740,310 760,414 40,414" fill="#fff" fill-opacity=".022"/><line x1="73" y1="252" x2="727" y2="252" stroke="#4c627a" stroke-width="1.6" stroke-opacity=".75"/><ellipse cx="400" cy="252" rx="88" ry="37" fill="none" stroke="#4c627a" stroke-width="1.6" stroke-opacity=".75"/><polygon points="270,18 530,18 544,92 256,92" fill="none" stroke="#4c627a" stroke-width="1.6" stroke-opacity=".75"/><polygon points="335,18 465,18 470,48 330,48" fill="none" stroke="#4c627a" stroke-width="1.5" stroke-opacity=".75"/><polygon points="222,422 578,422 598,522 202,522" fill="none" stroke="#4c627a" stroke-width="1.8" stroke-opacity=".8"/><polygon points="310,476 490,476 498,522 302,522" fill="none" stroke="#4c627a" stroke-width="1.6" stroke-opacity=".8"/><path d="M 335 422 A 68 28 0 0 1 465 422" fill="none" stroke="#4c627a" stroke-width="1.6" stroke-opacity=".75"/></svg>`;
};
const SHIRT_ICO =
  '<svg class="ei" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l3 2h2l3-2 4 4-2.5 3.5L16 10v10H8V10l-1.5 1.5L4 8z"/></svg>';
function lpHtml() {
  if (lpSlot == null) return '';
  const l = lnGet(),
    s = fEff(l)[lpSlot];
  if (!s) return '';
  const all = D().p.filter((p) => !p.out),
    inl = new Set(l.s.filter((k) => k != null).map(String)),
    item = (p) =>
      `<button type="button" class="lp-i" data-action="run" data-on="click" data-fn="lpPick" data-s="${esc(String(p.k))}">${posBadge(p.pos)}<span>${p.nr ? `<span class="nn">#${p.nr}</span> ` : ''}${esc(p.n)}</span>${p.ov ? `<b class="${ovClass(p.ov)}" style="margin-left:auto">${p.ov}</b>` : ''}${inl.has(String(p.k)) ? `<em style="${p.ov ? 'margin-left:6px' : ''}">em campo</em>` : ''}</button>`,
    A = all.filter((p) => p.pos === s.pos).sort(posCmp),
    B = all.filter((p) => p.pos !== s.pos).sort(posCmp);
  return `<div class="lp" data-action="ev" data-ev-click="e38"><div class="lp-c"><div class="lp-h"><b>Escalar em ${s.pos}</b><button type="button" class="sm" data-action="run" data-on="click" data-fn="lpClose">Fechar</button></div>${l.s[lpSlot] != null ? `<button type="button" class="sm" data-action="run" data-on="click" data-fn="lpRemove">Remover desta posição</button>` : ''}<p class="lp-s">Função desta posição</p><div class="lp-r">${POS.map((r) => `<button type="button" class="sm${r === s.pos ? ' on' : ''}" data-action="run" data-on="click" data-fn="lpRole" data-s="${r}">${r}</button>`).join('')}</div>${A.length ? `<p class="lp-s">Jogadores de ${s.pos}</p>${A.map(item).join('')}` : ''}${B.length ? `<p class="lp-s">${A.length ? 'Outras posições' : 'Todos os jogadores'}</p>${B.map(item).join('')}` : ''}${all.length ? '' : '<p class="empty">Cadastre jogadores no Elenco primeiro.</p>'}</div></div>`;
}
const lnBench = () => {
  const l = lnGet(),
    xi = l.s.map(String);
  return (l.bn || [])
    .filter((k) => !xi.includes(k) && D().p.some((p) => !p.out && String(p.k) === k))
    .slice(0, l.bm || 7);
};
// Divide quem está fora dos 11 em Banco e Não relacionados; o botão de cada cartão move entre os dois.
const lnBenchSecs = (list, cards, grid) => {
  const sel = lnBench(),
    max = lnGet().bm || 7,
    sec = (on, t, extra) => {
      const h = list
        .map((p, i) =>
          sel.includes(String(p.k)) === on
            ? `<div>${cards[i]}<button type="button" class="sm" data-action="lnBn" data-k="${p.k}"${on ? ' aria-label="Tirar do banco"' : ''}>${on ? '✕' : '+ Banco'}</button></div>`
            : '',
        )
        .join('');
      return `<div class="sq-sec"><div class="sq-sec-h"><b>${t}</b>${extra}</div>${h ? `<div class="${grid}">${h}</div>` : '<p class="sub" style="margin:0">Nenhum jogador.</p>'}</div>`;
    };
  return (
    sec(
      true,
      `Banco (${sel.length}/${max})`,
      `<label class="so">Limite<input type="number" min="1" max="15" inputmode="numeric" value="${max}" data-action="lnBnMax"></label>`,
    ) +
    sec(
      false,
      `Não relacionados (${list.length - sel.length})`,
      '<span>Toque em + Banco para relacionar</span>',
    )
  );
};
function vLineup() {
  const l = lnGet(),
    sl = fEff(l),
    allP = D().p.filter((p) => !p.out),
    inSet = new Set(l.s.filter((k) => lpPl(k)).map(String)),
    bench = allP.filter((p) => !inSet.has(String(p.k))).sort(posCmp),
    n = inSet.size,
    edited = !!((l.r && Object.keys(l.r).length) || (l.o && Object.keys(l.o).length)),
    vw = sub.ln === 'l' ? 'l' : 'c';
  if (
    lnSel &&
    ((lnSel.t === 's' && !lpPl(l.s[lnSel.i])) ||
      (lnSel.t === 'b' && (!lpPl(lnSel.k) || inSet.has(String(lnSel.k)))))
  )
    lnSel = null;
  let selBar = '';
  if (lnSel && !lnEdit) {
    if (lnSel.t === 's') {
      const sp = lpPl(l.s[lnSel.i]),
        spos = sl[lnSel.i].pos;
      selBar = `<div class="ln-selbar"><span>Selecionado: <b>${esc(sp.n)} (${esc(spos)})</b> — toque em outro jogador para trocar</span><div class="ln-selbar-act"><button type="button" class="sm" data-action="ev" data-ev-click="e39">Função / lista</button><button type="button" class="sm" data-action="ev" data-ev-click="e40">Tirar</button><button type="button" class="sm" data-action="ev" data-ev-click="e41">Cancelar</button></div></div>`;
    } else {
      const bp = lpPl(lnSel.k);
      if (bp)
        selBar = `<div class="ln-selbar"><span>Selecionado: <b>${esc(bp.n)} (reserva)</b> — toque em um titular ou vaga para escalar</span><div class="ln-selbar-act"><button type="button" class="sm" data-action="ev" data-ev-click="e41">Cancelar</button></div></div>`;
    }
  }
  const subTabs = `<div class="chips ln-subtabs"><button type="button" class="chip2${vw === 'c' ? ' on' : ''}" data-action="ev" data-ev-click="e42">⚽ Campo</button><button type="button" class="chip2${vw === 'l' ? ' on' : ''}" data-action="ev" data-ev-click="e43">${SHIRT_ICO} Titulares e Reservas</button></div>`;
  const tools = `<div class="tools"><label class="so">Formação<select data-action="run" data-on="change" data-fn="lnForm" data-val="1">${Object.keys(
    FORMS,
  )
    .map((f) => `<option${f === l.f ? ' selected' : ''}>${f}</option>`)
    .join(
      '',
    )}</select></label>${n < 11 && allP.length ? `<button type="button" class="sm" data-action="run" data-on="click" data-fn="lnAuto">Completar 11</button>` : ''}<button type="button" class="sm" data-action="run" data-on="click" data-fn="lnClear">Limpar</button>${vw === 'c' ? `<button type="button" class="sm" data-action="ev" data-ev-click="e44">${lnEdit ? 'Concluir edição' : 'Editar posições'}</button>` : ''}${edited ? `<button type="button" class="sm" data-action="run" data-on="click" data-fn="lnReset">Restaurar formação</button>` : ''}<span class="sub" style="margin:0">${n}/11 escalados${edited ? ' · formação editada' : ''}</span></div>${lnEdit && vw === 'c' ? '<p class="sub">Arraste cada posição para ajustar no campo. Toque nela para trocar o jogador ou a função (ex.: MC para VOL).</p>' : ''}`;
  let body = '';
  if (vw === 'c') {
    const pSlots = sl
      .map((q, i) => {
        const p = lpPl(l.s[i]),
          isSel = lnSel && lnSel.t === 's' && lnSel.i === i;
        if (!p)
          return `<button type="button" class="fc-slot empty${lnEdit ? ' edit' : ''}" data-i="${i}" style="left:${q.x}%;top:${q.y}%" data-action="ev" data-ev-click="e45" data-p0="${i}" aria-label="Escalar ${esc(q.pos)}"><div class="fc-shield empty"><span class="fc-pos">${esc(q.pos)}</span><span class="fc-plus">+</span></div><span class="fc-name">${esc(q.pos)}</span></button>`;
        return `<button type="button" class="fc-slot${isSel ? ' sel' : ''}${lnEdit ? ' edit' : ''}" data-i="${i}" style="left:${q.x}%;top:${q.y}%" data-action="ev" data-ev-click="e45" data-p0="${i}" aria-label="${esc(p.n)} (${esc(q.pos)})">${isCap(p) ? '<span class="fc-cap">C</span>' : ''}<div class="fc-shield"><span class="fc-pos">${esc(q.pos)}</span><span class="fc-ovr ${ovClass(p.ov)}">${p.ov || '–'}</span>${kitSvg(p.nr, q.pos === 'GOL')}</div><span class="fc-name">${esc(p.n)}</span></button>`;
      })
      .join('');
    const bSlots = bench.map((p) => {
      const isSel = lnSel && lnSel.t === 'b' && String(lnSel.k) === String(p.k);
      return `<button type="button" class="fc-slot bench${isSel ? ' sel' : ''}" data-action="ev" data-ev-click="e46" data-p0="${esc(String(p.k))}" aria-label="${esc(p.n)} (reserva)"><div class="fc-shield"><span class="fc-pos">${esc(p.pos)}</span><span class="fc-ovr ${ovClass(p.ov)}">${p.ov || '–'}</span>${kitSvg(p.nr, p.pos === 'GOL')}</div><span class="fc-name">${esc(p.n)}</span></button>`;
    });
    body = `<div class="fc-arena"><div class="fc-pitch">${fcPitchSvg()}${pSlots}</div></div>${lnBenchSecs(bench, bSlots, 'fc-bench-grid')}</div>`;
  } else {
    const ordIdx = [...sl.keys()].sort((a, b) => sl[b].y - sl[a].y || sl[a].x - sl[b].x);
    const stCards = ordIdx
      .map((i) => {
        const q = sl[i],
          p = lpPl(l.s[i]),
          isSel = lnSel && lnSel.t === 's' && lnSel.i === i;
        if (!p)
          return `<button type="button" class="sq-card empty" data-action="run" data-on="click" data-fn="lpOpen" data-n="${i}"><div class="sq-meta"><b>+ Escalar ${esc(q.pos)}</b><small>${posBadge(q.pos)} Vaga aberta</small></div></button>`;
        return `<button type="button" class="sq-card${isSel ? ' sel' : ''}"${lesAtual(p.k) ? ' style="opacity:.4"' : ''} data-action="ev" data-ev-click="e45" data-p0="${i}">${kitSvg(p.nr, q.pos === 'GOL')}<div class="sq-meta"><b>${esc(p.n)}${isCap(p) ? ' <span class="sq-cap">C</span>' : ''}</b><small>${posBadge(q.pos)}${p.nr ? ' #' + p.nr : ''}${p.pos && p.pos !== q.pos ? ' · ' + esc(p.pos) : ''}</small></div><span class="sq-ovr ${ovClass(p.ov)}">${p.ov || '–'}</span></button>`;
      })
      .join('');
    const bnCards = bench.map((p) => {
      const isSel = lnSel && lnSel.t === 'b' && String(lnSel.k) === String(p.k);
      return `<button type="button" class="sq-card${isSel ? ' sel' : ''}"${lesAtual(p.k) ? ' style="opacity:.4"' : ''} data-action="ev" data-ev-click="e46" data-p0="${esc(String(p.k))}">${kitSvg(p.nr, p.pos === 'GOL')}<div class="sq-meta"><b>${esc(p.n)}</b><small>${posBadge(p.pos)}${p.nr ? ' #' + p.nr : ''}</small></div><span class="sq-ovr ${ovClass(p.ov)}">${p.ov || '–'}</span></button>`;
    });
    body = `<div class="sq-sec"><div class="sq-sec-h"><b>Titulares (${n}/11)</b><span>Toque em dois jogadores para trocar entre titulares e reservas</span></div><div class="sq-grid">${stCards}</div></div>${lnBenchSecs(bench, bnCards, 'sq-grid')}`;
  }
  return `<h2>Escalação</h2><p class="sub">Toque no + de cada posição vazia para escalar ou toque em dois jogadores (titular e reserva) para trocar. Os titulares escalados já vêm selecionados ao registrar uma partida nova, e você pode desmarcar qualquer um na hora.</p>${subTabs}${tools}${selBar}${body}${lnSaved()}`;
}

function exportCSV() {
  const q = (v) => {
      v = v == null ? '' : String(v);
      return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
    },
    rows = [
      [
        'Temporada',
        'Jogador',
        'Posição',
        'Jogos',
        'Gols',
        'Assistências',
        'G+A',
        'MIN',
        'Defesas',
        'Amarelos',
        'Vermelhos',
        'Nota média',
        'Melhor da partida',
      ],
    ];
  S.order.forEach((sn) => {
    const d = S.data[sn] || {};
    (d.p || []).forEach((p) => {
      const t = stats(p, d),
        nt = t.nt == null || t.nt === '–' || t.nt === '' ? '' : String(t.nt).replace('.', ',');
      rows.push([
        sn,
        p.n,
        p.pos || '',
        t.j,
        t.g,
        t.a,
        t.g + t.a,
        t.mn,
        p.pos === 'GOL' ? t.df : '',
        t.y,
        t.r,
        nt,
        t.mv || 0,
      ]);
    });
  });
  const csv = '\ufeff' + rows.map((r) => r.map(q).join(';')).join('\r\n'),
    a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download =
    'estatisticas-' +
    String(S.club || 'carreira')
      .replace(/[^\w-]+/g, '-')
      .toLowerCase() +
    '.csv';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}

let matchET = false;
const dMin = (c) => (c === 'n' ? (matchET ? 120 : 90) : (D().m[+c] || {}).et ? 120 : 90);
function etToggle(on) {
  matchET = !!on;
  Object.values(draft).forEach((x) => {
    if (x && (on ? +x.min === 90 : +x.min === 120)) x.min = on ? 120 : 90;
  });
  if (typeof refreshPicked === 'function') refreshPicked('n');
}
let REMD = null;
function lnMini() {
  const l = lnGet();
  return `<div class="fc-arena mini"><div class="fc-pitch mini">${fcPitchSvg()}${fEff(l)
    .map((q, i) => {
      const p = lpPl(l.s[i]);
      return p
        ? `<span class="fc-slot" style="left:${q.x}%;top:${q.y}%"><span class="fc-shield"><span class="fc-pos">${esc(q.pos)}</span><span class="fc-ovr ${ovClass(p.ov)}">${p.ov || ''}</span>${kitSvg(p.nr, q.pos === 'GOL')}</span><span class="fc-name">${esc(p.n)}</span></span>`
        : `<span class="fc-slot empty" style="left:${q.x}%;top:${q.y}%"><span class="fc-shield empty"><span class="fc-pos">${esc(q.pos)}</span></span></span>`;
    })
    .join('')}</div></div>`;
}
function lnRemind() {
  const l = S.lineup,
    key = S.cur + '|' + D().m.length;
  if (!l || !l.s || !l.s.some((k) => lpPl(k)) || IX.noLnRemind || IX.noCopyLn || REMD === key) return;
  REMD = key;
  let m = document.getElementById('rem-root');
  if (!m) {
    m = document.createElement('div');
    m.id = 'rem-root';
    document.body.appendChild(m);
  }
  m.innerHTML = `<div class="lp"><div class="lp-c"><div class="lp-h"><b>Revise a escalação</b></div><p class="sub">Estes titulares já vêm selecionados neste registro.</p>${lnChips()}${lnMini()}<label class="chk"><input type="checkbox" id="rem-off"><span>Não mostrar de novo</span></label><div class="rem-btns"><button type="button" class="sm" data-action="ev" data-ev-click="e47">Ajustar escalação</button><button type="button" class="btn" data-action="ev" data-ev-click="e48">Usar assim e continuar</button></div></div></div>`;
}
function remGo(adj) {
  const off = document.getElementById('rem-off');
  if (off && off.checked) {
    IX.noLnRemind = true;
    saveIx();
  }
  const m = document.getElementById('rem-root');
  if (m) m.remove();
  if (adj) {
    sub.pm = 'e';
    fo.m = false;
    render();
  }
}

const PF_ICO =
  '<svg class="ei" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6"/></svg>';
const sl = (x) =>
  String(x)
    .replace(/^\d\d(\d\d)\/(\d\d)$/, '$1/$2')
    .replace(/^\d\d(\d\d)$/, "'$1");
function spark(vals, labs, dec) {
  const w = 300,
    h = 76,
    pad = 22,
    v = vals.filter((x) => x != null);
  if (!v.length) return '<p class="sub">Sem dados ainda.</p>';
  let mn = Math.min(...v),
    mx = Math.max(...v);
  if (mx - mn < 0.5) {
    mn -= 0.5;
    mx += 0.5;
  }
  const X = (i) => (vals.length === 1 ? w / 2 : pad + (i * (w - 2 * pad)) / (vals.length - 1)),
    Y = (x) => h - 24 - ((x - mn) / (mx - mn)) * (h - 46),
    pts = vals.map((x, i) => (x == null ? null : [X(i), Y(x)]));
  let path = '';
  pts.forEach((p) => {
    if (p) path += (path ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
  });
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" role="img"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>${pts.map((p, i) => (p ? `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="currentColor"/><text x="${p[0].toFixed(1)}" y="${(p[1] - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="currentColor">${(+vals[i]).toFixed(dec)}</text>` : '')).join('')}${labs.map((l, i) => `<text x="${X(i).toFixed(1)}" y="${h - 6}" text-anchor="middle" font-size="9" fill="currentColor" opacity=".65">${esc(l)}</text>`).join('')}</svg>`;
}
function craqueOf(sn) {
  const d = S.data[sn];
  if (!d) return null;
  const P = (d.p || [])
    .map((p) => ({ p, s: stats(p, d) }))
    .filter((x) => x.s.n != null && x.s.j >= 3)
    .sort((a, b) => b.s.mv - a.s.mv || b.s.n - a.s.n || b.s.g + b.s.a - (a.s.g + a.s.a));
  return P.length ? String(P[0].p.k) : null;
}
let pfState = { k: null, tab: 'hist', sn: 'all', bsn: 'all' };
function pfRefresh() {
  if (pfState.k == null) return;
  const c = document.querySelector('#pf-root .pf-c');
  if (c) {
    const x = (c.querySelector('.pf-tabs') || {}).scrollLeft || 0;
    c.innerHTML = perfilHtml(pfState.k);
    c.querySelector('.pf-tabs').scrollLeft = x;
  }
}
function pfSetTab(t) {
  pfState.tab = t;
  pfRefresh();
}
function pfSetSn(s) {
  pfState.sn = s;
  pfRefresh();
}
function pfSetBSn(s) {
  pfState.bsn = s;
  pfRefresh();
}
// Campeão: título dado à mão, 90+ minutos, gol ou assistência, ou banco em metade dos jogos.
// Sem atuações nem banco registrados na competição, vale a presença no elenco.
function campeao(p, sn, comp, jogos) {
  const man = (p.tit || {})[sn + '|' + norm(comp)];
  if (man != null) return !!man;
  const ms = (S.data[sn].m || []).filter((m) => norm(m.c) === norm(comp));
  if (!ms.some((m) => Object.keys(m.pl || {}).length || (m.bn || []).length)) return !p.out || jogos > 0;
  let min = 0,
    ga = 0,
    bn = 0;
  ms.forEach((m) => {
    const x = (m.pl || {})[p.k];
    if (x) {
      min += x.min == null || x.min === '' ? 90 : +x.min;
      ga += (+x.g || 0) + (+x.a || 0);
    }
    if ((m.bn || []).includes(String(p.k))) bn++;
  });
  return min >= 90 || ga > 0 || bn >= Math.ceil(ms.length / 2);
}
const lesAtual = (k) => ((S.les || {})[k] || []).find((l) => l.ate == null);
function perfilHtml(k) {
  const R = S.order
    .map((sn) => {
      const d = S.data[sn],
        p = (d.p || []).find((q) => String(q.k) === String(k));
      return p ? { s: sn, p, st: stats(p, d) } : null;
    })
    .filter(Boolean);
  if (!R.length) return '';
  const last = R[R.length - 1].p,
    isGK = last.pos === 'GOL' || R.some((r) => r.p.pos === 'GOL'),
    T = { j: 0, g: 0, a: 0, mn: 0, df: 0, mv: 0, ns: 0, nw: 0 };
  R.forEach(({ st }) => {
    T.j += st.j;
    T.g += st.g;
    T.a += st.a;
    T.mn += st.mn;
    T.df += st.df;
    T.mv += st.mv;
    if (st.n != null) {
      const w = Math.max(st.j, 1);
      T.ns += st.n * w;
      T.nw += w;
    }
  });
  const nota = T.nw ? T.ns / T.nw : null,
    caps = R.filter((r) => isCap(r.p, r.s)).map((r) => r.s),
    cr = R.filter((r) => craqueOf(r.s) === String(k)).map((r) => r.s),
    nt = natTag(last.nat);
  const best = [];
  R.forEach(({ s: sn, p }) => {
    (S.data[sn].m || []).forEach((m) => {
      const x = (m.pl || {})[p.k];
      if (!x || x.n === '' || x.n == null) return;
      best.push({ sn, m, x, n: +x.n, ga: (+x.g || 0) + (+x.a || 0), mv: mvpKeys(m).has(String(p.k)) });
    });
  });
  best.sort(
    (a, b) => b.n - a.n || b.ga - a.ga || String(b.m.date || '').localeCompare(String(a.m.date || '')),
  );
  const pNames = new Set(R.map((r) => norm(r.p.n)).filter(Boolean));
  pNames.add(norm(last.n));
  const cMap = new Map(),
    titBySn = {};
  let clubCnt = 0,
    indCnt = 0;
  R.forEach(({ s: sn, p, st }) => {
    titBySn[sn] = [];
    {
      seasonChampions(sn)
        .filter((c) => norm(c.club) === norm(S.club))
        .forEach((c) => {
          const ok = campeao(p, sn, c.competition, st.j);
          titBySn[sn].push({
            ico: ok ? trophy(c.competition, 20) : '—',
            t:
              c.competition +
              (ok ? '' : ' (sem título)') +
              ` <button type="button" class="sm" data-action="titulo" data-k="${p.k}" data-id="${esc(sn)}" data-c="${esc(c.competition)}" data-v="${ok ? 0 : 1}">${ok ? 'Tirar' : 'Dar'} título</button>`,
          });
          if (!ok) return;
          const ck = norm(c.competition);
          if (!cMap.has(ck)) cMap.set(ck, { c: c.competition, s: [] });
          cMap.get(ck).s.push(sn);
          clubCnt++;
          titBySn[sn].push({ ico: trophy(c.competition, 20), t: c.competition });
        });
    }
    ((S.data[sn] || {}).aw || []).forEach((a) => {
      if (a && pNames.has(norm(a.p))) {
        titBySn[sn].push({ ico: '🏅', t: a.a + (a.c ? ' (' + a.c + ')' : '') });
      }
    });
    if (craqueOf(sn) === String(k)) titBySn[sn].push({ ico: '⭐', t: 'Craque da temporada' });
  });
  const clubList = [...cMap.values()].sort((a, b) => b.s.length - a.s.length);
  const aMap = new Map();
  S.order.forEach((sn) =>
    ((S.data[sn] || {}).aw || []).forEach((a) => {
      if (!a || !pNames.has(norm(a.p))) return;
      const ak = norm(a.a);
      if (!aMap.has(ak)) aMap.set(ak, { a: a.a, s: [] });
      aMap.get(ak).s.push(a.c ? `${sn} (${a.c})` : sn);
      indCnt++;
    }),
  );
  const indList = [...aMap.values()].sort((a, b) => b.s.length - a.s.length);
  const totTit = clubCnt;
  const tab = pfState.tab || 'hist',
    labs = R.map((r) => sl(r.s)),
    kp = (v, l, cl) => `<div><b${cl ? ` class="${cl}"` : ''}>${v}</b><span>${l}</span></div>`;
  const tabs = [
    ['hist', '📊 Histórico'],
    ['temp', '📅 Por temporada'],
    ['comp', '🏟️ Competições'],
    ['best', '⚽ Melhores jogos'],
    ['tit', `🏆 Títulos${totTit ? ` <span class="pf-cnt">(${totTit})</span>` : ''}`],
    ['feitos', '🎖️ Feitos'],
    ['les', '🩹 Lesões'],
  ]
    .map(
      ([id, lb]) =>
        `<button type="button" class="pf-tab${tab === id ? ' on' : ''}" data-action="run" data-on="click" data-fn="pfSetTab" data-s="${id}">${lb}</button>`,
    )
    .join('');
  let body = '';
  if (tab === 'hist') {
    body = `<div class="pf-k">${kp(R.length, 'Temp.')}${kp(T.j, 'Jogos')}${kp(T.g, 'Gols')}${kp(T.a, 'Ass.')}${kp(T.g + T.a, 'G+A')}${kp(T.mn, 'MIN')}${kp(nota != null ? nota.toFixed(1) : '–', 'Nota')}${kp(isGK ? T.df : fm2(T.mn ? ((T.g + T.a) * 90) / T.mn : 0), isGK ? 'DEF' : 'G+A/90')}</div>
    <p class="pf-s">Evolução da nota</p>${spark(
      R.map((r) => (r.st.n != null ? +r.st.n : null)),
      labs,
      1,
    )}
    <p class="pf-s">Evolução do overall</p>${spark(
      R.map((r) => (+r.p.ov > 0 ? +r.p.ov : null)),
      labs,
      0,
    )}`;
  } else if (tab === 'temp') {
    const curSn = pfState.sn !== 'all' && R.some((r) => r.s === pfState.sn) ? pfState.sn : 'all';
    const chips =
      R.length > 1
        ? `<div class="pf-chips"><button type="button" class="chip2${curSn === 'all' ? ' on' : ''}" data-action="run" data-on="click" data-fn="pfSetSn" data-s="all">Todas</button>${R.map((r) => `<button type="button" class="chip2${curSn === r.s ? ' on' : ''}" data-action="run" data-on="click" data-fn="pfSetSn" data-s="${esc(r.s)}">${esc(sl(r.s))}</button>`).join('')}</div>`
        : '';
    if (curSn === 'all') {
      body =
        chips +
        `<div class="scroll"><table class="ptab"><thead><tr><th>Temp.</th><th>Ovr</th><th>Nota</th><th>J</th><th>G</th><th>A</th><th>MIN</th>${isGK ? '<th class="pf-def">DEF</th>' : ''}<th>★</th></tr></thead><tbody>${R.map(({ s: sn, p, st }) => `<tr class="pf-row" data-action="run" data-on="click" data-fn="pfSetSn" data-s="${esc(sn)}"><td>${esc(sn)}${isCap(p, sn) ? ' <span class="cap">C</span>' : ''}</td><td class="${ovClass(p.ov)}">${p.ov || '–'}</td><td><span class="rating ${ratingClass(st.n)}">${st.n != null ? (+st.n).toFixed(1) : '–'}</span></td><td>${st.j}</td><td>${st.g}</td><td>${st.a}</td><td>${st.mn}</td>${isGK ? `<td class="pf-def">${p.pos === 'GOL' ? st.df : '–'}</td>` : ''}<td>${st.mv || '–'}</td></tr>`).join('')}${R.length > 1 ? `<tr class="pf-tot"><td>Total</td><td>–</td><td><span class="rating ${ratingClass(nota)}">${nota != null ? nota.toFixed(1) : '–'}</span></td><td>${T.j}</td><td>${T.g}</td><td>${T.a}</td><td>${T.mn}</td>${isGK ? `<td class="pf-def">${T.df}</td>` : ''}<td>${T.mv || '–'}</td></tr>` : ''}</tbody></table></div>${R.length > 1 ? '<p class="sub" style="margin:6px 0 0;font-size:12px">Toque numa temporada para ver o detalhe.</p>' : ''}`;
    } else {
      const r = R.find((x) => x.s === curSn),
        st = r.st,
        p = r.p,
        tt = titBySn[curSn] || [];
      body =
        chips +
        `<p class="pf-s">Temporada ${esc(r.s)}${isCap(p, r.s) ? ' · <span class="cap">C</span> Capitão' : ''}</p>
      <div class="pf-k">${kp(p.ov || '–', 'Overall', ovClass(p.ov))}${kp(st.n != null ? (+st.n).toFixed(1) : '–', 'Nota')}${kp(st.j, 'Jogos')}${kp(st.mn, 'MIN')}${kp(st.g, 'Gols')}${kp(st.a, 'Ass.')}${kp(isGK ? st.df : fm2(p90(st)), isGK ? 'DEF' : 'G+A/90')}${kp(st.mv || '–', '★')}</div>
      <p class="pf-s">Conquistas nesta temporada</p>${tt.length ? tt.map((x) => `<div class="pf-tit"><span>${x.ico}</span><div class="pf-ti"><b>${esc(x.t)}</b></div></div>`).join('') : '<p class="sub">Nenhum título ou prêmio registrado nesta temporada.</p>'}`;
    }
  } else if (tab === 'comp') {
    const cur = R.some((r) => r.s === pfState.sn) ? pfState.sn : 'all',
      M = new Map();
    R.filter((r) => cur === 'all' || r.s === cur).forEach(({ s: sn, p }) =>
      (S.data[sn].m || []).forEach((m) => {
        const x = (m.pl || {})[p.k];
        if (!x) return;
        const key = norm(m.c),
          c = M.get(key) || { c: m.c || 'Sem competição', j: 0, g: 0, a: 0, mn: 0, ns: 0, nw: 0 };
        c.j++;
        c.g += +x.g || 0;
        c.a += +x.a || 0;
        c.mn += x.min == null || x.min === '' ? 90 : +x.min;
        if (x.n !== '' && x.n != null) {
          c.ns += +x.n;
          c.nw++;
        }
        M.set(key, c);
      }),
    );
    const chip = (v, l) =>
      `<button type="button" class="chip2${cur === v ? ' on' : ''}" data-action="run" data-on="click" data-fn="pfSetSn" data-s="${esc(v)}">${esc(l)}</button>`;
    body =
      `<div class="pf-chips">${chip('all', 'Total')}${R.map((r) => chip(r.s, sl(r.s))).join('')}</div>` +
      (M.size
        ? `<div class="scroll"><table class="ptab"><thead><tr><th>Competição</th><th>J</th><th>G</th><th>A</th><th>MIN</th><th>Nota</th></tr></thead><tbody>${[...M.values()]
            .sort((a, b) => b.j - a.j)
            .map(
              (c) =>
                `<tr><td>${esc(c.c)}</td><td>${c.j}</td><td>${c.g}</td><td>${c.a}</td><td>${c.mn}</td><td>${c.nw ? (c.ns / c.nw).toFixed(1) : '–'}</td></tr>`,
            )
            .join('')}</tbody></table></div>`
        : '<p class="sub">Aparece quando houver atuações registradas nas partidas.</p>');
  } else if (tab === 'best') {
    const bSeas = [...new Set(best.map((b) => b.sn))],
      curB = pfState.bsn !== 'all' && bSeas.includes(pfState.bsn) ? pfState.bsn : 'all';
    const bChips =
      bSeas.length > 1
        ? `<div class="pf-chips"><button type="button" class="chip2${curB === 'all' ? ' on' : ''}" data-action="run" data-on="click" data-fn="pfSetBSn" data-s="all">Carreira toda</button>${bSeas.map((s) => `<button type="button" class="chip2${curB === s ? ' on' : ''}" data-action="run" data-on="click" data-fn="pfSetBSn" data-s="${esc(s)}">${esc(sl(s))}</button>`).join('')}</div>`
        : '';
    const list = best.filter((b) => curB === 'all' || b.sn === curB).slice(0, 10);
    body =
      bChips +
      (list.length
        ? list
            .map(
              (b) =>
                `<div class="bj"><span class="rating ${ratingClass(b.n)}">${b.n.toFixed(1)}</span><div><b>vs ${esc(b.m.adv || '')} ${b.m.gp}–${b.m.gc}</b>${b.mv ? ' <span class="mv">★</span>' : ''}<br><small>${esc(fa(b.m.c || ''))} · ${esc(b.sn)} · ${+b.x.g || 0} G · ${+b.x.a || 0} A${isGK && (+b.x.def || 0) ? ' · ' + +b.x.def + ' DEF' : ''}</small></div></div>`,
            )
            .join('') +
          '<p class="sub" style="margin:6px 0 0;font-size:12px">Top 10 pela nota · ★ = melhor da partida</p>'
        : '<p class="sub">Aparecem quando houver partidas com nota registrada.</p>');
  } else if (tab === 'les') {
    const br = (d) => (d ? d.split('-').reverse().join('/') : '—'),
      hist = ((S.les || {})[k] || [])
        .map((l) => `<div class="pf-tit"><span style="font-size:22px">🩹</span><div class="pf-ti"><b>${esc(l.t)}</b><span>${br(l.de)} · ${l.ate == null ? 'lesionado' : 'recuperado ' + br(l.ate)}</span></div></div>`)
        .join('');
    body = `${lesAtual(k) ? `<button type="button" class="btn" data-action="ev" data-ev-click="lesFim" data-p0="${k}">Se recuperou</button>` : `<div class="ef"><label>Lesão<input name="lt" placeholder="ex.: tornozelo"></label><label>Data<input name="ld" type="date" value="${defaultMatchDate(S.cur) || ''}"></label><button type="button" class="btn" data-action="ev" data-ev-click="lesNova" data-p0="${k}">Marcar lesão</button></div>`}<p class="pf-s">Histórico</p>${hist || '<p class="sub">Nenhuma lesão registrada.</p>'}`;
  } else if (tab === 'feitos') {
    let ht = 0,
      pk = 0,
      mn = 0;
    R.forEach(({ s: sn, p }) =>
      (S.data[sn].m || []).forEach((m) => {
        const g = +((m.pl || {})[p.k] || {}).g || 0;
        if (g === 4) pk++;
        else if (g === 5) mn++;
        else if (g === 3 || g >= 6) ht += Math.floor(g / 3);
      }),
    );
    const row = (ico, t, s, n) =>
      `<div class="pf-tit"><span style="font-size:22px">${ico}</span><div class="pf-ti"><b>${t}</b><span>${s}</span></div><span class="pf-tn">${n}×</span></div>`;
    const iHtml =
      (cr.length ? row('⭐', `Craque da temporada (${esc(S.club)})`, cr.map(esc).join(' · '), cr.length) : '') +
      indList.map((x) => row('🏅', esc(x.a), x.s.map(esc).join(' · '), x.s.length)).join('') +
      (T.mv ? row('★', 'Melhor da partida', 'Carreira toda', T.mv) : '');
    body = `${isGK ? '' : `<p class="pf-s" style="margin-top:4px">Gols num jogo</p><div class="pf-k">${kp(ht, 'Hat-tricks')}${kp(pk, 'Pôquer')}${kp(mn, 'Manita')}</div>`}<p class="pf-s">Prêmios individuais</p>${iHtml || '<p class="sub">Nenhum prêmio individual registrado para este jogador.</p>'}<p class="sub" style="margin-top:10px">Capitão: <b>${caps.length ? esc(caps.join(', ')) : '–'}</b></p>`;
  } else {
    const cHtml = clubList.length
      ? clubList
          .map(
            (x) =>
              `<div class="pf-tit"><span>${trophy(x.c, 28)}</span><div class="pf-ti"><b>${esc(x.c)}</b><span>${x.s.map(esc).join(' · ')}</span></div><span class="pf-tn">${x.s.length}×</span></div>`,
          )
          .join('')
      : '<p class="sub">Nenhum título com o clube enquanto esteve no elenco.</p>';
    body = `<p class="pf-s" style="margin-top:4px">Títulos com o clube</p>${cHtml}`;
  }
  return `<div class="lp-h"><b>Perfil do jogador</b><button type="button" class="sm" data-action="run" data-on="click" data-fn="perfilClose">Fechar</button></div>
  <div class="pf-h">${posBadge(last.pos)}<h3>${esc(last.n)}</h3>${nt ? `<span class="sub">${esc(nt)}</span>` : ''}${caps.length ? ` <span class="cap" title="Capitão">C</span>` : ''}${T.mv ? ` <span class="mv">★${T.mv}</span>` : ''}</div>
  <div class="pf-tabs">${tabs}</div>${body}`;
}
function perfilOpen(k) {
  if (String(pfState.k) !== String(k)) pfState = { k, tab: 'hist', sn: 'all', bsn: 'all' };
  const h = perfilHtml(k);
  if (!h) return;
  let m = document.getElementById('pf-root');
  if (!m) {
    m = document.createElement('div');
    m.id = 'pf-root';
    document.body.appendChild(m);
  }
  m.innerHTML = `<div class="lp" data-action="ev" data-ev-click="e49"><div class="lp-c pf-c">${h}</div></div>`;
}
let pfDrag = null;
document.addEventListener('pointerdown', (e) => {
  const t = e.target.closest('.pf-tabs');
  if (t && e.pointerType === 'mouse') pfDrag = { t, x: e.clientX, s: t.scrollLeft, moved: false };
});
document.addEventListener('pointermove', (e) => {
  if (!pfDrag) return;
  const d = e.clientX - pfDrag.x;
  if (Math.abs(d) > 5) pfDrag.moved = true;
  if (pfDrag.moved) pfDrag.t.scrollLeft = pfDrag.s - d;
});
document.addEventListener('pointerup', () => setTimeout(() => (pfDrag = null), 0));
document.addEventListener('click', (e) => { if (pfDrag && pfDrag.moved) { e.stopPropagation(); e.preventDefault(); } }, true);
document.addEventListener('wheel', (e) => {
  const t = e.target.closest && e.target.closest('.pf-tabs');
  if (t && t.scrollWidth > t.clientWidth) { e.preventDefault(); t.scrollLeft += e.deltaY + e.deltaX; }
}, { passive: false });
function perfilClose() {
  pfState.k = null;
  const m = document.getElementById('pf-root');
  if (m) m.remove();
}

function renameSeason(from, to) {
  if (!from || !to || from === to || !S.data[from] || S.data[to]) return false;
  S.data[to] = S.data[from];
  delete S.data[from];
  S.order = S.order.map((x) => (x === from ? to : x)).sort();
  if (S.cur === from) S.cur = to;
  save();
  return true;
}
function seasonEdit() {
  let m = document.getElementById('se-root');
  if (!m) {
    m = document.createElement('div');
    m.id = 'se-root';
    document.body.appendChild(m);
  }
  const opts = '';
  m.innerHTML = `<div class="lp" data-action="ev" data-ev-click="e50"><div class="lp-c"><div class="lp-h"><b>Corrigir a temporada</b><button type="button" class="sm" data-action="run" data-on="click" data-fn="seClose">Fechar</button></div><p class="sub">Troca o nome da temporada atual (${esc(S.cur)}). Jogadores, partidas e tudo o que já foi registrado continuam nela.</p><label class="so">Nova temporada<input id="se-sel" type="number" inputmode="numeric" min="1000" max="9999" value="${sYr(S.cur)}"></label><div class="rem-btns"><button type="button" class="btn" data-action="run" data-on="click" data-fn="seApply">Aplicar</button></div></div></div>`;
}
function seClose() {
  const m = document.getElementById('se-root');
  if (m) m.remove();
}
function seApply() {
  const e = document.getElementById('se-sel'),
    v = sNorm(e && e.value);
  if (!v) {
    alert('Digite um ano com 4 dígitos.');
    return;
  }
  if (v !== S.cur && S.data[v]) {
    alert('A temporada ' + v + ' já existe nesta carreira.');
    return;
  }
  seClose();
  if (v !== S.cur && renameSeason(S.cur, v)) {
    draft = {};
    render();
  }
}
function seasonAdd() {
  let m = document.getElementById('se-root');
  if (!m) {
    m = document.createElement('div');
    m.id = 'se-root';
    document.body.appendChild(m);
  }
  m.innerHTML = `<div class="lp" data-action="ev" data-ev-click="e50"><div class="lp-c"><div class="lp-h"><b>Outra temporada</b><button type="button" class="sm" data-action="run" data-on="click" data-fn="seClose">Fechar</button></div><p class="sub">Digite o ano em que a temporada começa (1000 a 9999). Ela abre no formato da sua carreira e o calendário se ajusta sozinho.</p><label class="so">Ano<input id="se-yr" type="number" inputmode="numeric" min="1000" max="9999" value="${sYr(S.cur)}" data-action="ev" data-ev-input="e51"></label><p class="sub">Temporada: <b id="se-pv">${esc(S.cur)}</b></p><div class="rem-btns"><button type="button" class="btn" data-action="run" data-on="click" data-fn="seAddGo">Abrir</button></div></div></div>`;
}
function seAddGo() {
  const e = document.getElementById('se-yr'),
    q = sNorm(e && e.value);
  if (!q) {
    alert('Digite um ano com 4 dígitos.');
    return;
  }
  seClose();
  goSeason(q);
}
async function shareImgs() {
  try {
    const cid = IX.cur;
    IX.imgShared = IX.imgShared || {};
    if (IX.imgShared[cid]) return;
    if (typeof waitMediaReady === 'function') await waitMediaReady();
    const all = await idbGetAllImgs(),
      mine = (S.img = S.img || {});
    let n = 0;
    const best = {};
    Object.keys(all).forEach((k) => {
      if (!k.startsWith('c:')) return;
      const p = k.split(':'),
        ik = p.slice(2).join(':');
      if (p[1] === cid || !ik || !all[k]) return;
      if (best[ik] == null) best[ik] = all[k];
    });
    for (const ik of Object.keys(best)) {
      if (mine[ik] == null || mine[ik] === '') {
        mine[ik] = best[ik];
        await idbPutImg('c:' + cid + ':' + ik, best[ik]);
        n++;
      }
    }
    if (typeof CAREER_IMGS === 'object' && CAREER_IMGS)
      CAREER_IMGS[cid] = Object.assign({}, CAREER_IMGS[cid] || {}, mine);
    IX.imgShared[cid] = true;
    saveIx();
    if (n) render();
  } catch (e) {}
}

let arcMsg = '';
const fmtBytes = (b) =>
  b >= 1048576
    ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB'
    : Math.max(1, Math.round(b / 1024)) + ' KB';
async function gz(str) {
  const cs = new CompressionStream('gzip'),
    w = cs.writable.getWriter();
  w.write(new TextEncoder().encode(str));
  w.close();
  const buf = new Uint8Array(await new Response(cs.readable).arrayBuffer());
  let b = '';
  for (let i = 0; i < buf.length; i += 8192) b += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
  return btoa(b);
}
async function gunz(b64) {
  const bin = atob(b64),
    u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  const ds = new DecompressionStream('gzip'),
    w = ds.writable.getWriter();
  w.write(u);
  w.close();
  return await new Response(ds.readable).text();
}
function archSummary(d) {
  let j = 0,
    v = 0,
    e = 0,
    l = 0,
    gp = 0,
    gc = 0,
    t = 0;
  const G = {},
    O = d.order || [];
  O.forEach((sn) => {
    const x = d.data[sn] || {},
      r = rec(x);
    j += r.j;
    v += r.v;
    e += r.e;
    l += r.l;
    gp += r.gp;
    gc += r.gc;
    t += (x.res || []).filter((q) => norm(q.r) === 'campeao').length;
    (x.p || []).forEach((p) => {
      const st = stats(p, x),
        h = (G[p.k] = G[p.k] || { n: p.n, g: 0 });
      h.n = p.n;
      h.g += st.g;
    });
  });
  const top = Object.values(G).sort((a, b) => b.g - a.g)[0];
  return {
    club: d.club || 'Carreira',
    n: O.length,
    from: O[0] || '',
    to: O[O.length - 1] || '',
    j,
    v,
    e,
    l,
    gp,
    gc,
    t,
    ap: j ? Math.round(((v * 3 + e) / (j * 3)) * 100) : 0,
    top: top && top.g > 0 ? top.n + ' (' + top.g + ' gols)' : '',
  };
}
function archAsk(id) {
  const c = IX.list.find((x) => x.id === id);
  if (!c) return;
  let m = document.getElementById('ar-root');
  if (!m) {
    m = document.createElement('div');
    m.id = 'ar-root';
    document.body.appendChild(m);
  }
  m.innerHTML = `<div class="lp" data-action="ev" data-ev-click="e52"><div class="lp-c"><div class="lp-h"><b>Arquivar carreira</b><button type="button" class="sm" data-action="run" data-on="click" data-fn="archClose">Fechar</button></div><p class="sub">Arquivar <b>${esc(c.name)}</b> compacta os dados dessa carreira e apaga as imagens dela deste aparelho para liberar espaço. Você continua vendo o resumo e pode desarquivar quando quiser.</p><label class="chk"><input type="checkbox" id="ar-bk" checked><span>Baixar o backup completo antes (recomendado)</span></label><div class="rem-btns"><button type="button" class="sm" data-action="run" data-on="click" data-fn="archClose">Cancelar</button><button type="button" class="btn" data-action="run" data-on="click" data-fn="archGo" data-s="${id}">Arquivar</button></div></div></div>`;
}
function archClose() {
  const m = document.getElementById('ar-root');
  if (m) m.remove();
}
async function archGo(id) {
  const b = document.getElementById('ar-bk');
  if (b && b.checked) {
    let ok = false;
    try {
      ok = await downloadBk();
    } catch (e) {}
    if (!ok) {
      archClose();
      arcMsg = 'Não foi possível baixar o backup, então a carreira não foi arquivada.';
      render();
      return;
    }
  }
  archClose();
  await archCareer(id);
}
async function archCareer(id) {
  const c = IX.list.find((x) => x.id === id);
  if (!c || c.arch) return;
  const others = IX.list.filter((x) => x.id !== id && !x.arch);
  if (!others.length) {
    arcMsg = 'Crie outra carreira antes de arquivar esta.';
    render();
    return;
  }
  if (IX.cur === id) {
    save();
    await switchCareer(others[0].id);
  }
  const raw = localStorage.getItem(keyOf(id));
  if (!raw) {
    arcMsg = 'Não encontrei os dados dessa carreira.';
    render();
    return;
  }
  let imgBytes = 0;
  try {
    const all = await idbGetAllImgs();
    Object.keys(all).forEach((k) => {
      if (k.startsWith('c:' + id + ':')) imgBytes += String(all[k]).length;
    });
  } catch (e) {}
  let sum;
  try {
    sum = archSummary(mig(JSON.parse(raw)));
  } catch (e) {
    sum = { club: c.name };
  }
  let blob,
    tag = 'raw:';
  try {
    blob = await gz(raw);
    tag = 'gz:';
  } catch (e) {
    blob = raw;
  }
  try {
    localStorage.setItem('arch-' + id, tag + blob);
  } catch (e) {
    arcMsg = 'Não foi possível arquivar: o armazenamento está cheio.';
    render();
    return;
  }
  localStorage.removeItem(keyOf(id));
  if (typeof CAREER_IMGS === 'object' && CAREER_IMGS) delete CAREER_IMGS[id];
  await idbDelPrefix('c:' + id + ':');
  c.arch = { ts: Date.now(), sum, freed: Math.max(0, raw.length + imgBytes - (tag.length + blob.length)) };
  arcMsg = 'Carreira arquivada. Espaço liberado: cerca de ' + fmtBytes(c.arch.freed) + '.';
  saveIx();
  render();
}
async function unarchCareer(id) {
  const c = IX.list.find((x) => x.id === id);
  if (!c || !c.arch) return;
  const r = localStorage.getItem('arch-' + id);
  if (!r) {
    arcMsg = 'Os dados dessa carreira arquivada não foram encontrados neste aparelho.';
    render();
    return;
  }
  try {
    const raw = r.startsWith('gz:') ? await gunz(r.slice(3)) : r.slice(4);
    JSON.parse(raw);
    localStorage.setItem(keyOf(id), raw);
  } catch (e) {
    arcMsg = 'Não foi possível desarquivar: ' + ((e && e.message) || 'dados inválidos') + '.';
    render();
    return;
  }
  localStorage.removeItem('arch-' + id);
  delete c.arch;
  if (IX.imgShared) delete IX.imgShared[id];
  arcMsg = 'Carreira desarquivada. Ela voltou para a lista; as imagens são refeitas ao abri-la.';
  saveIx();
  render();
}
function archCard(c) {
  const m = c.arch.sum || {};
  return `<div class="ac"><b>${esc(m.club || c.name)}</b><small>${esc(m.from || '')}${m.to && m.to !== m.from ? ' a ' + esc(m.to) : ''} · ${m.n || 0} temporada${m.n > 1 ? 's' : ''}</small><div class="sub">${m.j || 0} J · ${m.v || 0}V ${m.e || 0}E ${m.l || 0}D · ${m.gp || 0}:${m.gc || 0} G · aproveitamento ${m.ap || 0}%${m.t ? ' · 🏆 ' + m.t : ''}${m.top ? '<br>Artilheiro: ' + esc(m.top) : ''}</div><div class="sub">Arquivada em ${new Date(c.arch.ts).toLocaleDateString('pt-BR')} · liberou cerca de ${fmtBytes(c.arch.freed || 0)}</div><button type="button" class="sm" data-action="run" data-on="click" data-fn="unarchCareer" data-s="${c.id}">Desarquivar</button></div>`;
}
function archBox() {
  const A = IX.list.filter((c) => c.arch);
  return `<h4>Arquivadas (${A.length})</h4>${A.length ? A.map(archCard).join('') : '<p class="sub">Arquive carreiras que você terminou para liberar espaço no aparelho.</p>'}${arcMsg ? `<p class="sub">${esc(arcMsg)}</p>` : ''}`;
}
function archMenu() {
  const A = IX.list.filter((c) => c.arch);
  return A.length
    ? '<div class="mn-actions"><p class="sub">Arquivadas</p>' + A.map(archCard).join('') + '</div>'
    : '';
}
function applyInfo() {
  try {
    applyEmoji();
  } catch (e) {}
  document.querySelectorAll('#app .sub').forEach((p) => {
    if (p.dataset.info) return;
    const t = (p.textContent || '').trim(),
      k = INFO_PFX.find((x) => t.startsWith(x));
    if (!k) return;
    p.dataset.info = k;
    p.hidden = !infoOpen.has(k);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'info-btn';
    b.textContent = 'i';
    b.setAttribute('aria-label', 'Mais informações');
    b.setAttribute('aria-expanded', String(infoOpen.has(k)));
    b.onclick = () => {
      const o = !infoOpen.has(k);
      o ? infoOpen.add(k) : infoOpen.delete(k);
      p.hidden = !o;
      b.setAttribute('aria-expanded', String(o));
    };
    const h = p.previousElementSibling;
    if (h && /^H[1-4]$/.test(h.tagName)) h.appendChild(b);
    else p.before(b);
  });
}
NAVI.trof =
  '<path d="M6 4h12v5a6 6 0 0 1-12 0z"/><path d="M6 6H3v1a4 4 0 0 0 3 3.9M18 6h3v1a4 4 0 0 1-3 3.9M12 15v3M8 21h8M9.5 18h5"/>';
const MN_DECO =
  '<svg viewBox="0 0 400 150" width="100%" preserveAspectRatio="xMidYMax meet"><g fill="none" stroke="#8d97ad" stroke-width="1.6" opacity=".7"><g transform="translate(20 40) rotate(-8)"><rect width="150" height="100" rx="8"/><path d="M75 0v100M0 50h20M130 50h20"/><circle cx="75" cy="50" r="14"/><path d="M40 25l10 10M50 25L40 35M105 70l10 10M115 70l-10 10"/><circle cx="110" cy="30" r="6"/><circle cx="45" cy="75" r="6"/></g><g transform="translate(270 70)"><circle cx="40" cy="40" r="26"/><rect x="40" y="14" width="62" height="20" rx="8" transform="rotate(8 40 24)"/><circle cx="40" cy="40" r="7"/></g></g></svg>';
const ico = (k) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAVI[k]}</svg>`;
const NAVB = [
  ['home', 'Resumo'],
  ['partidas', 'Partidas'],
  ['elenco', 'Elenco'],
  ['transf', 'Mercado'],
  ['rank', 'Estatísticas'],
  ['config', 'Configurações'],
];
function go(k) {
  tab = k;
  render();
  const e = document.getElementById('app');
  if (e && e.classList) {
    e.classList.remove('tin');
    void e.offsetWidth;
    e.classList.add('tin');
  }
  if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
}
function navHtml() {
  return NAVB.map(
    ([k, n]) =>
      `<button role="tab" aria-selected="${k === tab}" data-action="run" data-on="click" data-fn="go" data-s="${k}">${ico(k)}${k === 'home' && (IX.hlUnread || []).length ? '<i class="hl-dot"></i>' : ''}<span>${k === 'config' ? '<span class="nl">' + n + '</span><span class="ns">Config.</span>' : n}</span></button>`,
  ).join('');
}
const heroStyle = () => (okHex(S.cor1) ? `background:${S.cor1};color:${txtOn(S.cor1)}` : '');
function vHome() {
  return vHomeBase();
}
function nextGameCard() {
  const e = [...(D().cal || [])].sort((a, b) => a.date.localeCompare(b.date))[0];
  if (!e) return '';
  const r = retro(e.adv);
  return `<div class="cal-card rs"><div>Próximo jogo · ${e.date.slice(8)}/${e.date.slice(5, 7)} · ${esc(e.loc || 'Casa')}</div><span class="cal-rd">${esc(jc(e.c || 'Sem competição'))}${e.ph ? ' · ' + esc(e.ph) : ''}</span><div class="cal-vs"><div>${calCrest(S.club)}<b>${esc(S.club)}</b></div><strong>×</strong><div>${calCrest(e.adv)}<b>${esc(e.adv)}</b></div></div><p class="sub">${r ? `Retrospecto: ${r.v}V ${r.e}E ${r.d}D em ${r.j} jogo(s)` : 'Primeiro confronto'}</p><button type="button" class="btn" data-action="run" data-on="click" data-fn="calUse" data-s="${esc(e.id)}">Registrar</button></div>`;
}
function vHomeBase() {
  const d = D();
  if (sub.home === 'n')
    return (
      pills(
        'home',
        [
          ['t', 'Esta temporada'],
          ['c', 'Carreira toda'],
          ['n', 'Jornal'],
        ],
        't',
      ) + dvBox() + mapaBox() + vJornal()
    );
  const car = sub.home === 'c',
    b = car ? {} : d.tb || {},
    ed = editT && !car;
  const r = car
    ? S.order.reduce(
        (a, s) => {
          const q = rec(S.data[s]);
          a.j += q.j;
          a.v += q.v;
          a.e += q.e;
          a.l += q.l;
          a.gp += q.gp;
          a.gc += q.gc;
          return a;
        },
        { j: 0, v: 0, e: 0, l: 0, gp: 0, gc: 0 },
      )
    : rec(d);
  const tot = { j: r.j, v: r.v, e: r.e, d: r.l, gf: r.gp, gs: r.gc };
  const rows = [
    ['j', 'Jogos'],
    ['v', 'Vitórias'],
    ['e', 'Empates'],
    ['d', 'Derrotas'],
    ['gf', 'Gols feitos'],
    ['gs', 'Gols sofridos'],
  ];
  const tile = ([f, l]) =>
    `<div class="tile"><b>${ed ? `<input class="ni${b[f] ? ' ov' : ''}" type="number" min="0" value="${tot[f]}" aria-label="${l}" data-action="run" data-on="change" data-fn="tbSet" data-s="${f}" data-val="1">` : tot[f]}</b><span>${l}</span></div>`;
  const saldo = tot.gf - tot.gs,
    aprov = tot.j ? Math.round(((tot.v * 3 + tot.e) / (tot.j * 3)) * 100) : 0;
  const dots = d.m
    .slice(-5)
    .map((x) => {
      const q = x.gp > x.gc ? 'V' : x.gp < x.gc ? 'D' : 'E';
      return `<span class="dot ${q}" title="${esc(x.adv)} ${x.gp}–${x.gc}">${q}</span>`;
    })
    .join('');
  const P = d.p.filter((p) => !p.out).map((p) => ({ p, s: stats(p) })),
    top = (f) => P.filter((x) => x.s[f] > 0).sort((a, b) => b.s[f] - a.s[f])[0];
  const art = top('g'),
    gar = top('a');
  const names = [...new Set([...d.m.map((x) => x.c).filter(Boolean), ...d.res.map((x) => x.c)])];
  const firstRun = !S.order.some((se) => {
    const x = S.data[se];
    return x.m.length || x.p.length || x.t.length || x.res.length;
  });
  const cc = names
    .map((c) => {
      const ms = d.m.filter((x) => x.c === c),
        q = recM({ m: ms }),
        x = d.res.find((y) => y.c === c);
      const place = OLD_EURO.has(c)
        ? x?.inheritedFrom
          ? `<p class="group-route" data-route="${esc(c)}">${oldEuroRoute(c, x?.groupPlace, x?.inheritedFrom)}</p>`
          : `<label class="group-place">Posição final no grupo<select data-c="${esc(c)}" data-action="ev" data-ev-change="e53"><option value="">Selecione</option>${[1, 2, 3, 4].map((n) => `<option value="${n}" ${+x?.groupPlace === n ? 'selected' : ''}>${n}º lugar</option>`).join('')}</select></label><p class="group-route" data-route="${esc(c)}">${oldEuroRoute(c, x?.groupPlace, x?.inheritedFrom)}</p>`
        : '';
      return `<div class="cc" data-cc="${esc(c)}">${trophy(c, 54).replace('<img ', '<img class="cc-wm" ')}<div class="cn">${compLogo(c, 26)} ${esc(fa(c))}</div><div class="cs">${ms.length} J · ${q.v}V ${q.e}E ${q.l}D · ${q.gp}:${q.gc} G</div><div class="cr"><input list="dl-res" data-c="${esc(c)}" value="${esc(x ? x.r : '')}" placeholder="Resultado (campeão, 3º lugar…)" aria-label="Resultado em ${esc(c)}" data-action="ev" data-ev-change="e54">${x ? `<button class="x" aria-label="Remover ${esc(c)}" data-c="${esc(c)}" data-action="ev" data-ev-click="e55">✕</button>` : ''}</div>${place}</div>`;
    })
    .join('');
  return `${firstRun ? `<details class="quick-guide"><summary>Primeiros passos</summary><ol><li>Adicione as competições em <b>Resumo → Campeonatos</b>.</li><li>Cadastre o elenco, se quiser acompanhar notas e números individuais.</li><li>Registre cada jogo na aba <b>Partidas</b>; o app calcula os totais.</li><li>Faça um backup em <b>Configurações</b> para levar sua carreira a outro aparelho.</li></ol></details>` : ''}${nextGameCard()}<div class="qa"><button data-action="run" data-on="click" data-fn="go" data-s="partidas">${ico('partidas')}<span>Registrar partida</span></button><button data-action="run" data-on="click" data-fn="go" data-s="elenco">${ico('elenco')}<span>Central do elenco</span></button><button data-action="ev" data-ev-click="e56">${ico('fim')}<span>Fechar temporada</span></button><button data-action="ev" data-ev-click="e57">${ico('trof')}<span>Sala de troféus</span></button></div>
  ${pills(
    'home',
    [
      ['t', 'Esta temporada'],
      ['c', 'Carreira toda'],
      ['n', 'Jornal'],
    ],
    't',
  )}
  <div class="hero" style="${heroStyle()}"><div><span class="sub2">Aproveitamento${car ? ' na carreira' : ''}</span><b class="big">${aprov}%</b></div><div class="hr">${car ? '' : `<span class="sub2">Últimos jogos</span><div class="dots">${dots || '<span class="sub2">Nenhum jogo ainda</span>'}</div>`}<span class="sub2">Saldo de gols <b class="sd">${saldo > 0 ? '+' : ''}${saldo}</b></span></div></div>
  <div class="ch0"><h3>${car ? 'Números da carreira' : 'Números de ' + esc(S.cur)}</h3>${car ? '' : `<button class="sm" data-action="ev" data-ev-click="e58">${editT ? 'Concluir' : '✎ Editar'}</button>`}</div>
  <div class="tiles">${rows.map(tile).join('')}</div>
  ${ed ? '<p class="sub">Digite os totais da temporada, inclusive de jogos que você não registrou. As partidas novas somam por cima. Gols e assistências de cada jogador ficam na aba Elenco.</p>' : ''}
  ${!car && (art || gar) ? `<div class="hls">${art ? `<div class="tile wide"><span>Artilheiro</span><b class="nm">${esc(art.p.n)}</b><em>${art.s.g} gol${art.s.g > 1 ? 's' : ''}</em></div>` : ''}${gar ? `<div class="tile wide"><span>Mais assistências</span><b class="nm">${esc(gar.p.n)}</b><em>${gar.s.a} assistência${gar.s.a > 1 ? 's' : ''}</em></div>` : ''}</div>` : ''}
  ${
    car
      ? ''
      : `<h2>Campeonatos</h2>
  ${cc || '<p class="empty">Nenhum campeonato ainda. Adicione abaixo ou registre partidas.</p>'}
  ${sugHtml()}
  <details class="add" ${fo.c || !names.length ? 'open' : ''} ontoggle="fo.c=this.open"><summary>+ Adicionar campeonato</summary><form onsubmit="return add('r',this)"><label>Competição<input name="c" list="dl-comps" autocomplete="off" placeholder="Digite e escolha" required></label><label>Resultado (opcional)<input name="r" list="dl-res" autocomplete="off" placeholder="Campeão, 3º lugar…"></label><button class="btn">Adicionar</button></form></details>`
  }
  `;
}

const RANK_KEY = (s) =>
  String(s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
const RANK_SECOND =
  'Real Zaragoza|Sunderland|Norwich City|Watford|West Bromwich Albion|Blackburn Rovers|Bristol City|Cardiff City|Coventry City|Derby County|Huddersfield Town|Hull City|Millwall|Middlesbrough|Queens Park Rangers|Sheffield Wednesday|Stoke City|Swansea City|Wrexham|Albacete|Alcorcón|Burgos|Eibar|Málaga|Mirandés|Racing Santander|Sporting Gijón|Tenerife|Huesca|Deportivo La Coruña|Hamburgo|Hannover 96|Fortuna Düsseldorf|Nürnberg|Karlsruher SC|Paderborn|Kaiserslautern|Palermo|Bari|Sampdoria|Cremonese|Saint-Étienne|Bordeaux|Paris FC|Amiens|Auxerre|Caen|Guingamp'
    .split('|')
    .map(RANK_KEY);
RANK_SECOND.push(
  ...'Peterborough United|Plymouth Argyle|Preston North End|Reading|Rotherham United|Barnsley|Blackpool|Bolton Wanderers|Oxford United|Portsmouth|Lincoln City|Charlton Athletic|Wigan Athletic|Birmingham City|Alcorcón|Amorebieta|Cartagena|Eldense|Ibiza|Lugo|Ponferradina|Fuenlabrada|Arminia Bielefeld|Greuther Fürth|St. Pauli|Holstein Kiel|Hamburgo|Hansa Rostock|Magdeburg|Eintracht Braunschweig|Elversberg|Dynamo Dresden|Jahn Regensburg|Sandhausen|Würzburger Kickers|Ascoli|Benevento|Brescia|Cittadella|Cosenza|Modena|Perugia|Reggina|Südtirol|Ternana|Catanzaro|Cesena|Lecco|Ajaccio|Angers|Clermont Foot|Le Havre|Metz|Troyes|Annecy|Bastia|Dijon|Grenoble|Laval|Nîmes|Niort|Pau|Quevilly Rouen|Rodez|Sochaux|Valenciennes|Concarneau|Red Star|Martigues|Marítimo|Paços de Ferreira|Tondela|Belenenses|Nacional|Cambuur|Willem II|NAC Breda|Beerschot|Lommel'
    .split('|')
    .map(RANK_KEY),
);
const RANK_EXTRA_CLUBS =
  'Toluca|Tigres UANL|Cruz Azul|Club América|Guadalajara (Chivas)|Nashville SC|Monterrey|Pachuca|CD Olimpia|Saprissa|Alajuelense|CSD Municipal|CS Herediano|Plaza Amador|CS Cartaginés|FC Motagua|CD Marathón|Real CD España|Violette AC|Mount Pleasant FA|Cibao FC|Robinhood|Defence Force FC|Comunicaciones|Seattle Sounders|Columbus Crew|LA Galaxy'.split(
    '|',
  );
const RANK_OWN = Object.fromEntries(
  "Real Madrid|99;Bayern de Munique|96;Manchester City|96;Barcelona|95;Paris Saint-Germain|95;Liverpool|94;Arsenal|94;Inter de Milão|92;Flamengo|91;Chelsea|90;Atlético de Madrid|88;Manchester United|87;Palmeiras|87;Juventus|86;Borussia Dortmund|86;Milan|85;Bayer Leverkusen|85;Napoli|84;Tottenham|83;Benfica|82;Sporting CP|82;Atalanta|81;Porto|80;Newcastle United|80;Roma|79;Aston Villa|78;RB Leipzig|78;River Plate|77;PSV|76;Boca Juniors|76;Fluminense|76;Botafogo|76;Galatasaray|76;Al-Hilal|76;Ajax|74;Lazio|74;Real Sociedad|74;Athletic Club|74;Fenerbahçe|74;Sevilla|74;Feyenoord|73;Marseille|73;Corinthians|73;Atlético Mineiro|73;Villarreal|72;Real Betis|72;Eintracht Frankfurt|72;Stuttgart|72;Monaco|72;São Paulo|72;Al-Nassr|72;Crystal Palace|70;Fiorentina|70;Lyon|70;Celtic|70;Internacional|70;Grêmio|70;Santos|70;Racing Club|70;Club América|70;América|70;West Ham|68;Brighton|68;Lille|68;Monterrey|68;Tigres UANL|68;Al-Ittihad|68;Bologna|68;Valencia|66;Beşiktaş|66;Club Brugge|66;Cruzeiro|66;Vasco da Gama|66;Peñarol|66;Estudiantes|66;Al-Ahli|66;Inter Miami|66;Braga|66;Everton|64;Nottingham Forest|64;Rangers|64;Shakhtar Donetsk|64;Bahia|64;Athletico Paranaense|64;Vélez Sarsfield|64;Nacional (URU)|64;Girona|62;Fulham|62;Brentford|62;Bournemouth|62;Freiburg|62;Lens|62;Rennes|62;Nice|62;AZ Alkmaar|62;Twente|62;Anderlecht|62;Olympiacos|62;Red Bull Salzburg|62;Slavia Praga|62;Copenhague|62;Fortaleza|62;Independiente|62;Lanús|62;Cruz Azul|62;Toluca|62;Los Angeles FC|62;Wolves|58;Leeds United|58;Celta de Vigo|60;Sparta Praga|60;Bodø/Glimt|60;Genk|60;San Lorenzo|60;Talleres|60;Independiente del Valle|60;LDU Quito|60;Atlético Nacional|60;Guadalajara (Chivas)|60;Leicester City|56;Union Berlin|56;Wolfsburg|58;Borussia M'gladbach|58;Werder Bremen|58;Hoffenheim|58;Torino|58;Rayo Vallecano|56;Hamburgo|54;Utrecht|56;Union Saint-Gilloise|58;Gent|58;Panathinaikos|58;PAOK|58;AEK Atenas|58;Dinamo Zagreb|58;Estrela Vermelha|58;Dynamo Kyiv|58;Vitória de Guimarães|56;Young Boys|56;Basel|56;Ferencváros|56;Midtjylland|56;Antwerp|56;Trabzonspor|58;Bragantino|58;Rosario Central|58;Cerro Porteño|58;Olimpia|58;Colo-Colo|58;Universidad de Chile|58;Pachuca|58;Vissel Kobe|58;Seattle Sounders|56;Kawasaki Frontale|56;Urawa Reds|56;Mirassol|54;Universitario|54;Millonarios|54;Barcelona SC|52;Southampton|54;Sunderland|54;Burnley|50;Osasuna|54;Mallorca|54;Getafe|52;Espanyol|52;Alavés|50;Mainz 05|54;Köln|54;Schalke 04|54;Augsburg|50;Hertha Berlin|50;Heidenheim|48;Udinese|54;Genoa|54;Como|54;Parma|52;Sassuolo|50;Hellas Verona|48;Cagliari|46;Lecce|46;Strasbourg|52;Nantes|52;Brest|52;Reims|50;Toulouse|50;Santa Clara|46;Famalicão|50;Estoril|48;Sparta Rotterdam|48;Go Ahead Eagles|48;Heerenveen|50;NEC Nijmegen|50;Standard Liège|50;Hearts|50;Aberdeen|48;Hibernian|48;Basaksehir|54;Başakşehir|54;Samsunspor|48;Sturm Graz|54;Rapid Viena|52;Zürich|46;Hajduk Split|50;Partizan|48;Viktoria Plzeň|52;Legia Varsóvia|54;Lech Poznań|54;FCSB|52;CFR Cluj|46;Qarabağ|54;Maccabi Tel Aviv|50;Molde|50;Malmö|54;Rosenborg|48;Brøndby|48;Brann|44;Djurgården|46;AIK|44;Häcken|46;Argentinos Juniors|52;Huracán|52;Belgrano|52;Newell's Old Boys|52;Bolívar|52;Junior|52;The Strongest|50;Alianza Lima|50;Sporting Cristal|50;Universidad Católica|54;Godoy Cruz|48;Unión|48;América de Cali|48;Deportivo Cali|48;Vitória|48;Ceará|48;Sport|48;Juventude|44;Coritiba|46;América Mineiro|46;Cuiabá|44;Goiás|44;Atlético Goianiense|42;Avaí|40;Chapecoense|40;Criciúma|42;Defensa y Justicia|46;Banfield|46;Gimnasia La Plata|46;Platense|46;Tigre|44;Barracas Central|44;Colón|44;Atlético Tucumán|44;Independiente Santa Fe|46;Riestra|42;Instituto|42;Central Córdoba|42;Sarmiento|40;Aldosivi|36;Patronato|36;Caracas FC|40;Botafogo-SP|38;Ponte Preta|38;CRB|38;Náutico|38;Novorizontino|38;Vila Nova|36;Guarani|36;Operário-PR|36;Paysandu|36;Sampaio Corrêa|34;Ituano|34;Londrina|32;Brusque|32;Amazonas|32;Tombense|32;Pumas UNAM|54;León|52;Santos Laguna|48;Atlas|44;Necaxa|40;Tijuana|40;Querétaro|36;Puebla|38;Mazatlán|34;Juárez|34;Atlético San Luis|38;Alajuelense|40;Saprissa|40;CS Herediano|38;CD Olimpia|38;CSD Municipal|38;Comunicaciones|36;FC Motagua|36;CD Marathón|34;Plaza Amador|30;CS Cartaginés|34;Real CD España|32;Violette AC|30;Mount Pleasant FA|28;Cibao FC|32;Robinhood|28;Defence Force FC|28;Columbus Crew|54;LA Galaxy|52;FC Cincinnati|52;New York City FC|50;Nashville SC|50;Atlanta United|48;Philadelphia Union|48;New York Red Bulls|46;Orlando City|46;Portland Timbers|46;Toronto FC|44;Real Salt Lake|44;Sporting Kansas City|44;Minnesota United|44;Houston Dynamo|42;Austin FC|42;Charlotte FC|42;New England Revolution|42;Vancouver Whitecaps|42;Chicago Fire|40;Colorado Rapids|40;D.C. United|40;FC Dallas|40;San Diego FC|40;CF Montréal|38;San Jose Earthquakes|38;St. Louis City|38;Al-Shabab|52;Al-Ettifaq|50;Al-Taawoun|46;Al-Fateh|44;Al-Fayha|44;Damac|42;Al-Khaleej|42;Al-Okhdood|38;Al-Raed|38;Al-Riyadh|38;Al-Wehda|38;Al-Tai|36;Al-Hazem|34;Abha|34;Ulsan HD|54;Jeonbuk Motors|54;Kashima Antlers|54;Yokohama F. Marinos|54;Gamba Osaka|48;Cerezo Osaka|48;Pohang Steelers|48;FC Tokyo|46;Shandong Taishan|46;Shanghai Port|46;Beijing Guoan|46;Melbourne City|42;Melbourne Victory|42;Sydney FC|40;Western Sydney Wanderers|38;Central Coast Mariners|36;Adelaide United|36;Brisbane Roar|36;Newcastle Jets|34;Perth Glory|34;Macarthur FC|34;Wellington Phoenix|34;Western United|32;Sheriff Tiraspol|40;HJK Helsinki|40;Servette|44;Cercle Brugge|46;Mechelen|46;Charleroi|44;OH Leuven|40;Kortrijk|38;Westerlo|40;Sint-Truiden|40;Eupen|34;Seraing|30;Oostende|34;Zulte Waregem|36;Beerschot|32;Lommel|30;Real Zaragoza|40;Ipswich Town|46;Luton Town|40;Sheffield United|46;Norwich City|44;Watford|42;West Bromwich Albion|44;Middlesbrough|42;Stoke City|40;Coventry City|40;Blackburn Rovers|38;Derby County|40;Birmingham City|38;Millwall|36;Swansea City|36;Cardiff City|36;Hull City|36;Bristol City|36;QPR|36;Queens Park Rangers|36;Preston North End|34;Sheffield Wednesday|38;Huddersfield Town|34;Plymouth Argyle|34;Wrexham|38;Reading|34;Rotherham United|32;Barnsley|32;Blackpool|32;Bolton Wanderers|34;Charlton Athletic|34;Oxford United|34;Portsmouth|36;Lincoln City|32;Peterborough United|32;Wigan Athletic|32;Las Palmas|46;Levante|46;Elche|44;Oviedo|44;Real Valladolid|44;Granada|42;Almería|40;Leganés|42;Cádiz|40;Sporting Gijón|40;Málaga|42;Deportivo La Coruña|42;Eibar|40;Racing Santander|38;Tenerife|36;Albacete|34;Huesca|34;Burgos|32;Mirandés|32;Alcorcón|30;Amorebieta|30;Cartagena|30;Eldense|30;Ibiza|30;Lugo|30;Ponferradina|30;Fuenlabrada|30;Bochum|42;Darmstadt 98|40;St. Pauli|48;Holstein Kiel|38;Hannover 96|44;Fortuna Düsseldorf|44;Nürnberg|44;Karlsruher SC|40;Paderborn|40;Kaiserslautern|44;Magdeburg|34;Greuther Fürth|36;Arminia Bielefeld|36;Hansa Rostock|36;Eintracht Braunschweig|34;Elversberg|32;Dynamo Dresden|36;Jahn Regensburg|30;Sandhausen|30;Würzburger Kickers|28;Empoli|44;Monza|44;Frosinone|38;Salernitana|40;Spezia|38;Venezia|44;Cremonese|42;Pisa|42;Palermo|46;Sampdoria|46;Bari|40;Brescia|36;Cosenza|30;Modena|32;Perugia|32;Reggina|30;Südtirol|32;Ternana|30;Catanzaro|34;Cesena|34;Lecco|28;Benevento|34;Ascoli|32;Cittadella|32;Montpellier|46;Lorient|44;Auxerre|44;Angers|40;Le Havre|40;Metz|42;Saint-Étienne|48;Paris FC|40;Clermont Foot|36;Troyes|34;Bordeaux|44;Caen|34;Guingamp|34;Amiens|34;Bastia|34;Ajaccio|30;Annecy|28;Dijon|30;Grenoble|28;Laval|28;Nîmes|32;Niort|28;Pau|28;Quevilly Rouen|28;Rodez|28;Sochaux|32;Valenciennes|30;Concarneau|26;Red Star|30;Martigues|26;Rio Ave|46;Casa Pia|44;Gil Vicente|46;Moreirense|44;Arouca|44;Boavista|46;Farense|42;Estrela da Amadora|40;AVS|38;Nacional|42;Portimonense|38;Chaves|36;Vizela|36;Marítimo|40;Paços de Ferreira|36;Tondela|36;Belenenses|36;Groningen|44;PEC Zwolle|40;Fortuna Sittard|42;Heracles|40;Almere City|36;RKC Waalwijk|38;Excelsior|38;Willem II|40;NAC Breda|40;Cambuur|36;Vitesse|46;Volendam|36;Dundee United|40;Kilmarnock|40;Motherwell|40;Dundee|38;St Mirren|38;Ross County|34;Livingston|34;St Johnstone|36;Konyaspor|44;Alanyaspor|44;Antalyaspor|44;Kayserispor|42;Sivasspor|42;Kasımpaşa|40;Gaziantep|40;Göztepe|40;Rizespor|40;Eyüpspor|38;Ankaragücü|40;Fatih Karagümrük|40;Hatayspor|36;Bodrum FK|34;Adana Demirspor|42;Istanbulspor|30;Pendikspor|30;Giresunspor|30;Cliftonville|34;Linfield|36;Glentoran|34;Derry City|36;Dundalk|36;Shamrock Rovers|40;Shelbourne|36;Bohemians|34;Sligo Rovers|32"
    .split(';')
    .map((x) => {
      const i = x.lastIndexOf('|');
      return [RANK_KEY(x.slice(0, i)), +x.slice(i + 1)];
    }),
);
function baseClubPoints(name) {
  const k = RANK_KEY(name),
    v = RANK_OWN[k];
  if (v != null) return v;
  return RANK_SECOND.includes(k) ? 33 : 38;
}
function compTitlePoints(comp) {
  const n = norm(comp);
  if (/pre-temporada/.test(n)) return 0.2;
  if (/champions league|copa libertadores|mundial de clubes|copa intercontinental/.test(n)) return 2.4;
  if (/europa league|copa sul-americana/.test(n)) return 1.8;
  if (/conference league|recopa sul-americana/.test(n)) return 1.4;
  if (/supercopa|superta[cç]a|shield|super cup/.test(n)) return 0.7;
  if (/2\. bundesliga|serie b|ligue 2|la liga 2|championship|league one|league two/.test(n)) return 0.6;
  if (/copa|cup|ta[cç]a|pokal/.test(n)) return 1.2;
  if (/liga|league|bundesliga|serie a|eredivisie|pro league|premiership|s[uü]per lig|brasileir[aã]o/.test(n))
    return 1.6;
  return 0.8;
}
function seasonChampions(season) {
  const d = S.data[season];
  if (!d) return [];
  const out = new Map();
  (d.res || []).forEach((r) => {
    if (r.r === 'Campeão') out.set(norm(r.c), { competition: r.c, club: S.club, season });
  });
  (d.champs || []).forEach((r) => {
    if (r && r.competition && r.club)
      out.set(norm(r.competition), { competition: r.competition, club: r.club, season, vice: r.vice || '' });
  });
  return [...out.values()];
}
function allChampions() {
  return S.order.flatMap(seasonChampions);
}
function rankPosition(name) {
  const row = clubRankRows().find((x) => norm(x.name) === norm(name));
  return row ? row.rank : 0;
}
function addNews(season, item) {
  const d = S.data[season];
  if (!d || season !== S.cur) return;
  d.news = Array.isArray(d.news) ? d.news : [];
  const i = d.news.findIndex((x) => x.key === item.key);
  const value = { createdAt: Date.now(), season, ...item };
  if (i >= 0) d.news[i] = value;
  else {
    d.news.unshift(value);
    if (!NEWS_QUIET && !QUIET_CH) {
      try {
        hlNew(value);
      } catch (e) {
        console.error('Falha ao mostrar o aviso do Jornal', e);
      }
    }
    if (typeof sub !== 'undefined' && sub.home === 'n') sub.newsPage = 0;
  }
}
function monthClosed(d, ym) {
  if ((d.cal || []).some((e) => e.date.slice(0, 7) === ym)) return false;
  return !!(d.calMonths && d.calMonths[ym]) || (d.m || []).some((m) => (m.date || '').slice(0, 7) > ym);
}
function monthNews(season) {
  const d = S.data[season];
  if (!d) return;
  const months = [...new Set((d.m || []).map((m) => (m.date || '').slice(0, 7)).filter(Boolean))];
  const open = months.filter((ym) => !monthClosed(d, ym));
  d.news = (d.news || []).filter((x) => x.kind !== 'close' || (months.includes(x.month) && !open.includes(x.month)));
  months
    .filter((ym) => !open.includes(ym) && !d.news.some((x) => x.key === 'close:' + ym))
    .forEach((ym) => {
      const ms = d.m.filter((m) => (m.date || '').slice(0, 7) === ym),
        v = ms.filter((m) => m.gp > m.gc).length,
        l = ms.filter((m) => m.gp < m.gc).length,
        nome = MESES[+ym.slice(5) - 1],
        title = `Fechamento de ${nome}: ${v}V ${ms.length - v - l}E ${l}D`;
      addNews(season, {
        key: 'close:' + ym,
        kind: 'close',
        month: ym,
        importance: 90,
        title,
        body: `O mês terminou. Veja no Jornal o craque, os números e o balanço de ${nome}.`,
      });
    });
}
function matchExtras(match, d) {
  const h = [...String(match.id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7),
    pick = (a, n = 0) => a[(h + n) % a.length],
    w = match.gp > match.gc,
    e = match.gp === match.gc,
    adv = match.adv,
    club = S.club;
  const titles = w
    ? [`${club} faz o dever de casa contra ${adv}`, `Três pontos na conta: ${club} passa por ${adv}`, `${adv} não resiste e ${club} comemora`, `Noite de sorrisos: ${club} bate ${adv}`, `${club} mostra força diante do ${adv}`]
    : e
      ? [`Ficou no quase: ${club} e ${adv} empatam`, `Equilíbrio do início ao fim contra ${adv}`, `${club} soma um ponto diante do ${adv}`, `Ninguém leva a melhor entre ${club} e ${adv}`]
      : [`Tropeço: ${adv} leva a melhor sobre ${club}`, `Noite para esquecer contra ${adv}`, `${club} sai devendo diante do ${adv}`, `Sinal de alerta após derrota para ${adv}`];
  const fans = w
    ? ['Torcida sai cantando do estádio.', 'Nas redes, a torcida já fala em sonhar alto.', 'Arquibancada aplaude o time de pé.']
    : e
      ? ['Torcida se divide entre alívio e frustração.', 'Arquibancada queria mais ousadia.', 'O debate nas redes é sobre as chances perdidas.']
      : ['Torcida cobra reação imediata.', 'Vaias marcam o apito final.', 'Nas redes, a escalação vira assunto.'];
  const rival = w
    ? ['"Foram superiores, temos que admitir."', '"Erramos e fomos punidos."', '"Parabéns a eles, fizeram um grande jogo."']
    : e
      ? ['"Saímos com a sensação de que dava para mais."', '"Foi um jogo de muito respeito."']
      : ['"Fizemos exatamente o que planejamos."', '"Meu grupo mereceu cada ponto."', '"Sabíamos onde atacar."'];
  const notas = Object.entries(match.pl || {})
    .map(([k, x]) => ({ p: (d.p || []).find((q) => String(q.k) === String(k)), n: x.n }))
    .filter((v) => v.p && v.n !== '' && v.n != null)
    .sort((a, b) => b.n - a.n);
  const upto = d.m.slice(0, d.m.indexOf(match) + 1);
  let run = 0;
  for (let i = upto.length - 1; i >= 0 && upto[i].gp >= upto[i].gc; i--) run++;
  const parts = [pick(fans, 1), `Técnico do ${adv}: ${pick(rival, 2)}`];
  if (notas.length)
    parts.push(`Craque do jogo: ${notas[0].p.n} (${(+notas[0].n).toFixed(1)}).` + (notas.length > 2 ? ` Ficou devendo: ${notas[notas.length - 1].p.n} (${(+notas[notas.length - 1].n).toFixed(1)}).` : ''));
  if (run >= 3) parts.push(`Já são ${run} jogos sem perder.`);
  if (w && +match.gc === 0) parts.push('A defesa passou a noite sem ser vazada.');
  if (+match.gp + +match.gc >= 5) parts.push('Chuva de gols para quem gosta de emoção.');
  return { title: pick(titles), body: parts.join(' ') };
}
function maybeMatchNews(match, season) {
  const d = S.data[season];
  if (!d || !match) return;
  if (!match.id) match.id = `m-${season}-${Math.max(0, d.m.indexOf(match))}`;
  const key = `match:${match.id}`;
  d.news = (d.news || []).filter((x) => x.key !== key);
  const won = match.gp > match.gc,
    draw = match.gp === match.gc,
    margin = Math.abs(match.gp - match.gc),
    opponentPower = baseClubPoints(match.adv),
    ourPower = baseClubPoints(S.club),
    index = Math.max(0, d.m.indexOf(match)),
    recent = d.m.slice(0, index + 1).slice(-3),
    winRun =
      recent.length === 3 &&
      recent.every((x) => x.gp > x.gc) &&
      !(index >= 3 && d.m[index - 3].gp > d.m[index - 3].gc),
    lossRun =
      recent.length === 3 &&
      recent.every((x) => x.gp < x.gc) &&
      !(index >= 3 && d.m[index - 3].gp < d.m[index - 3].gc);
  const lines = Object.entries(match.pl || {})
      .map(([k, x]) => ({ p: d.p.find((q) => String(q.k) === String(k)), x: x || {} }))
      .filter((v) => v.p),
    scorers = lines.filter((v) => (+v.x.g || 0) > 0).sort((a, b) => (+b.x.g || 0) - (+a.x.g || 0)),
    assisters = lines.filter((v) => (+v.x.a || 0) > 0).sort((a, b) => (+b.x.a || 0) - (+a.x.a || 0)),
    rated = lines
      .filter((v) => v.x.n !== '' && v.x.n != null && Number.isFinite(+v.x.n))
      .sort((a, b) => +b.x.n - +a.x.n)[0];
  const scorer = scorers[0],
    assistant = assisters[0],
    hatTrick = !!scorer && (+scorer.x.g || 0) >= 3,
    brace = !!scorer && (+scorer.x.g || 0) === 2,
    upset = won && opponentPower - ourPower >= 12,
    highRating = !!rated && +rated.x.n >= 8;
  let titleByLang,
    highlight = { pt: '', en: '', es: '' };
  if (hatTrick) {
    titleByLang = {
      pt: `${scorer.p.n} marca três vezes e comanda a vitória`,
      en: `${scorer.p.n} scores a hat-trick to lead the win`,
      es: `${scorer.p.n} firma un triplete y lidera la victoria`,
    };
    highlight = {
      pt: `Destaque: ${scorer.p.n} marcou ${scorer.x.g} gols.`,
      en: `Standout: ${scorer.p.n} scored ${scorer.x.g} goals.`,
      es: `Figura: ${scorer.p.n} marcó ${scorer.x.g} goles.`,
    };
  } else if (upset)
    titleByLang = {
      pt: `Vitória de impacto: ${S.club} supera ${match.adv}`,
      en: `Statement win: ${S.club} beat ${match.adv}`,
      es: `Victoria de impacto: ${S.club} vence a ${match.adv}`,
    };
  else if (won && margin >= 3)
    titleByLang = {
      pt: `Goleada: ${S.club} domina ${match.adv}`,
      en: `Rout: ${S.club} dominate ${match.adv}`,
      es: `Goleada: ${S.club} domina a ${match.adv}`,
    };
  else if (!won && !draw && margin >= 3)
    titleByLang = {
      pt: `Derrota marcante: ${match.adv} amplia o placar`,
      en: `Heavy defeat: ${match.adv} run up the score`,
      es: `Derrota dura: ${match.adv} amplía la diferencia`,
    };
  else if (winRun)
    titleByLang = {
      pt: `${S.club} emenda a terceira vitória seguida`,
      en: `${S.club} make it three wins in a row`,
      es: `${S.club} suma su tercera victoria consecutiva`,
    };
  else if (lossRun)
    titleByLang = {
      pt: `Terceira derrota seguida aumenta a pressão`,
      en: `Third straight defeat raises the pressure`,
      es: `La tercera derrota consecutiva aumenta la presión`,
    };
  else if (brace) {
    titleByLang = {
      pt: `${scorer.p.n} decide com dois gols`,
      en: `${scorer.p.n} scores twice to decide the match`,
      es: `${scorer.p.n} marca dos veces y decide el partido`,
    };
    highlight = {
      pt: `Destaque: ${scorer.p.n} marcou 2 gols.`,
      en: `Standout: ${scorer.p.n} scored 2 goals.`,
      es: `Figura: ${scorer.p.n} marcó 2 goles.`,
    };
  } else if (highRating) {
    titleByLang = {
      pt: `${rated.p.n} se destaca na partida`,
      en: `${rated.p.n} stands out in the match`,
      es: `${rated.p.n} destaca en el partido`,
    };
    highlight = {
      pt: `Destaque da partida: ${rated.p.n}, nota ${(+rated.x.n).toFixed(1)}.`,
      en: `Match standout: ${rated.p.n}, rating ${(+rated.x.n).toFixed(1)}.`,
      es: `Figura del partido: ${rated.p.n}, nota ${(+rated.x.n).toFixed(1)}.`,
    };
  } else if (assistant && (+assistant.x.a || 0) >= 2) {
    titleByLang = {
      pt: `${assistant.p.n} comanda as assistências`,
      en: `${assistant.p.n} leads the assists`,
      es: `${assistant.p.n} lidera las asistencias`,
    };
    highlight = {
      pt: `Destaque: ${assistant.p.n} deu ${assistant.x.a} assistências.`,
      en: `Standout: ${assistant.p.n} made ${assistant.x.a} assists.`,
      es: `Figura: ${assistant.p.n} dio ${assistant.x.a} asistencias.`,
    };
  } else if (won)
    titleByLang = {
      pt: `Vitória do ${S.club} sobre ${match.adv}`,
      en: `${S.club} defeat ${match.adv}`,
      es: `Victoria de ${S.club} ante ${match.adv}`,
    };
  else if (draw)
    titleByLang = {
      pt: `Empate entre ${S.club} e ${match.adv}`,
      en: `${S.club} draw with ${match.adv}`,
      es: `Empate entre ${S.club} y ${match.adv}`,
    };
  else
    titleByLang = {
      pt: `${S.club} é derrotado por ${match.adv}`,
      en: `${S.club} fall to ${match.adv}`,
      es: `${S.club} cae ante ${match.adv}`,
    };
  const competition = match.c || 'Amistoso',
    stage = match.ph ? ` (${match.ph})` : '',
    score = `${match.gp}–${match.gc}`,
    bodyByLang = {
      pt: `${S.club} ${won ? 'venceu' : draw ? 'empatou com' : 'perdeu para'} ${match.adv} por ${score}, em ${competition}${stage}.${highlight.pt ? ' ' + highlight.pt : ''}`,
      en: `${S.club} ${won ? 'beat' : draw ? 'drew with' : 'lost to'} ${match.adv} ${score} in ${competition}${stage}.${highlight.en ? ' ' + highlight.en : ''}`,
      es: `${S.club} ${won ? 'venció a' : draw ? 'empató con' : 'perdió ante'} ${match.adv} ${score}, en ${competition}${stage}.${highlight.es ? ' ' + highlight.es : ''}`,
    };
  let importance = 24;
  if (upset) importance += 28;
  if (margin >= 3) importance += 18;
  if (hatTrick) importance += 24;
  if (highRating) importance += 12;
  if (winRun || lossRun) importance += 12;
  const ex = matchExtras(match, d);
  if (!hatTrick && !upset && margin < 3 && !(assistant && (+assistant.x.a || 0) >= 2)) titleByLang.pt = ex.title;
  bodyByLang.pt += ' ' + ex.body;
  addNews(season, {
    key,
    kind: 'match',
    revision: 6,
    matchDate: match.date || '',
    importance: Math.min(100, importance),
    title: titleByLang.pt,
    titleByLang,
    body: bodyByLang.pt,
    bodyByLang,
    competition,
  });
  try {
    milestoneNews(match, season);
  } catch (e) {}
  monthNews(season);
}
function maybeTransferNews(season, transfer, player) {
  const important = (+player.ov || 0) >= 80 || (+transfer.v || 0) >= 30 || baseClubPoints(transfer.cl) >= 70;
  if (!important) return;
  const incoming = transfer.tipo === 'compra' || transfer.tipo === 'empin',
    verb = incoming ? 'chega ao clube' : 'deixa o elenco',
    club = transfer.cl || 'o mercado',
    action = incoming
      ? ['chega ao clube', 'joins the club', 'llega al club']
      : ['deixa o elenco', 'leaves the squad', 'deja la plantilla'],
    titleByLang = {
      pt: `Movimento de impacto: ${transfer.j} ${action[0]}`,
      en: `Major move: ${transfer.j} ${action[1]}`,
      es: `Movimiento de impacto: ${transfer.j} ${action[2]}`,
    },
    value = transfer.v ? `${fm(transfer.v)} milhões` : 'valor não informado',
    bodyByLang = {
      pt: `A negociação envolve ${club} e foi registrada por ${value}. Overall informado: ${player.ov || 'não informado'}.`,
      en: `The deal involves ${club} and was recorded at ${transfer.v ? `${fm(transfer.v)} million` : 'an undisclosed fee'}. Recorded overall: ${player.ov || 'not provided'}.`,
      es: `La operación involucra a ${club} y se registró por ${transfer.v ? `${fm(transfer.v)} millones` : 'un valor no revelado'}. Media informada: ${player.ov || 'no disponible'}.`,
    };
  addNews(season, {
    key: `transfer:${transfer.id}`,
    importance: 72,
    kind: 'transfer',
    title: titleByLang.pt,
    titleByLang,
    body: bodyByLang.pt,
    bodyByLang,
    competition: '',
  });
}
function ensureJournalArticles() {
  let changed = false;
  NEWS_QUIET = true;
  SEQC = careerSeq();
  try {
    [S.cur].forEach((season) => {
      const d = S.data[season];
      d.news = Array.isArray(d.news) ? d.news : [];
      d.m.forEach((m, i) => {
        if (!m.id) {
          m.id = `m-${season}-${i}`;
          changed = true;
        }
        const article = d.news.find((x) => x.key === `match:${m.id}`);
        if (!article || article.revision !== 6 || article.matchDate !== (m.date || '')) {
          maybeMatchNews(m, season);
          changed = true;
        }
      });
      const before = d.news.length;
      monthNews(season);
      if (d.news.length !== before) changed = true;
    });
  } finally {
    NEWS_QUIET = false;
    SEQC = null;
  }
  if (changed) persist();
}

const sortSel = (k, o, d) =>
  `<label class="so">Ordenar por<select data-action="ev" data-ev-change="e59" data-p0="${k}">${o.map(([v, l]) => `<option value="${v}" ${(so[k] || d) === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
const RECANT = [
  ['rec', 'Mais recentes'],
  ['ant', 'Mais antigas'],
];
function elTools(cnt, sec) {
  const chips = ['TODOS', 'GOL', 'DEF', 'MEI', 'ATQ']
    .map(
      (s) =>
        `<button type="button" class="chip2${sec === s ? ' on' : ''}" ${s !== 'TODOS' ? `style="--c:var(--s-${s})"` : ''} data-action="ev" data-ev-click="e60" data-p0="${s}">${s === 'TODOS' ? 'Todos' : s} ${s === 'TODOS' ? cnt.n : cnt[s]}</button>`,
    )
    .join('');
  return `<div class="tools">${capSel()}${sortSel(
    'elenco',
    [
      ['ovr', 'Overall'],
      ['pos', 'Posição (setor)'],
      ['nome', 'Nome (A–Z)'],
      ['nr', 'Número'],
      ['idade', 'Idade'],
      ['j', 'Jogos'],
      ['g', 'Gols'],
      ['a', 'Assistências'],
      ['pg', 'Participações em gol'],
      ['pgj', 'G+A por jogo'],
      ['min', 'MIN'],
      ['def', 'DEF'],
      ['p90', 'G+A/90'],
      ['nota', 'Nota'],
    ],
    'ovr',
  )}<div class="chips">${chips}</div></div>`;
}
const histCmp = (a, b) => {
  const k = so.hist || 'j',
    nv = (x) => (x.nt === '–' ? -1 : +x.nt);
  if (k === 'nome') return a.n.localeCompare(b.n, 'pt-BR');
  const f = {
    j: (x) => x.t.j,
    g: (x) => x.t.g,
    a: (x) => x.t.a,
    pg: (x) => x.t.g + x.t.a,
    pgj: (x) => (x.t.j ? (x.t.g + x.t.a) / x.t.j : 0),
    nota: nv,
    temp: (x) => x.rows.length,
  }[k];
  return f(b) - f(a) || b.t.j - a.t.j;
};

function mark(label) {
  UNDO = { label, snap: JSON.stringify(S) };
  clearTimeout(undoT);
  undoT = setTimeout(() => {
    UNDO = null;
    const e = document.getElementById('undo');
    if (e) e.remove();
  }, 12000);
}
function undo() {
  if (!UNDO) return;
  S = JSON.parse(UNDO.snap);
  UNDO = null;
  fix();
  save();
  render();
}

const pills = (k, items, def) =>
  `<div class="chips pl">${items.map(([v, l]) => `<button type="button" class="chip2${(sub[k] || def) === v ? ' on' : ''}" data-action="ev" data-ev-click="e61" data-p0="${k}" data-p1="${v}">${l}</button>`).join('')}</div>`;
const vStats = () => {
  let k = sub.st || 't';
  if (k === 'c') k = 'h';
  if (k === 'f' || k === 'tr') k = 's';
  const items = [
    ['t', 'Estatísticas'],
    ['h', 'Histórico'],
    ['s', 'Temporadas'],
  ];
  const body =
    k === 'h'
      ? vHist() + `<details class="stats-extra"><summary>Comparar jogadores</summary>${vCmp()}</details>`
      : k === 's'
        ? vTemp()
        : vRank();
  return pills('st', items, 't') + body;
};
const vCarr = () => vStats();

const tfld = (i, t, f, l, ex) =>
  `<label>${l}<input ${ex || ''} value="${esc(t[f] || '')}" data-action="ev" data-ev-change="e62" data-p0="${f}" data-p1="${i}"></label>`;
function te(i, f, v) {
  const d = D(),
    t = d.t[i];
  t[f] = v;
  if (f === 'j' && t.pk) {
    const q = d.p.find((x) => x.k === t.pk);
    if (q) q.n = v;
  }
  openT = i;
  save();
  render();
}

const profCmp = (a, b) => {
  const k = so.pr || 'l';
  if (k === 'n') return a.n.localeCompare(b.n, 'pt-BR');
  return k === 'p' ? a.l - b.l : b.l - a.l;
};
function profitHtml() {
  const P = {},
    T = { s: { g: 0, r: 0 }, a: { g: 0, r: 0 } };
  S.order.forEach((s) =>
    S.data[s].t.forEach((t) => {
      const out = sg(t) > 0,
        k = t.pk ? 'k' + t.pk : 'n' + (t.j || '').trim().toLowerCase(),
        x = (P[k] = P[k] || { n: t.j, g: 0, r: 0 });
      x.n = t.j;
      const f = out ? 'r' : 'g';
      x[f] += t.v;
      T.a[f] += t.v;
      if (s === S.cur) T.s[f] += t.v;
    }),
  );
  const all = Object.values(P);
  if (!all.length) return '';
  const f = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + fm(Math.abs(n)),
    cl = (n) => (n > 0 ? 'pos' : n < 0 ? 'neg' : '');
  const lst = all
    .filter((x) => x.r > 0)
    .map((x) => ({ ...x, l: x.r - x.g }))
    .sort(profCmp);
  const blk = (t, x) =>
    `<div class="rw"><span>${t}</span><span>gasto ${fm(x.g)} M · arrecadado ${fm(x.r)} M · <b class="${cl(x.r - x.g)}">saldo ${f(x.r - x.g)} M</b></span></div>`;
  return `<details class="add" ${fo.pr ? 'open' : ''} ontoggle="fo.pr=this.open"><summary>💰 Lucro das transferências</summary>${blk('Esta temporada', T.s)}${blk('Carreira toda', T.a)}
  ${
    lst.length
      ? `${sortSel(
          'pr',
          [
            ['l', 'Maior lucro'],
            ['p', 'Maior prejuízo'],
            ['n', 'Jogador (A–Z)'],
          ],
          'l',
        )}<div class="scroll"><table><thead><tr><th>Jogador vendido</th><th>Comprado por</th><th>Vendido por</th><th>Lucro</th></tr></thead><tbody>${lst.map((x) => `<tr><td>${esc(x.n)}</td><td>${x.g ? fm(x.g) + ' M' : '—'}</td><td>${fm(x.r)} M</td><td><b class="${cl(x.l)}">${f(x.l)} M</b></td></tr>`).join('')}</tbody></table></div><p class="sub">Soma todas as temporadas. Jogador sem compra registrada (por exemplo da base) aparece com o valor total da venda como lucro. Empréstimos entram como taxa.</p>`
      : '<p class="sub">Quando você vender um jogador, o lucro dele aparece aqui.</p>'
  }</details>`;
}

function addAw(f) {
  const o = Object.fromEntries(new FormData(f)),
    a = (o.a || '').trim(),
    pn = (o.p || '').trim();
  if (a && pn) {
    D().aw.push({ a, p: pn, c: (o.c || '').trim() });
    save();
  }
  render();
  return false;
}
function vTrof() {
  const T = {};
  S.order.forEach((s) =>
    S.data[s].res.forEach((r) => {
      if (r.r === 'Campeão') (T[r.c] = T[r.c] || []).push(s);
    }),
  );
  const tl = Object.entries(T).sort((a, b) => b[1].length - a[1].length),
    total = tl.reduce((n, [, v]) => n + v.length, 0);
  const names = [...new Set(S.order.flatMap((s) => S.data[s].p.map((p) => p.n)))];
  const byS = [...S.order]
    .reverse()
    .map((s) => [s, S.data[s].aw.map((a, i) => ({ ...a, i }))])
    .filter(([, l]) => l.length);
  const C = {};
  S.order.forEach((s) =>
    S.data[s].aw.forEach((a) => {
      C[a.p] = (C[a.p] || 0) + 1;
    }),
  );
  const rk = Object.entries(C)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const shelves = [];
  for (let i = 0; i < tl.length; i += 3) shelves.push(tl.slice(i, i + 3));
  const cab = `<div class="cab">${shelves.map((sh) => `<div class="shelf">${sh.map(([c, v]) => `<div class="ti"><div class="tw">${trophy(c, 70)}<span class="cnt">×${v.length}</span></div><div class="tn">${esc(c)}</div><div class="ty">${v.map(esc).join(', ')}</div><div class="tu"><label class="up">${S.img && (S.img['trophy:' + norm(c)] || S.img[c]) ? 'Trocar troféu' : 'Adicionar troféu'}<input type="file" accept="image/*" hidden data-c="trophy:${esc(norm(c))}" data-action="ev" data-ev-change="e63"></label>${S.img && (S.img['trophy:' + norm(c)] || S.img[c]) ? ` <button type="button" class="x" aria-label="Remover troféu personalizado" data-comp="${esc(c)}" data-action="ev" data-ev-click="e34">✕</button>` : ''}</div></div>`).join('')}</div><div class="plank"></div>`).join('')}</div>`;
  return `<h2>Sala de troféus</h2>
  ${tl.length ? `<p class="hl1"><b class="big2">${total}</b> título${total > 1 ? 's' : ''} na carreira</p>${cab}<p class="sub">Os títulos vêm dos resultados marcados como Campeão. O logo representa a competição; a imagem do troféu é independente e aparece nesta estante. Você pode adicionar um troféu personalizado para cada competição.</p>` : '<p class="empty">Nenhum título ainda. Marque "Campeão" como resultado de um campeonato no Resumo da temporada.</p>'}
  <h2>Prêmios individuais</h2>
  <datalist id="dl-sq">${names.map((n) => `<option value="${esc(n)}">`).join('')}</datalist>
  <details class="add" ${fo.aw || !byS.length ? 'open' : ''} ontoggle="fo.aw=this.open"><summary>+ Adicionar prêmio em ${esc(S.cur)}</summary><form onsubmit="return addAw(this)"><label>Prêmio<input name="a" list="dl-aw" autocomplete="off" placeholder="Digite e escolha" required></label><label>Quem recebeu<input name="p" list="dl-sq" autocomplete="off" placeholder="Jogador ou técnico" required></label><label>Competição (opcional)<input name="c" list="dl-comps" autocomplete="off" placeholder="Digite e escolha"></label><button class="btn">Adicionar</button></form></details>
  ${byS.length ? byS.map(([s, l]) => `<details class="season-awards"><summary>${esc(s)} · ${l.length} prêmio${l.length === 1 ? '' : 's'}</summary>${l.map((a) => `<div class="row"><span>🏅</span><div>${esc(a.a)}<div class="sub">${esc(a.p)}${a.c ? ' · ' + esc(a.c) : ''}</div></div><span></span>${s === S.cur ? `<button class="x" aria-label="Apagar prêmio" data-action="ev" data-ev-click="e64" data-p0="${a.i}">✕</button>` : '<span></span>'}</div>`).join('')}</details>`).join('') : '<p class="empty">Nenhum prêmio registrado.</p>'}
  ${rk.length > 1 || (rk.length && rk[0][1] > 1) ? `<h3>Mais premiados</h3>${rk.map(([n, c]) => `<div class="rw"><span>${esc(n)}</span><b>${c}</b></div>`).join('')}` : ''}`;
}

const fm2 = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function applyTema() {
  let v = null;
  try {
    v = localStorage.getItem('tema');
  } catch (e) {}
  const r = document.documentElement;
  if (!r) return;
  if (v === 'light' || v === 'dark') r.setAttribute('data-theme', v);
  else if (v === 'amoled') r.setAttribute('data-theme', 'dark');
  else r.removeAttribute('data-theme');
  let bg = '#e9e2d5';
  try {
    bg = localStorage.getItem('fundoClaro') || bg;
  } catch (e) {}
  const light =
    v === 'light' ||
    (v !== 'dark' &&
      v !== 'amoled' &&
      (!window.matchMedia || !window.matchMedia('(prefers-color-scheme: dark)').matches));
  if (light && okHex(bg)) {
    r.style.setProperty('--bg', bg);
    r.style.setProperty('--surf', `color-mix(in srgb, ${bg} 82%, white)`);
    r.style.setProperty('--line', `color-mix(in srgb, ${bg} 70%, #718096)`);
  } else if (v === 'amoled') {
    r.style.setProperty('--bg', '#000');
    r.style.setProperty('--surf', '#0d0d0d');
    r.style.setProperty('--line', '#262626');
  } else {
    r.style.removeProperty('--bg');
    r.style.removeProperty('--surf');
    r.style.removeProperty('--line');
  }
  let cx = '',
    c1 = null;
  try {
    cx = localStorage.getItem('caixaCor') || '';
  } catch (e) {}
  try {
    c1 = S && S.cor1;
  } catch (e) {}
  if (cx === 'cab') cx = okHex(c1) ? c1 : '';
  if (okHex(cx)) {
    r.style.setProperty('--box', cx);
    r.style.setProperty('--boxink', txtOn(cx));
    r.setAttribute('data-box', txtOn(cx) === '#f4f6f2' ? 'dark' : 'light');
  } else {
    r.style.removeProperty('--box');
    r.style.removeProperty('--boxink');
    r.setAttribute('data-box', 'dark');
  }
  try {
    r.classList.toggle('dens-c', localStorage.getItem('dens') === 'c');
  } catch (e) {}
}
function setDens(v) {
  try {
    if (v === 'c') localStorage.setItem('dens', 'c');
    else localStorage.removeItem('dens');
  } catch (e) {}
  applyTema();
  render();
}
function setFab(v) {
  try {
    if (v) localStorage.removeItem('fab');
    else localStorage.setItem('fab', '0');
  } catch (e) {}
  render();
}
function setTema(v) {
  try {
    if (v === 'auto') localStorage.removeItem('tema');
    else localStorage.setItem('tema', v);
  } catch (e) {}
  applyTema();
  render();
}
function setLightBg(v) {
  if (okHex(v)) {
    try {
      localStorage.setItem('fundoClaro', v);
    } catch (e) {}
    applyTema();
  }
}
function setCaixaCor(v) {
  if (v === '' || v === 'cab' || okHex(v)) {
    try {
      if (v === '') localStorage.removeItem('caixaCor');
      else localStorage.setItem('caixaCor', v);
    } catch (e) {}
    applyTema();
    render();
  }
}
const evArg = (v) => (/^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v === 'true' ? true : v === 'false' ? false : v === 'null' ? null : v);
// Ações dos antigos onclick/onchange/oninput: this é o elemento, event é o evento.
const EV = {
  gkDef() {
    fifaSetMin(this.dataset.p0, evArg(this.dataset.p1), this.value, 'def');
  },
  lesNova() {
    const box = this.parentNode,
      k = this.dataset.p0;
    S.les = S.les || {};
    (S.les[k] = S.les[k] || []).unshift({
      t: box.querySelector('[name=lt]').value.trim() || 'Lesão',
      de: box.querySelector('[name=ld]').value,
      ate: null,
    });
    save();
    render();
    pfRefresh();
  },
  lesFim() {
    const l = lesAtual(this.dataset.p0);
    if (l) l.ate = defaultMatchDate(S.cur) || '';
    save();
    render();
    pfRefresh();
  },
  e1(event) {
    fifaSetMin(this.dataset.p0,evArg(this.dataset.p1),this.value);
  },
  e2(event) {
    openPlayerStats(this.dataset.p0,evArg(this.dataset.p1));
  },
  e3(event) {
    removeMatchPlayer(this.dataset.p0,evArg(this.dataset.p1));
  },
  e4(event) {
    searchMatchPlayers(this.dataset.p0,this.value);
  },
  e5(event) {
    pm(evArg(this.dataset.p1),this.dataset.p0,this.type==='number'?+this.value||0:this.value);
  },
  e6(event) {
    pm(evArg(this.dataset.p0),'date',this.value);
  },
  e7(event) {
    pm(evArg(this.dataset.p0),'loc',this.value);
  },
  e8(event) {
    pm(evArg(this.dataset.p0),'ph',this.value);
  },
  e9(event) {
    UNDO=null;this.parentNode.remove();
  },
  e10(event) {
    pm(evArg(this.dataset.p1),this.dataset.p0,this.value===''?null:+this.value);
  },
  e11(event) {
    ncTipo(this);
  },
  e12(event) {
    ncPrev(this.form);
  },
  e13(event) {
    IX.skipMenu=this.checked;saveIx();
  },
  e14(event) {
    saveBalanceImage(this.dataset.p0,false);
  },
  e15(event) {
    saveBalanceImage(this.dataset.p0,true);
  },
  e16(event) {
    this.closest('.bal-modal').remove();
  },
  e17(event) {
    filterClubRankRows(this.value);
  },
  e18(event) {
    openCloud();this.closest('.hl-toast').remove();
  },
  e19(event) {
    this.closest('.hl-toast').remove();
  },
  e20(event) {
    pwDraft=this.value;
  },
  e21(event) {
    IX.cloud=null;saveIx();render();return false;
  },
  e22(event) {
    cloudResolve(true);
  },
  e23(event) {
    cloudResolve(false);
  },
  e24(event) {
    cloudSync(false);
  },
  e25(event) {
    IX.cloudAuto=this.checked;saveIx();
  },
  e26(event) {
    sub.ed=this.value;render();
  },
  e27(event) {
    openHl(this.dataset.k);
  },
  e28(event) {
    this.closest('.hl-modal').remove();
  },
  e29(event) {
    IX.bkRemind=+this.value;saveIx();
  },
  e30(event) {
    restoreFile(this.files[0]);this.value=String();
  },
  e31(event) {
    pasteDraft=this.value;
  },
  e32(event) {
    setImg(this.dataset.assetKey,this.files[0]);
  },
  e33(event) {
    delImg(this.dataset.assetKey);
  },
  e34(event) {
    delTrophyImg(this.dataset.comp);
  },
  e35(event) {
    CHK=checkData();render();
  },
  e36(event) {
    confC=null;render();
  },
  e37(event) {
    confC=this.dataset.p0;render();
  },
  e38(event) {
    if(event.target===this)lpClose();
  },
  e39(event) {
    const i=lnSel.i;lnSel=null;render();lpOpen(i);
  },
  e40(event) {
    lnGet().s[lnSel.i]=null;lnSel=null;lnChanged();
  },
  e41(event) {
    lnSel=null;render();
  },
  e42(event) {
    sub.ln='c';render();
  },
  e43(event) {
    sub.ln='l';render();
  },
  e44(event) {
    lnEdit=!lnEdit;lnSel=null;render();
  },
  e45(event) {
    lnCardTap('s',evArg(this.dataset.p0));
  },
  e46(event) {
    lnCardTap('b',this.dataset.p0);
  },
  e47(event) {
    remGo(true);
  },
  e48(event) {
    remGo(false);
  },
  e49(event) {
    if(event.target===this)perfilClose();
  },
  e50(event) {
    if(event.target===this)seClose();
  },
  e51(event) {
    document.getElementById('se-pv').textContent=sNorm(this.value)||'ano inválido';
  },
  e52(event) {
    if(event.target===this)archClose();
  },
  e53(event) {
    setGroupPlace(this.dataset.c,this.value);
  },
  e54(event) {
    setResC(this.dataset.c,this.value);
  },
  e55(event) {
    delRes(this.dataset.c);
  },
  e56(event) {
    sub.st='s';statsDetailOpenRequest='Fechar temporada';go('rank');
  },
  e57(event) {
    sub.st='s';statsDetailOpenRequest='Troféus e prêmios';go('rank');
  },
  e58(event) {
    editT=!editT;render();
  },
  e59(event) {
    so[this.dataset.p0]=this.value;render();
  },
  e60(event) {
    fsec.elenco=this.dataset.p0;render();
  },
  e61(event) {
    sub[this.dataset.p0]=this.dataset.p1;render();
  },
  e62(event) {
    te(evArg(this.dataset.p1),this.dataset.p0,this.value);
  },
  e63(event) {
    setImg(this.dataset.c,this.files[0]);
  },
  e64(event) {
    del('aw',evArg(this.dataset.p0));
  },
  e65(event) {
    setImg('__crest',this.files[0]);
  },
  e66(event) {
    delImg('__crest');
  },
  e67(event) {
    S.cor1=this.value;save();render();
  },
  e68(event) {
    S.cor2=this.value;save();render();
  },
  e69(event) {
    delete S.cor1;delete S.cor2;delete S.acc;save();render();
  },
  e70(event) {
    cmp[this.dataset.p0]=+this.value;render();
  },
  e71(event) {
    cmp.sc='c';render();
  },
  e72(event) {
    cmp.sc='t';render();
  },
  e73(event) {
    S.lu=this.checked;save();render();
  },
  e74(event) {
    IX.noLnRemind=!this.checked;saveIx();
  },
  e75(event) {
    pkList(this.value);
  },
  e76(event) {
    pkClick(event);
  },
  e77(event) {
    del('m',evArg(this.dataset.p0));
  },
  e78(event) {
    updStage();updPen();
  },
  e79(event) {
    rememberStage(this.value);autoTie();updPen();
  },
  e80(event) {
    updRet();updVs();
  },
  e81(event) {
    etToggle(this.checked);
  },
  e82(event) {
    fifaHandleFiles(this.files);this.value='';
  },
  e83(event) {
    delComp(this.dataset.c);
  },
  e84(event) {
    empSet(evArg(this.dataset.p0),'m',+this.value);
  },
  e85(event) {
    updLoan(this.form);
  },
  e86(event) {
    empSet(evArg(this.dataset.p0),'cl',this.value);
  },
  e87(event) {
    empSet(evArg(this.dataset.p0),'opt',this.checked?1:0);
  },
  e88(event) {
    empSet(evArg(this.dataset.p0),'ov',num(this.value));
  },
  e89(event) {
    empDeal(evArg(this.dataset.p0),'compra');
  },
  e90(event) {
    empDeal(evArg(this.dataset.p0),'venda');
  },
  e91(event) {
    pov(evArg(this.dataset.p1),this.dataset.p0,this.value);
  },
  e92(event) {
    pe(evArg(this.dataset.p1),this.dataset.p0,this.type==='number'?+this.value:this.value);
  },
  e93(event) {
    event.stopPropagation();perfilOpen(evArg(this.dataset.p0));
  },
  e94(event) {
    del('p',evArg(this.dataset.p0));
  },
  e95(event) {
    pe(evArg(this.dataset.p0),'pos',this.value);
  },
  e96(event) {
    pe(evArg(this.dataset.p0),'foot',this.value);
  },
  e97(event) {
    te(evArg(this.dataset.p0),'v',num(this.value));
  },
  e98(event) {
    sub.champSeason=this.value;render();
  },
  e99(event) {
    removeChampion(this.dataset.season,this.dataset.comp);
  },
  e100(event) {
    tab='partidas';goSeason(this.dataset.p0);
  },
  e101(event) {
    seasonDeleteConfirm=null;render();
  },
  e102(event) {
    fifaCamRunScan(true);
  },
};
function onAct(e) {
  const path = [];
  for (let n = e.target; n && n.getAttribute; n = n.parentNode) if (n.getAttribute('data-ev-' + e.type)) path.push(n);
  for (const n of path) {
    const fn = EV[n.getAttribute('data-ev-' + e.type)];
    if (fn && fn.call(n, e) === false) e.preventDefault();
    if (e.cancelBubble) return;
  }
  const el = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
  if (!el) return;
  const a = el.dataset.action,
    clk = e.type === 'click',
    chg = e.type === 'change',
    sbm = e.type === 'submit',
    id = el.dataset.id,
    k = el.dataset.k;
  if (a === 'map') {
    if (clk) mapaAct(el);
  } else if (a === 'dvTab') {
    if (clk) {
      DVT = el.dataset.k;
      const box = el.closest('details');
      box.querySelectorAll('[data-dv]').forEach((x) => (x.hidden = x.dataset.dv !== DVT));
      box.querySelectorAll('[data-action="dvTab"]').forEach((x) => x.classList.toggle('on', x === el));
    }
  } else if (a === 'dvFrase') {
    if (chg) {
      const m = D().m[+el.dataset.i];
      if (m) {
        m.frase = el.value.trim();
        save();
      }
    }
  } else if (a === 'delItem') {
    if (clk && confirm(`Excluir "${el.dataset.name}" da base? As partidas registradas continuam no histórico.`)) {
      const k = norm(el.dataset.name);
      if (el.dataset.kind === 'club') {
        CLUB_DB.off = [...new Set([...(CLUB_DB.off || []), k])];
        saveClubDb();
      } else S.offComps = [...new Set([...(S.offComps || []), k])];
      save();
      el.closest('.asset-item').remove();
    }
  } else if (a === 'ai') {
    if (sbm) e.preventDefault();
    if (clk || sbm) aiAct(el.dataset.op, sbm, el);
  } else if (a === 'calBg') {
    if (clk && e.target === el) calPick(el.dataset.s);
  } else if (a === 'calForm') {
    if (sbm) {
      e.preventDefault();
      calSave(el);
    }
  } else if (a === 'calStg') {
    if (chg) calStages(el);
  } else if (a === 'libq') {
    const q = norm(el.value);
    document.querySelectorAll('#' + el.dataset.list + ' .asset-item').forEach((i) => {
      i.hidden = !!q && !norm((i.querySelector('.asset-name') || i).textContent).includes(q);
    });
  } else if (a === 'run') {
    if (e.type === el.dataset.on) {
      const d = el.dataset,
        x = [];
      if (d.n !== undefined) x.push(Number(d.n));
      else if (d.s !== undefined) x.push(d.s);
      if (d.val) x.push(el.value);
      ({
        addSug,
        archAsk,
        archClose,
        archGo,
        calByDate,
        calDel,
        calEdit,
        calNav,
        calPick,
        calUse,
        cancelRestore,
        cloudLogin,
        cloudOut,
        cloudReset,
        cloudSaveCode,
        commitRestore,
        delCareer,
        delSeason,
        delT,
        downloadBk,
        ed,
        edGo,
        empBack,
        empMode,
        exportCSV,
        fifaBind,
        fifaCamClose,
        fifaCamFlip,
        fifaCamOpen,
        fifaCamPause,
        fifaCamToggleZoom,
        finCopy,
        go,
        goSeason,
        goalDel,
        goalTog,
        hpcClear,
        hpcEdit,
        hpcSel,
        jnTogglePaper,
        lnAuto,
        lnClear,
        lnForm,
        lnReset,
        lpClose,
        lpOpen,
        lpPick,
        lpRemove,
        lpRole,
        menuGo,
        menuInstall,
        menuOpen,
        openMenu,
        perfilClose,
        perfilOpen,
        pfSetBSn,
        pfSetSn,
        pfSetTab,
        pickAdv,
        pkClose,
        pmc,
        restoreFromPastedText,
        seAddGo,
        seApply,
        seClose,
        seasonEdit,
        setAcc,
        setCap,
        setDens,
        setLightBg,
        setStatsFilter,
        setTema,
        showBalance,
        swapSides,
        switchCareer,
        tbSet,
        unarchCareer,
        undo,
        updTr, calJumpPick})[d.fn](...x);
    }
  } else if (a === 'copyLn') {
    if (chg) {
      IX.noCopyLn = !el.checked;
      saveIx();
      for (const [i, x] of Object.entries(draft))
        if (!(+x.g || +x.a || +x.y || +x.r || +x.def) && (x.n === '' || x.n == null)) delete draft[i];
      SEEDED.delete(draft);
      refreshPicked('n');
    }
  } else if (a === 'psClose') {
    if (clk) closePlayerStats();
  } else if (a === 'psStep') {
    if (clk) stp(el, +el.dataset.v);
  } else if (a === 'psNota') {
    if (e.type === 'input') fmtNota(el);
  } else if (a === 'psSave') {
    if (sbm) {
      e.preventDefault();
      savePlayerStats(el.dataset.c, +k, el);
    }
  } else if (a === 'empJan') {
    if (chg) {
      const p = empFind(+k);
      if (p && p.emp) {
        p.emp.jw = +el.value;
        p.emp.r = +p.emp.m + (p.emp.jw === 2 && +p.emp.m >= 12 ? 6 : 0);
        save();
        render();
      }
    }
  } else if (a === 'caixaCor') {
    if (el.tagName === 'INPUT') {
      if (chg) setCaixaCor(el.value);
    } else if (clk) setCaixaCor(el.dataset.v);
  } else if (clk && a === 'lnSave') lnSave();
  else if (clk && a === 'lnUse') lnUse(id);
  else if (clk && a === 'lnUpd') lnUpd(id);
  else if (clk && a === 'lnRen') lnRen(id);
  else if (clk && a === 'lnDel') lnDel(id);
  else if (clk && a === 'lnBn') {
    const toggle = () => {
      const L = lnGet(),
        l = lnBench().filter((x) => x !== k);
      if (!lnBench().includes(k)) {
        if (l.length >= (L.bm || 7)) {
          alert('O banco está cheio.');
          return;
        }
        l.push(k);
      }
      L.bn = l;
      BANCO = lnBench();
      save();
      render();
    };
    if (lnBench().includes(k)) bub('Tirar do banco?', toggle);
    else toggle();
  } else if (chg && a === 'lnBnMax') {
    lnGet().bm = Math.min(15, Math.max(1, +el.value || 7));
    BANCO = lnBench();
    save();
    render();
  } else if (clk && a === 'titulo') {
    const p = S.data[id].p.find((x) => String(x.k) === k);
    if (p) {
      p.tit = { ...p.tit, [id + '|' + norm(el.dataset.c)]: +el.dataset.v };
      save();
      pfRefresh();
    }
  } else if (clk && a === 'devolver') {
    const p = D().p.find((x) => String(x.k) === k);
    if (p) {
      mark('Jogador devolvido ao clube');
      p.out = 'devolvido';
      save();
      render();
    }
  } else if (clk && a === 'impAplicar') {
    const t = document.getElementById('fifa-imp-txt');
    if (t && fifaImportar(t.value)) t.value = '';
  } else if (clk && a === 'camFoto') {
    fifaCamClose();
    fotoAbrir();
  } else if (clk && a === 'camVivo') {
    fotoConcluir();
    fifaCamOpen();
  } else if (clk && a === 'pedCopiar') {
    const b = el,
      ok = () => {
        b.textContent = 'Copiado ✔';
        setTimeout(() => {
          b.textContent = 'Copiar texto';
        }, 1800);
      };
    try {
      navigator.clipboard.writeText(PEDIDO_IA).then(ok, () => {});
    } catch (e) {}
  } else if (clk && a === 'bubYes') {
    const f = BUB;
    closeBub();
    if (f) f();
  } else if (clk && a === 'bubNo') closeBub();
  else if (clk && a === 'fabSet') setFab(+el.dataset.v);
  else if (chg && a === 'paisSet') {
    S.pais = el.value;
    save();
    render();
  } else if (chg && a === 'qualHint') qualHint(el);
  else if (clk && a === 'rsStep') {
    const m = D().m[+el.dataset.i],
      k = el.dataset.k,
      fl = el.dataset.f,
      dl = +el.dataset.d,
      p = m && m.pl && m.pl[k];
    if (p) {
      if (fl === 'n') p.n = Math.min(10, Math.max(NOTA_MIN, Math.round(((+p.n || 6) + dl * 0.1) * 10) / 10));
      else p[fl] = Math.max(0, (+p[fl] || 0) + dl);
      save();
      const y = scrollY;
      render();
      scrollTo(0, y);
    }
  } else if (clk && a === 'rsToggle') {
    const i = +el.dataset.i;
    RSM[i] = !rsOpen(i);
    if (!RSM[i] && openM === i) openM = null;
    render();
  } else if (clk && a === 'rsPlacar') {
    const m = D().m[+el.dataset.i],
      f = el.dataset.f;
    if (m && (f === 'gp' || f === 'gc')) {
      m[f] = Math.max(0, (+m[f] || 0) + +el.dataset.d);
      if (!m.id) m.id = `m-${S.cur}-${el.dataset.i}`;
      maybeMatchNews(m, S.cur);
      save();
      render();
    }
  } else if (clk && a === 'rsEdit') {
    const i = +el.dataset.i;
    openM = openM === i ? null : i;
    RSM[i] = true;
    render();
    if (openM === i)
      setTimeout(() => {
        const e = document.querySelector('.mrow[data-mi="' + i + '"] details.ed');
        if (e && e.open) e.scrollIntoView({ block: 'center' });
      }, 60);
  } else if (clk && a === 'fotoAbrir') fotoAbrir();
  else if (clk && a === 'fotoTirar') fotoTirar();
  else if (clk && a === 'fotoDesfazer') fotoDesfazer();
  else if (clk && a === 'fotoConcluir') fotoConcluir();
  else if (clk && a === 'fotoConf') fotoConf(k);
  else if (clk && a === 'fotoZoom') fifaCamToggleZoom();
  else if (clk && a === 'fotoFlip') fifaCamFlip();
  else if (clk && a === 'elSub') {
    sub.el = el.dataset.v;
    render();
  } else if (clk && a === 'ytFil') {
    fsec.base = el.dataset.v;
    render();
  } else if (chg && a === 'ytOrd') {
    so.base = el.value;
    render();
  } else if (clk && a === 'ytEd') {
    editY = editY === ytFind(k).k ? null : ytFind(k).k;
    render();
  } else if (clk && a === 'ytUp') ytUp(k);
  else if (clk && a === 'ytDel') ytDel(k);
  else if (chg && a === 'ytSet') ytSet(k, el.dataset.f, el);
  else if (sbm && a === 'ytAdd') {
    e.preventDefault();
    ytAdd(el);
  } else if (clk && a === 'perfil') perfilOpen(+k);
  else if (clk && a === 'retTab') {
    sub.ret = el.dataset.v;
    render();
  } else if (e.type === 'input' && a === 'retSearch') filterOpponentRows(el.value);
  else if (clk && a === 'watchDel') watchDel(+el.dataset.i);
  else if (sbm && a === 'watchAdd') {
    e.preventDefault();
    watchAdd(el);
  } else if (clk && a === 'rgOpen') rgOpen(el.dataset.c);
  else if (clk && a === 'rgClose') rgClose();
  else if (clk && a === 'rgReset') rgReset();
  else if (clk && a === 'rgAll') rgAll();
  else if (sbm && a === 'rgSave') {
    e.preventDefault();
    rgSave();
  } else if (e.type === 'input' && a === 'rgFind') rgFind(el.value);
}
document.addEventListener('click', onAct);
document.addEventListener('change', onAct);
document.addEventListener('submit', onAct);
document.addEventListener('input', onAct);
const okHex = (x) => /^#[0-9a-f]{6}$/i.test(x || '');
const txtOn = (hex) => {
  const n = parseInt(hex.slice(1), 16),
    r = n >> 16,
    g = (n >> 8) & 255,
    b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#111827' : '#f4f6f2';
};
const hdrStyle = () =>
  (okHex(S.cor1) ? `background:${S.cor1};color:${txtOn(S.cor1)};` : '') +
  (okHex(S.cor2) ? `border-bottom-color:${S.cor2}` : '');
function appearBox() {
  const t = (() => {
    try {
      return localStorage.getItem('tema') || 'auto';
    } catch (e) {
      return 'auto';
    }
  })();
  const lightBg = (() => {
    try {
      return localStorage.getItem('fundoClaro') || '#e9e2d5';
    } catch (e) {
      return '#e9e2d5';
    }
  })();
  const cx = (() => {
    try {
      return localStorage.getItem('caixaCor') || '';
    } catch (e) {
      return '';
    }
  })();
  return `<details class="bkd" open><summary>🎨 Aparência</summary><p class="sub">Tema (neste aparelho)</p><div class="chips">${[
    ['auto', 'Automático'],
    ['light', 'Claro'],
    ['dark', 'Escuro'],
    ['amoled', 'Preto puro'],
  ]
    .map(
      ([v, l]) =>
        `<button type="button" class="chip2${t === v ? ' on' : ''}" data-action="run" data-on="click" data-fn="setTema" data-s="${v}">${l}</button>`,
    )
    .join(
      '',
    )}</div><label style="max-width:320px;margin:12px 0">Cor de fundo no modo claro<input type="color" value="${lightBg}" data-action="run" data-on="change" data-fn="setLightBg" data-val="1" aria-label="Cor de fundo do modo claro"></label><p class="sub">Escolha um tom suave para reduzir o brilho. A cor só se aplica no tema claro.</p>
  <p class="sub">Cor das caixas escuras (neste aparelho)</p><div class="chips">${[
    ['', 'Padrão'],
    ['#2b3441', 'Grafite'],
    ['#2f4a7a', 'Azul'],
    ['#2f5d4a', 'Musgo'],
    ['#dfe5ee', 'Claro'],
    ['cab', 'Igual ao cabeçalho'],
  ]
    .map(
      ([v, l]) =>
        `<button type="button" class="chip2${cx === v ? ' on' : ''}" data-action="caixaCor" data-v="${v}">${l}</button>`,
    )
    .join(
      '',
    )}</div><label style="max-width:320px;margin:12px 0">Outra cor<input type="color" value="${okHex(cx) ? cx : '#2b3441'}" data-action="caixaCor" aria-label="Cor das caixas escuras"></label><p class="sub">O texto muda sozinho para ficar legível, e logos escuros ganham uma base clara quando a caixa é escura.</p>
  <p class="sub">Tamanho dos elementos (neste aparelho)</p><div class="chips">${[
    ['', 'Confortável'],
    ['c', 'Compacto'],
  ]
    .map(
      ([v, l]) =>
        `<button type="button" class="chip2${
          (() => {
            try {
              return (localStorage.getItem('dens') || '') === v;
            } catch (e) {
              return !v;
            }
          })()
            ? ' on'
            : ''
        }" data-action="run" data-on="click" data-fn="setDens" data-s="${v}">${l}</button>`,
    )
    .join('')}</div>
  <p class="sub">Escudo do clube (aparece no registro de partida)</p><div class="crest"><div class="av">${avMe()}</div><label class="sm">Escolher imagem<input type="file" accept="image/*" hidden data-action="ev" data-ev-change="e65"></label>${S.img && S.img.__crest ? '<button type="button" class="sm" data-action="ev" data-ev-click="e66">Remover</button>' : ''}</div>
  <p class="sub">Cor do app: botões e destaques (desta carreira)</p><div class="sw8">${ACCS.map(([n, c]) => `<button type="button" class="swc${(okHex(S.acc) ? S.acc : ACC0) === c ? ' on' : ''}" style="background:${c}" title="${n}" aria-label="${n}" data-action="run" data-on="click" data-fn="setAcc" data-s="${c}"></button>`).join('')}<label class="swc custom" title="Outra cor"><input type="color" value="${okHex(S.acc) ? S.acc : ACC0}" data-action="run" data-on="change" data-fn="setAcc" data-val="1" aria-label="Outra cor"></label></div>
  <p class="sub">Cores do topo (desta carreira)</p><div class="ef"><label>Cor principal<input type="color" value="${okHex(S.cor1) ? S.cor1 : '#14213d'}" data-action="ev" data-ev-change="e67"></label><label>Cor de destaque<input type="color" value="${okHex(S.cor2) ? S.cor2 : '#f2c94c'}" data-action="ev" data-ev-change="e68"></label></div>
  <button class="sm" data-action="ev" data-ev-click="e69">Voltar às cores padrão</button></details>`;
}

let cmp = { a: null, b: null, sc: 'c' };
function pAgg(k, only) {
  const r = { j: 0, g: 0, a: 0, y: 0, r: 0, ns: 0, nw: 0, seasons: 0, last: null };
  S.order.forEach((s) => {
    if (only && s !== only) return;
    const p = S.data[s].p.find((x) => x.k === k);
    if (!p) return;
    const st = stats(p, S.data[s]);
    r.j += st.j;
    r.g += st.g;
    r.a += st.a;
    r.y += st.y;
    r.r += st.r;
    r.seasons++;
    r.last = p;
    if (st.n != null) {
      const w = Math.max(st.j, 1);
      r.ns += st.n * w;
      r.nw += w;
    }
  });
  r.pg = r.g + r.a;
  r.pj = r.j ? r.pg / r.j : 0;
  r.nota = r.nw ? r.ns / r.nw : null;
  return r;
}
function svgMulti(labels, series, t) {
  const all = series.flatMap((s) => s.vals.filter((v) => v != null));
  if (!all.length) return '<p class="sub">Sem overall registrado.</p>';
  const W = 560,
    H = 210,
    pl = 40,
    pr = 14,
    pt = 22,
    pb = 30,
    n = labels.length,
    mn = Math.max(0, Math.min(...all) - 4),
    mx = Math.min(99, Math.max(...all) + 4),
    sp = mx - mn || 1;
  const y = (v) => pt + (H - pt - pb) * (1 - (v - mn) / sp),
    iw = W - pl - pr,
    x = (i) => (n === 1 ? pl + iw / 2 : pl + (i * iw) / (n - 1));
  const tx = (xx, yy, s, an, c) =>
    `<text x="${xx}" y="${yy}" text-anchor="${an || 'middle'}" style="fill:${c || 'var(--mute)'};font-size:11px">${esc(s)}</text>`;
  let g =
    `<line x1="${pl}" y1="${y(mn)}" x2="${W - pr}" y2="${y(mn)}" style="stroke:var(--line)"/>` +
    tx(pl - 6, y(mx) + 4, mx, 'end') +
    tx(pl - 6, y(mn) + 4, mn, 'end');
  series.forEach((se, si) => {
    const pts = se.vals.map((v, i) => (v == null ? null : [x(i), y(v), v])).filter(Boolean);
    if (pts.length > 1)
      g += `<polyline class="ln" pathLength="1" fill="none" points="${pts.map((q) => q[0] + ',' + q[1]).join(' ')}" style="stroke:${se.c};stroke-width:2.5"/>`;
    pts.forEach((q) => {
      g +=
        `<circle cx="${q[0]}" cy="${q[1]}" r="4" style="fill:${se.c}"/>` +
        tx(q[0], q[1] + (si ? 17 : -8), q[2], 'middle', se.c);
    });
  });
  labels.forEach((l, i) => {
    g += tx(x(i), H - 10, l);
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(t || 'Gráfico')}">${g}</svg>`;
}
function vCmp() {
  const H = {};
  S.order.forEach((s) =>
    S.data[s].p.forEach((p) => {
      const h = (H[p.k] = H[p.k] || { k: p.k, n: p.n, c: 0 });
      h.n = p.n;
      h.c++;
    }),
  );
  const pl = Object.values(H).sort((a, b) => b.c - a.c || a.n.localeCompare(b.n, 'pt-BR'));
  if (pl.length < 2)
    return '<h2>Comparar jogadores</h2><p class="empty">Cadastre pelo menos dois jogadores para comparar.</p>';
  const ka = cmp.a && H[cmp.a] ? cmp.a : pl[0].k,
    kb = cmp.b && H[cmp.b] ? cmp.b : pl[1].k;
  const only = cmp.sc === 't' ? S.cur : null,
    A = pAgg(ka, only),
    B = pAgg(kb, only),
    la = A.last || {},
    lb = B.last || {};
  const na = H[ka].n,
    nb = H[kb].n;
  const sel = (id, cur) =>
    `<select data-action="ev" data-ev-change="e70" data-p0="${id}">${pl.map((x) => `<option value="${x.k}" ${x.k === cur ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select>`;
  const cell = (v, o, d, f) =>
    `<td class="${d && v != null && o != null && (d > 0 ? v > o : v < o) ? 'best' : ''}">${v == null ? '–' : f ? f(v) : v}</td>`;
  const num = [
    ['Overall', la.ov || null, lb.ov || null, 1],
    ['Temporadas', A.seasons, B.seasons, 0],
    ['Jogos', A.j, B.j, 1],
    ['Gols', A.g, B.g, 1],
    ['Assistências', A.a, B.a, 1],
    ['Participações em gol (G+A)', A.pg, B.pg, 1],
    ['G+A por jogo', A.pj, B.pj, 1, fm2],
    ['Nota média', A.nota, B.nota, 1, (v) => v.toFixed(1)],
    ['Amarelos', A.y, B.y, -1],
    ['Vermelhos', A.r, B.r, -1],
  ];
  const txt = (l, a, b) => `<tr><td>${l}</td><td>${a}</td><td>${b}</td></tr>`;
  const ov = (k) =>
    S.order.map((s) => {
      const p = S.data[s].p.find((x) => x.k === k);
      return p && p.ov ? p.ov : null;
    });
  return `<h2>Comparar jogadores</h2>
  <div class="tools"><label>Jogador A${sel('a', ka)}</label><label>Jogador B${sel('b', kb)}</label></div>
  <div class="chips" style="margin:0 0 10px"><button type="button" class="chip2${cmp.sc === 'c' ? ' on' : ''}" data-action="ev" data-ev-click="e71">Carreira</button><button type="button" class="chip2${cmp.sc === 't' ? ' on' : ''}" data-action="ev" data-ev-click="e72">Só ${esc(S.cur)}</button></div>
  <div class="scroll"><table class="cmp"><thead><tr><th></th><th>${esc(na)}</th><th>${esc(nb)}</th></tr></thead><tbody>
  ${txt('Posição', la.pos ? posBadge(la.pos) : '–', lb.pos ? posBadge(lb.pos) : '–')}${txt('Nacionalidade', esc(la.nat || '–'), esc(lb.nat || '–'))}${txt('Idade', la.id || '–', lb.id || '–')}${txt('Pé', esc(la.foot || '–'), esc(lb.foot || '–'))}
  ${num.map(([l, a, b, d, f]) => `<tr><td>${l}</td>${cell(a, b, d, f)}${cell(b, a, d, f)}</tr>`).join('')}</tbody></table></div>
  <p class="sub">Em verde, o melhor valor de cada linha (nos cartões, o menor).</p>
  <h3>Evolução do overall</h3>${svgMulti(
    S.order,
    [
      { vals: ov(ka), c: 'var(--s-DEF)' },
      { vals: ov(kb), c: 'var(--s-ATQ)' },
    ],
    'Evolução do overall',
  )}
  <div class="leg"><span style="background:var(--s-DEF)"></span>${esc(na)} <span style="background:var(--s-ATQ)"></span>${esc(nb)}</div>`;
}

function totalSeasons() {
  const a = S.order.reduce(
    (t, s) => {
      const q = rec(S.data[s]);
      t.j += q.j;
      t.v += q.v;
      t.e += q.e;
      t.l += q.l;
      t.gp += q.gp;
      t.gc += q.gc;
      t.t += S.data[s].res.filter((x) => x.r === 'Campeão').length;
      return t;
    },
    { j: 0, v: 0, e: 0, l: 0, gp: 0, gc: 0, t: 0 },
  );
  const sd = a.gp - a.gc,
    ap = a.j ? Math.round(((a.v * 3 + a.e) / (a.j * 3)) * 100) : 0;
  return `<div class="cc"><div class="cn">Total da carreira</div><div class="cs">${S.order.length} temporada${S.order.length > 1 ? 's' : ''} · ${a.j} J · ${a.v}V ${a.e}E ${a.l}D · ${a.gp}:${a.gc} G (saldo ${sd > 0 ? '+' : ''}${sd}) · aproveitamento ${ap}%${a.t ? ' · 🏆 ' + a.t + ' título' + (a.t > 1 ? 's' : '') : ''}</div></div>`;
}
const lineupOn = () => (S.lu === undefined ? true : !!S.lu);
// Assistente (Gemini). A chave fica só neste aparelho, fora do backup e da nuvem.
const AI_KEY = 'gemini-key',
  AI_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];
let AIH = [],
  AIC = '',
  AIBUSY = false;
const aiKey = () => {
  try {
    return localStorage.getItem(AI_KEY) || '';
  } catch (e) {
    return '';
  }
};
const aiMin = () => {
  try {
    return localStorage.getItem('ai-min') === '1';
  } catch (e) {
    return false;
  }
};
function aiBox() {
  return `<details class="bkd"><summary>💬 Assistente (Gemini)</summary><p class="sub">${aiKey() ? 'Chave salva neste aparelho.' : 'Cole a chave criada em aistudio.google.com/apikey.'} No plano gratuito, o Google usa o que é enviado para melhorar os produtos.</p><label class="so">Chave<input id="ai-key" type="password" autocomplete="off"></label><div class="backup-actions"><button type="button" class="btn" data-action="ai" data-op="key">Salvar chave</button><button type="button" class="sm" data-action="ai" data-op="del">Apagar chave</button><button type="button" class="btn" data-action="ai" data-op="open">Abrir chat</button><button type="button" class="sm" data-action="ai" data-op="min">${aiMin() ? 'Restaurar botão do chat' : 'Minimizar chat'}</button></div></details>`;
}
// Resumo compacto da carreira aberta, com os totais já calculados pelo app.
function aiData() {
  // Totais por jogador em todas as temporadas, agrupados como no Histórico geral.
  const H = {};
  S.order.forEach((sn) =>
    S.data[sn].p.forEach((p) => {
      const t = stats(p, S.data[sn]),
        h = (H[p.k] = H[p.k] || { nome: p.n, J: 0, G: 0, A: 0, ns: 0, nw: 0, porTemporada: [] });
      h.nome = p.n;
      h.J += t.j;
      h.G += t.g;
      h.A += t.a;
      if (t.n != null) {
        h.ns += t.n * Math.max(t.j, 1);
        h.nw += Math.max(t.j, 1);
      }
      h.porTemporada.push(`${sn}: ${t.j}J ${t.g}G ${t.a}A`);
    }),
  );
  const all = Object.values(H).map(({ ns, nw, ...h }) => ({ ...h, GA: h.G + h.A, nota: nw ? +(ns / nw).toFixed(2) : null }));
  const top = (f, list = all) =>
    [...list].sort((a, b) => b[f] - a[f]).slice(0, 15).map((h, i) => `${i + 1}. ${h.nome}: ${h[f]}`);
  return JSON.stringify({
    rankingsDeTodasAsTemporadas: {
      gols: top('G'),
      assistencias: top('A'),
      participacoesEmGol: top('GA'),
      jogos: top('J'),
      notaMediaMinimo5Jogos: top('nota', all.filter((h) => h.J >= 5 && h.nota != null)),
    },
    totaisPorJogador: all,
    clube: S.club,
    temporadaAtual: S.cur,
    temporadas: S.order.map((sn) => {
      const d = S.data[sn],
        tot = { j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 },
        name = (k) => (d.p.find((p) => String(p.k) === String(k)) || {}).n || '?';
      const partidas = d.m.map((m) => {
        const gp = +m.gp || 0,
          gc = +m.gc || 0;
        tot.j++;
        tot[gp > gc ? 'v' : gp < gc ? 'd' : 'e']++;
        tot.gp += gp;
        tot.gc += gc;
        const gols = Object.entries(m.pl || {})
          .filter(([, x]) => +x.g || +x.a)
          .map(([k, x]) => `${name(k)} ${+x.g || 0}G ${+x.a || 0}A`);
        return [m.date || m.d || '', m.c, m.adv, m.loc, gp + 'x' + gc, gols.join(', ')];
      });
      return {
        temporada: sn,
        totaisDasPartidasRegistradas: tot,
        partidas,
        jogadores: d.p.map((p) => {
          const t = stats(p, d);
          return { nome: p.n, pos: p.pos, ovr: p.ovr, idade: p.age, J: t.j, G: t.g, A: t.a, nota: t.n && +(+t.n).toFixed(2) };
        }),
        campeonatos: d.res,
        premios: d.aw,
        transferencias: d.t,
      };
    }),
  });
}
// Responde no próprio app só perguntas diretas; qualquer filtro ou pergunta aberta vai ao Gemini.
function aiLocal(q) {
  const t = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[?!.]+$/, '').trim();
  const data = JSON.parse(aiData()),
    r = data.rankingsDeTodasAsTemporadas;
  const tipos = [
    [/^(quem e o |qual o )?(maior )?artilheiro$|^quem (fez|marcou|tem) mais gols$/, 'gols', 'Artilheiros'],
    [/^(quem (deu|tem) )?(mais )?assistencias$|^maior assistente$/, 'assistencias', 'Assistências'],
    [/^(quem (tem|fez) )?mais jogos$/, 'jogos', 'Mais jogos'],
    [/^(quem tem a )?melhor (nota|media)$/, 'notaMediaMinimo5Jogos', 'Melhores notas (mín. 5 jogos)'],
  ];
  const tipo = tipos.find(([re]) => re.test(t));
  if (tipo) return r[tipo[1]].length ? `**${tipo[2]} (todas as temporadas)**\n${r[tipo[1]].slice(0, 5).join('\n')}` : 'Ainda não há dados suficientes.';
  const c = t.match(/^(?:como (?:fui|foi|me sai) |jogos |retrospecto )?contra (?:o |a )?(.+)$/);
  if (!c) return null;
  const jogos = data.temporadas.flatMap((s) => s.partidas.filter((p) => norm(p[2] || '') === norm(c[1])).map((p) => [s.temporada, ...p]));
  if (!jogos.length) return null;
  const n = { v: 0, e: 0, d: 0 };
  jogos.forEach((j) => {
    const [a, b] = j[5].split('x').map(Number);
    n[a > b ? 'v' : a < b ? 'd' : 'e']++;
  });
  return `**Contra ${jogos[0][3]}:** ${jogos.length} jogos, ${n.v}V ${n.e}E ${n.d}D\n${jogos.map((j) => `${j[0]} · ${j[2] || ''} · ${j[5]}`).join('\n')}`;
}
function aiDraw() {
  let m = document.getElementById('aim');
  const typed = (document.getElementById('ai-q') || {}).value || '';
  if (!m) {
    m = document.createElement('div');
    m.id = 'aim';
    document.body.appendChild(m);
  }
  // Escapa primeiro; só depois transforma **negrito**, títulos e listas do Gemini.
  const fmt = (t) =>
    esc(t)
      .replace(/^#{1,4} (.*)$/gm, '<b>$1</b>')
      .replace(/^\s*[*-] +/gm, '• ')
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const msgs = AIH.map((x) => `<div class="ai-msg${x.role === 'user' ? ' me' : ''}">${fmt(x.text)}${x.src ? `<br><small>· ${x.src}</small>` : ''}</div>`).join('');
  const sugs = ['Maior artilheiro', 'Quem deu mais assistências?', 'Como foi a última temporada?']
    .map((q) => `<button type="button" class="chip2" data-action="ai" data-op="sug">${q}</button>`)
    .join('');
  m.innerHTML = `<div class="lp-c"><div class="lp-h"><b>💬 Assistente</b><span><button type="button" data-action="ai" data-op="clear" aria-label="Limpar conversa">🗑</button><button type="button" data-action="ai" data-op="close" aria-label="Fechar">✕</button></span></div><div class="ai-log" aria-live="polite">${msgs || '<p class="sub">Pergunte sobre esta carreira.</p>' + sugs}${AIBUSY ? '<p class="sub">Analisando…</p>' : ''}</div><form data-action="ai" data-op="send"><input id="ai-q" autocomplete="off" maxlength="500" placeholder="Pergunte algo…" aria-label="Pergunta"><button type="submit" aria-label="Enviar" ${AIBUSY ? 'disabled' : ''}>➤</button></form></div>`;
  document.getElementById('ai-q').value = typed;
  const log = m.querySelector('.ai-log'),
    last = log.querySelector('.ai-msg:last-of-type');
  // Resposta longa começa a ser lida do início.
  log.scrollTop = !AIBUSY && last ? last.offsetTop - log.offsetTop : log.scrollHeight;
}
async function aiAct(op, sbm, el) {
  if (op === 'sug') {
    document.getElementById('ai-q').value = el.textContent;
    op = 'send';
    sbm = true;
  }
  const open = document.getElementById('aim');
  if (op === 'min' || (op === 'open' && aiMin())) {
    try {
      localStorage.setItem('ai-min', aiMin() ? '' : '1');
    } catch (e) {}
    if (op === 'min') {
      if (open) open.remove();
      return render();
    }
    fabSync();
  }
  if (op === 'close' || (op === 'open' && open)) {
    if (open) open.remove();
  } else if (op === 'clear') {
    AIH = [];
    aiDraw();
  } else if (op === 'key' || op === 'del') {
    const v = op === 'del' ? '' : document.getElementById('ai-key').value.trim();
    if (op === 'key' && !v) return;
    try {
      localStorage.setItem(AI_KEY, v);
    } catch (e) {}
    render();
  } else {
    if (AIC !== IX.cur) {
      AIH = [];
      AIC = IX.cur;
    }
    if (op === 'open') return aiDraw();
    const q = sbm && document.getElementById('ai-q').value.trim();
    if (!q || AIBUSY) return;
    document.getElementById('ai-q').value = '';
    AIH.push({ role: 'user', text: q });
    const local = aiLocal(q);
    if (local) {
      AIH.push({ role: 'model', text: local, src: 'app' });
      return aiDraw();
    }
    if (!aiKey()) {
      AIH.push({ role: 'model', text: 'Falta a chave. Vá em Configurações > Assistente.' });
      return aiDraw();
    }
    AIBUSY = true;
    aiDraw();
    const career = IX.cur;
    let text = '';
    try {
      const system = 'Você é o assistente de um modo carreira de futebol. Responda em português, curto, só com base nos DADOS. Para artilheiro, assistências, jogos e notas, copie os valores de rankingsDeTodasAsTemporadas e totaisPorJogador, sem somar de novo. Se duvidarem da resposta, confira os DADOS e só mude se eles mostrarem erro. Se não houver a informação, diga. Partidas: [data, competição, adversário, local, placar meu time x adversário, gols e assistências]. DADOS: ' + aiData();
      const contents = AIH.slice(-7).map((x) => ({ role: x.role, parts: [{ text: x.text }] }));
      let r;
      // Tenta o modelo mais forte; se falhar (limite ou indisponível), usa o mais leve.
      for (const [i, model] of AI_MODELS.entries()) {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': aiKey() },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: system }] },
            contents,
            generationConfig: i ? undefined : { thinkingConfig: { thinkingLevel: 'low' } },
          }),
        });
        if (r.ok || r.status === 403) break;
      }
      if (!r.ok)
        throw new Error(r.status === 429 ? 'Limite gratuito atingido. Tente mais tarde.' : r.status === 400 || r.status === 403 ? 'O Gemini recusou o pedido. Confira a chave.' : 'Erro do Gemini (' + r.status + ').');
      const j = await r.json();
      text = ((j.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('') || 'Sem resposta. Reformule a pergunta.');
    } catch (e) {
      text = e instanceof TypeError ? 'Sem conexão com o Gemini.' : e.message;
    }
    AIBUSY = false;
    if (career !== IX.cur) return;
    AIH.push({ role: 'model', text, src: 'Gemini' });
    if (document.getElementById('aim')) aiDraw();
  }
}

function matchBox() {
  return `<details class="bkd" open><summary>⚽ Partidas</summary><label class="chk sw"><input type="checkbox" ${lineupOn() ? 'checked' : ''} data-action="ev" data-ev-change="e73"><span>Registrar atuações por partida (gols, assistências, cartões e notas)</span></label><label class="chk sw"><input type="checkbox" ${IX.noLnRemind ? '' : 'checked'} data-action="ev" data-ev-change="e74"><span>Lembrar de revisar a escalação ao registrar uma partida</span></label><p class="sub">Desligado: a partida guarda só campeonato, fase, mando, adversário, placar e pênaltis. Jogos, gols, assistências, cartões e nota passam a ser digitados direto na tabela do Elenco, no fim da temporada. As atuações já registradas continuam somando, mesmo se você desligar esta opção. Evite lançar novamente esses mesmos números como estatísticas acumuladas.</p>${fabOpt()}</details>`;
}

const norm = (s) =>
  String(s == null ? '' : s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
// Cadastro global de clubes: compartilhado por todas as carreiras neste navegador.

// --- GERENCIADOR DE IMAGENS EM INDEXEDDB (Elimina o limite de 5MB do localStorage) ---
const IDB_MEDIA_NAME = 'diario-media-v1';
const IDB_MEDIA_STORE = 'images';
let idbMediaConn = null;

function getIdbMedia() {
  if (idbMediaConn) return Promise.resolve(idbMediaConn);
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.indexedDB) return resolve(null);
    try {
      const req = indexedDB.open(IDB_MEDIA_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_MEDIA_STORE)) {
          db.createObjectStore(IDB_MEDIA_STORE);
        }
      };
      req.onsuccess = () => {
        idbMediaConn = req.result;
        resolve(idbMediaConn);
      };
      req.onerror = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });
}

async function idbPutImg(key, val) {
  const db = await getIdbMedia();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_MEDIA_STORE, 'readwrite');
      tx.objectStore(IDB_MEDIA_STORE).put(val, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (e) {
      resolve(false);
    }
  });
}

async function idbDelPrefix(prefix) {
  const db = await getIdbMedia();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_MEDIA_STORE, 'readwrite');
      tx.objectStore(IDB_MEDIA_STORE).delete(IDBKeyRange.bound(prefix, prefix + '\uffff'));
      tx.oncomplete = () => resolve(true);
      tx.onerror = tx.onabort = () => resolve(false);
    } catch (e) {
      resolve(false);
    }
  });
}
async function idbDelImg(key) {
  const db = await getIdbMedia();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_MEDIA_STORE, 'readwrite');
      tx.objectStore(IDB_MEDIA_STORE).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (e) {
      resolve(false);
    }
  });
}

async function idbGetAllImgs() {
  const db = await getIdbMedia();
  if (!db) return {};
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_MEDIA_STORE, 'readonly');
      const store = tx.objectStore(IDB_MEDIA_STORE);
      const res = {};
      const req = store.openCursor();
      req.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          res[cursor.key] = cursor.value;
          cursor.continue();
        } else {
          resolve(res);
        }
      };
      req.onerror = () => resolve(res);
    } catch (e) {
      resolve({});
    }
  });
}

// Armazenamento em memória de imagens por carreira
const CAREER_IMGS = {};

async function loadCareerImgs(cid) {
  if (CAREER_IMGS[cid]) return CAREER_IMGS[cid];
  CAREER_IMGS[cid] = {};
  const db = await getIdbMedia();
  if (!db) return CAREER_IMGS[cid];
  const all = await idbGetAllImgs();
  const prefix = 'c:' + cid + ':';
  for (const [k, v] of Object.entries(all)) {
    if (k.startsWith(prefix)) {
      CAREER_IMGS[cid][k.slice(prefix.length)] = v;
    }
  }
  return CAREER_IMGS[cid];
}

let mediaReadyPromise = null;
function waitMediaReady() {
  if (!mediaReadyPromise) mediaReadyPromise = initMediaStorageAndMigrate().catch(() => {});
  return mediaReadyPromise;
}
async function initMediaStorageAndMigrate() {
  try {
    const all = await idbGetAllImgs();
    let reRenderNeeded = false;

    // 1. Carregar escudos de clubes do IndexedDB
    CLUB_DB.images = CLUB_DB.images || {};
    for (const [k, v] of Object.entries(all)) {
      if (k.startsWith('club:')) {
        const cKey = k.slice(5);
        if (!CLUB_DB.images[cKey]) {
          CLUB_DB.images[cKey] = v;
          reRenderNeeded = true;
        }
      } else if (k.startsWith('c:' + IX.cur + ':')) {
        const sKey = k.slice(('c:' + IX.cur + ':').length);
        S.img = S.img || {};
        if (!S.img[sKey]) {
          S.img[sKey] = v;
          reRenderNeeded = true;
        }
      }
      if (k.startsWith('c:')) {
        // Imagens de TODAS as carreiras (inclusive a atual): ficam em memória para entrar no backup e na nuvem.
        const parts = k.split(':'),
          oc = parts[1],
          ok = parts.slice(2).join(':');
        if (oc && ok) {
          CAREER_IMGS[oc] = CAREER_IMGS[oc] || {};
          if (!CAREER_IMGS[oc][ok]) CAREER_IMGS[oc][ok] = v;
        }
      }
    }

    // 2. Migrar CLUB_DB antigo do localStorage para IndexedDB e liberar espaço
    const rawClub = localStorage.getItem(CLUB_DB_KEY);
    if (rawClub) {
      try {
        const pClub = JSON.parse(rawClub);
        if (pClub && pClub.images && Object.keys(pClub.images).length) {
          for (const [k, v] of Object.entries(pClub.images)) {
            if (typeof v === 'string' && v.startsWith('data:image/')) {
              CLUB_DB.images[k] = v;
              await idbPutImg('club:' + k, v);
            }
          }
          saveClubDb();
        }
      } catch (e) {}
    }

    // 3. Migrar imagens das carreiras antigas do localStorage para IndexedDB
    for (const c of IX.list || []) {
      const rawC = localStorage.getItem(keyOf(c.id));
      if (rawC) {
        try {
          const parsedC = JSON.parse(rawC);
          if (parsedC && parsedC.img && Object.keys(parsedC.img).length) {
            let hadImg = false;
            CAREER_IMGS[c.id] = CAREER_IMGS[c.id] || {};
            for (const [k, v] of Object.entries(parsedC.img)) {
              if (typeof v === 'string' && v.startsWith('data:image/')) {
                CAREER_IMGS[c.id][k] = v;
                if (c.id === IX.cur) {
                  S.img = S.img || {};
                  S.img[k] = v;
                }
                await idbPutImg('c:' + c.id + ':' + k, v);
                hadImg = true;
              }
            }
            if (hadImg) {
              parsedC.img = {};
              localStorage.setItem(keyOf(c.id), JSON.stringify(parsedC));
            }
          }
        } catch (e) {}
      }
    }

    if (reRenderNeeded && typeof render === 'function') {
      render();
    }
  } catch (e) {
    console.warn('Erro ao inicializar IndexedDB:', e);
  }
}

function databaseClubNames() {
  return [
    ...new Set(
      [
        ...TIMES,
        ...RANK_EXTRA_CLUBS,
        ...Object.keys(CLUB_BADGES),
        ...(CLUB_DB.clubs || []),
        ...(S.assetClubs || []),
      ].filter(Boolean),
    ),
  ].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
// Migra escudos personalizados antigos da carreira ativa para a base compartilhada.
if (S.img && typeof S.img === 'object') {
  let migratedClubImage = false;
  for (const [k, v] of Object.entries(S.img)) {
    if (k.startsWith('club:')) {
      if (typeof v === 'string' && v.startsWith('data:image/') && !CLUB_DB.images[k.slice(5)])
        CLUB_DB.images[k.slice(5)] = v;
      delete S.img[k];
      migratedClubImage = true;
    }
  }
  if (migratedClubImage) {
    saveClubDb();
    persist();
  }
}
function pkFilter(opts, q) {
  const n = norm(q.trim());
  if (!n) return { items: opts.slice(0, 150), exact: true, total: opts.length };
  const a = [],
    b = [];
  opts.forEach((o) => {
    const x = norm(o);
    if (x.startsWith(n)) a.push(o);
    else if (x.includes(n)) b.push(o);
  });
  const all = [...a, ...b];
  return { items: all.slice(0, 150), exact: opts.some((o) => norm(o) === n), total: all.length };
}
let PK = null;
function pkRecent(id, opts, name) {
  const ok = new Set(opts.map(norm)),
    seen = new Set([norm(S.club)]),
    out = [];
  const add = (v) => {
    v = String(v || '').trim();
    const k = norm(v);
    if (!k || seen.has(k) || !ok.has(k) || out.length >= 8) return;
    seen.add(k);
    out.push(v);
  };
  const ss = [...S.order].reverse(),
    rv = (a) => [...(a || [])].reverse();
  if (id === 'dl-times') {
    const fromM = () => ss.forEach((s) => rv(S.data[s].m).forEach((m) => add(m.adv))),
      fromT = () => ss.forEach((s) => rv(S.data[s].t).forEach((x) => add(x.cl)));
    if (name === 'adv') {
      fromM();
      fromT();
    } else {
      fromT();
      fromM();
    }
  } else if (id === 'dl-comps') ss.forEach((s) => rv(S.data[s].m).forEach((m) => add(m.c)));
  return out;
}
let PKY = 0,
  PKLK = false;
function pkLock(on) {
  const b = document.body;
  if (on && !PKLK) {
    PKLK = true;
    PKY = window.pageYOffset || 0;
    b.style.top = -PKY + 'px';
    b.classList.add('pk-lock');
  } else if (!on && PKLK) {
    PKLK = false;
    b.classList.remove('pk-lock');
    b.style.top = '';
    window.scrollTo(0, PKY);
  }
}
function pkFit() {
  const ov = document.getElementById('pkov'),
    vv = window.visualViewport;
  ov.style.height = (vv ? vv.height : window.innerHeight) + 'px';
  ov.style.top = (vv ? vv.offsetTop : 0) + 'px';
}
function pkOpen(inp) {
  const dl = document.getElementById(inp.dataset.pk);
  if (!dl) return;
  PK = { inp, opts: [...dl.querySelectorAll('option')].map((o) => o.value) };
  const lb = inp.closest('label'),
    t = lb
      ? [...lb.childNodes]
          .filter((n) => n.nodeType === 3)
          .map((n) => n.textContent)
          .join('')
          .trim()
      : '';
  document.getElementById('pkt').textContent = t || inp.getAttribute('aria-label') || 'Escolher';
  const q = document.getElementById('pkq');
  q.value = '';
  pkList('');
  pkLock(true);
  document.getElementById('pkov').style.display = 'flex';
  pkFit();
  try {
    q.focus({ preventScroll: true });
  } catch (x) {
    q.focus();
  }
  setTimeout(() => {
    if (PK) pkFit();
  }, 120);
  setTimeout(() => {
    if (PK) pkFit();
  }, 350);
}
function pkList(q) {
  if (!PK) return;
  const r = pkFilter(PK.opts, q),
    t = q.trim();
  const clr =
    !t && PK.inp.value ? '<button type="button" class="pki free" data-v="">✕ Limpar campo</button>' : '';
  const free =
    t && !r.exact
      ? `<button type="button" class="pki free" data-v="${esc(t)}">Usar “${esc(t)}”</button>`
      : '';
  const btn = (o) => `<button type="button" class="pki" data-v="${esc(o)}">${esc(o)}</button>`,
    rc = !t ? pkRecent(PK.inp.dataset.pk, PK.opts, PK.inp.name) : [],
    rs = new Set(rc.map(norm));
  const body = rc.length
    ? '<p class="pkt">Recentes</p>' +
      rc.map(btn).join('') +
      '<p class="pkt">Todos</p>' +
      r.items
        .filter((o) => !rs.has(norm(o)))
        .map(btn)
        .join('')
    : r.items.map(btn).join('');
  document.getElementById('pkl').innerHTML =
    clr +
    free +
    body +
    (r.total > 150 ? `<p class="sub">Mostrando 150 de ${r.total}. Digite mais para filtrar.</p>` : '') +
    (!r.items.length && !free ? '<p class="sub">Nada encontrado.</p>' : '');
}
function pkClick(e) {
  const b = e.target.closest('.pki');
  if (b) pkPick(b.dataset.v);
}
function pkPick(v) {
  const i = PK && PK.inp;
  pkClose();
  if (!i) return;
  i.value = v;
  i.dispatchEvent(new Event('input', { bubbles: true }));
  i.dispatchEvent(new Event('change', { bubbles: true }));
}
function pkClose() {
  document.getElementById('pkov').style.display = 'none';
  PK = null;
  pkLock(false);
}
function pkKey(e) {
  if (e.key === 'Escape') {
    pkClose();
    return;
  }
  if (e.key === 'Enter') {
    e.preventDefault();
    const b = document.querySelector('#pkl .pki:not(.free)') || document.querySelector('#pkl .pki');
    if (b) pkPick(b.dataset.v);
  }
}
function armPickers() {
  document.querySelectorAll('input[list]').forEach((i) => {
    i.dataset.pk = i.getAttribute('list');
    i.removeAttribute('list');
    i.readOnly = true;
    i.setAttribute('inputmode', 'none');
    i.classList.add('pk');
    if (/Digite e escolha/.test(i.placeholder)) i.placeholder = 'Toque para buscar';
  });
}
document.body.insertAdjacentHTML(
  'beforeend',
  '<div id="pkov" class="pkov" style="display:none" role="dialog" aria-modal="true"><div class="pkh"><input id="pkq" type="search" placeholder="Buscar…" autocomplete="off" data-action="ev" data-ev-input="e75" onkeydown="pkKey(event)"><button type="button" class="sm" data-action="run" data-on="click" data-fn="pkClose">Fechar</button></div><div id="pkt" class="pkt"></div><div id="pkl" class="pkl" data-action="ev" data-ev-click="e76"></div></div>',
);
if (document.addEventListener) {
  document.addEventListener('click', (e) => {
    const i = e.target.closest && e.target.closest('input.pk');
    if (i) {
      e.preventDefault();
      i.blur();
      pkOpen(i);
    }
  });
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (e.key === 'Enter' && t.classList && t.classList.contains('pk')) {
      e.preventDefault();
      pkOpen(t);
    }
  });
}
if (typeof visualViewport !== 'undefined' && visualViewport) {
  visualViewport.addEventListener('resize', () => {
    if (PK) pkFit();
  });
  visualViewport.addEventListener('scroll', () => {
    if (PK) pkFit();
  });
}

const CLUB_BADGES = {
  Arsenal: 'ars.png',
  'Aston Villa': 'avl.png',
  Brentford: 'bre.png',
  Brighton: 'bha.png',
  Burnley: 'bur.png',
  Chelsea: 'che.png',
  'Crystal Palace': 'cry.png',
  Everton: 'eve.png',
  'Leeds United': 'lee.png',
  'Leicester City': 'lei.png',
  Liverpool: 'liv.png',
  'Manchester City': 'mci.png',
  'Manchester United': 'mun.png',
  'Newcastle United': 'new.png',
  'Norwich City': 'nor.png',
  Southampton: 'sou.png',
  Tottenham: 'tot.png',
  Watford: 'wat.png',
  'West Ham': 'whu.png',
  Wolves: 'wol.png',
  Bournemouth: 'bou.png',
  Fulham: 'ful.png',
  'Huddersfield Town': 'hud.png',
  'Luton Town': 'lut.png',
  'Nottingham Forest': 'nfo.png',
  'Sheffield United': 'shu.png',
  Middlesbrough: 'mid.png',
  'Blackburn Rovers': 'bla.png',
  Millwall: 'mil.png',
  QPR: 'qpr.png',
  'Coventry City': 'cov.png',
  'Preston North End': 'pne.png',
};
const CLUB_ALIASES = {
  'Arsenal FC': 'Arsenal',
  'AFC Bournemouth': 'Bournemouth',
  'Brighton & Hove Albion': 'Brighton',
  'Manchester Utd': 'Manchester United',
  'Man United': 'Manchester United',
  'Man City': 'Manchester City',
  Newcastle: 'Newcastle United',
  "Nott'm Forest": 'Nottingham Forest',
  'Nottingham Forest FC': 'Nottingham Forest',
  'Wolverhampton Wanderers': 'Wolves',
  'West Ham United': 'West Ham',
  Leicester: 'Leicester City',
  Spurs: 'Tottenham',
  'Sheffield Utd': 'Sheffield United',
  Blackburn: 'Blackburn Rovers',
  Huddersfield: 'Huddersfield Town',
  'Middlesbrough FC': 'Middlesbrough',
  Preston: 'Preston North End',
};
function clubBadgeFile(name) {
  const raw = String(name || '').trim();
  if (!raw) return '';
  const alias = CLUB_ALIASES[raw] || raw;
  const direct = CLUB_BADGES[alias];
  if (direct) return direct;
  const n = norm(alias);
  const key = Object.keys(CLUB_BADGES).find((k) => norm(k) === n);
  return key ? CLUB_BADGES[key] : '';
}
function clubBadge(name, size = 28) {
  const key = 'club:' + norm(name),
    custom = (CLUB_DB.images && CLUB_DB.images[norm(name)]) || (S.img && S.img[key]);
  if (typeof custom === 'string' && custom.startsWith('data:image/'))
    return `<img class="mini-crest" src="${custom}" width="${size}" height="${size}" alt="Escudo personalizado de ${esc(name)}" style="width:${size}px;height:${size}px;object-fit:contain">`;
  const f = clubBadgeFile(name);
  return f
    ? `<img class="mini-crest" data-club="${esc(name)}" src="./assets/clubs/${f}" width="${size}" height="${size}" alt="Distintivo ilustrativo de ${esc(name)}" style="width:${size}px;height:${size}px;object-fit:contain" loading="lazy">`
    : '';
}
function clubAvatar(name, size = 56) {
  const badge = clubBadge(name, size);
  if (badge) return badge;
  const bg = okHex(S.cor1) ? S.cor1 : hueOf(name);
  return `<span class="avt" style="width:${size}px;height:${size}px;background:${bg};color:${txtOn(bg)}">${esc(initials(name))}</span>`;
}
function compLogo(name, sz = 24) {
  const k = 'comp:' + norm(name),
    v = S.img && S.img[k];
  if (typeof v === 'string' && v.startsWith('data:image/'))
    return `<img class="comp-logo" src="${v}" alt="Logo de ${esc(name)}" width="${sz}" height="${sz}" style="object-fit:contain;vertical-align:middle">`;
  const short = String(name || '')
    .replace(/\s*\(formato antigo\)/i, '')
    .split(/\s+/)
    .map((x) => x[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();
  return `<span class="comp-logo-fallback" role="img" aria-label="${esc(name)}" style="--logo-size:${sz}px">${esc(short || '🏆')}</span>`;
}
function trophyAssetFile(name) {
  const n = norm(name);
  if (n.includes('champions league')) return 'champions.png';
  if (n.includes('europa league')) return 'europa.png';
  if (n.includes('conference league')) return 'conference.png';
  if (n.includes('fa cup') || n.includes('copa do rei') || n.includes('copa del rey'))
    return n.includes('fa cup') ? 'fa-cup.png' : 'copa-del-rey.png';
  if (n.includes('efl cup') || n.includes('carabao')) return 'efl-cup.png';
  if (n.includes('libertadores')) return 'libertadores.png';
  if (n.includes('copa do brasil')) return 'copa-do-brasil.png';
  if (n.includes('supercopa') || n.includes('community shield') || n.includes('supertaça'))
    return 'supercup.png';
  if (
    n.includes('liga') ||
    n.includes('premier') ||
    n.includes('championship') ||
    n.includes('bundesliga') ||
    n.includes('serie a') ||
    n.includes('ligue 1')
  )
    return 'league.png';
  return 'generic.png';
}
const TSVG = (sz) =>
  `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" style="vertical-align:middle" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="#e0a800"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" fill="none" stroke="#e0a800" stroke-width="1.6"/><rect x="11" y="13" width="2" height="4" fill="#e0a800"/><rect x="8" y="17" width="8" height="3" rx="1" fill="#b8860b"/></svg>`;
const trophy = (c, sz) => {
  const k = 'trophy:' + norm(c),
    v = S.img && (S.img[k] || S.img[c]);
  return typeof v === 'string' && v.indexOf('data:image/') === 0
    ? `<img src="${v}" alt="Troféu personalizado de ${esc(c)}" width="${sz}" height="${sz}" style="object-fit:contain;vertical-align:middle">`
    : `<img data-troph="1" src="./assets/trophies/${trophyAssetFile(c)}" alt="Taça ilustrativa de ${esc(c)}" width="${sz}" height="${sz}" style="object-fit:contain;vertical-align:middle" loading="lazy">`;
};
function setImg(c, file) {
  if (!file) return;
  if (!file.type || !file.type.startsWith('image/')) {
    alert('Escolha um arquivo de imagem.');
    return;
  }
  const rd = new FileReader();
  rd.onerror = () => alert('Não foi possível ler essa imagem.');
  rd.onload = () => {
    const im = new Image();
    im.onerror = () => alert('O arquivo selecionado não é uma imagem válida.');
    im.onload = () => {
      const s = Math.min(1, 192 / Math.max(im.width, im.height)),
        cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(im.width * s));
      cv.height = Math.max(1, Math.round(im.height * s));
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      const data = cv.toDataURL('image/png');
      const keep = (ok) => {
        if (!ok)
          alert(
            'Não foi possível guardar essa imagem neste aparelho (o navegador bloqueou o armazenamento, comum no modo privado). Ela aparece agora, mas some quando você recarregar o app.',
          );
      };
      if (c.startsWith('club:')) {
        const nameKey = c.slice(5);
        CLUB_DB.images = CLUB_DB.images || {};
        CLUB_DB.images[nameKey] = data;
        idbPutImg('club:' + nameKey, data).then(keep);
        saveClubDb();
        save();
        render();
        return;
      }
      S.img = S.img || {};
      S.img[c] = data;
      CAREER_IMGS[IX.cur] = CAREER_IMGS[IX.cur] || {};
      CAREER_IMGS[IX.cur][c] = data;
      idbPutImg('c:' + IX.cur + ':' + c, data).then(keep);
      save();
      render();
    };
    im.src = rd.result;
  };
  rd.readAsDataURL(file);
}
function delImg(c) {
  if (c.startsWith('club:')) {
    const k = c.slice(5);
    if (CLUB_DB.images) delete CLUB_DB.images[k];
    idbDelImg('club:' + k);
    saveClubDb();
    render();
    return;
  }
  if (S.img) {
    delete S.img[c];
    if (CAREER_IMGS[IX.cur]) delete CAREER_IMGS[IX.cur][c];
    idbDelImg('c:' + IX.cur + ':' + c);
    save();
    render();
  }
}
function delTrophyImg(c) {
  const k1 = 'trophy:' + norm(c),
    k2 = c;
  if (S.img) {
    delete S.img[k1];
    delete S.img[k2];
    if (CAREER_IMGS[IX.cur]) {
      delete CAREER_IMGS[IX.cur][k1];
      delete CAREER_IMGS[IX.cur][k2];
    }
    idbDelImg('c:' + IX.cur + ':' + k1);
    idbDelImg('c:' + IX.cur + ':' + k2);
    save();
    render();
  }
}

const compNames = (d) => [...new Set([...d.m.map((x) => x.c).filter(Boolean), ...d.res.map((x) => x.c)])];
function vClose() {
  const d = D(),
    names = compNames(d),
    pl = d.p
      .filter((p) => !p.out || (p.out === 'empout' && p.emp))
      .sort((a, b) => posIx(a) - posIx(b) || (b.ov || 0) - (a.ov || 0)),
    nx = nextName();
  return `<h2>Fechar ${esc(S.cur)}</h2><p class="sub">Um passo só: resultados dos campeonatos, elenco da próxima temporada e abertura da nova temporada. Dá para desfazer logo depois.</p>
  <form class="fc" onsubmit="return closeSeason(this)">
   <h3>1. Resultados dos campeonatos</h3>
   ${
     names.length
       ? names
           .map((c, i) => {
             const x = d.res.find((y) => y.c === c);
             return `<label>${esc(c)}<input name="r_${i}" list="dl-res" autocomplete="off" placeholder="Toque para escolher (campeão, 3º lugar…)" value="${esc(x ? x.r : '')}" data-action="qualHint" data-c="${esc(c)}" data-t="qh_${i}"></label><p class="sub" id="qh_${i}" style="margin:0"></p>`;
           })
           .join('')
       : '<p class="sub">Nenhum campeonato nesta temporada.</p>'
   }
   <h3>2. Elenco da próxima temporada</h3>
   ${pl.length ? `<div class="scroll"><table class="tc"><thead><tr><th title="Continua no clube">Fica</th><th>Jogador</th><th>Idade</th><th>Overall</th></tr></thead><tbody>${pl.map((p) => `<tr><td><input type="checkbox" name="k_${p.k}" ${empStay(p) ? 'checked' : ''} aria-label="${esc(p.n)} continua no clube"></td><td>${posBadge(p.pos)} ${esc(p.n)}${p.emp ? `<div class="sub emp-l">${esc(empCloseNote(p))}</div>` : ''}</td><td><input class="ni" type="number" name="a_${p.k}" min="15" max="50" value="${p.id ? p.id + 1 : ''}"></td><td><input class="ni" type="number" name="o_${p.k}" min="1" max="99" value="${p.ov || ''}"></td></tr>`).join('')}</tbody></table></div><p class="sub">A idade já vem com +1. Atualize o overall como ficou no jogo e desmarque quem saiu do clube. As estatísticas da nova temporada começam zeradas. Jogadores que vieram emprestados e cujo empréstimo termina saem do elenco (a menos que você os compre antes); jogadores seus emprestados a outros clubes voltam quando o empréstimo acaba.</p>` : '<p class="sub">Elenco vazio.</p>'}
   <h3>3. Próxima temporada</h3>
   <label>Temporada<input name="s" type="number" inputmode="numeric" min="1000" max="9999" value="${sYr(nx) || ''}" required></label>
   <label class="chk sw"><input type="checkbox" name="cc" checked><span>Levar a lista de campeonatos (sem resultados)</span></label>
   <button class="btn">Fechar temporada e abrir a próxima</button></form>`;
}
function closeSeason(f) {
  const prevSeason = S.cur,
    o = Object.fromEntries(new FormData(f)),
    d = D(),
    n = sNorm(o.s);
  if (!n) {
    alert('Digite um ano com 4 dígitos.');
    return false;
  }
  if (n === S.cur) return false;
  mark('Temporada fechada');
  const names = compNames(d);
  names.forEach((c, i) => {
    const v = o['r_' + i];
    if (v === undefined) return;
    const x = d.res.find((y) => y.c === c);
    if (x) {
      x.r = v.trim();
      delete x.auto;
    } else d.res.push({ c, r: v.trim() });
    if (norm(v) === 'campeao') upsertChampion(S.cur, c, S.club);
    else
      d.champs = (d.champs || []).filter(
        (y) => !(norm(y.competition) === norm(c) && norm(y.club) === norm(S.club)),
      );
  });
  let x = S.data[n];
  if (!x) {
    x = ns();
    S.data[n] = x;
    S.order.push(n);
    S.order.sort();
  }
  d.p
    .filter((p) => !p.out || (p.out === 'empout' && p.emp))
    .forEach((p) => {
      if (o['k_' + p.k] === undefined || x.p.some((q) => q.k === p.k)) return;
      const { ovr, base, out, ent, emp, ...r } = p;
      if (emp) {
        const left = empLeft(p) - 12;
        if (left > 0) {
          r.emp = { ...emp, r: left };
          if (out === 'empout') r.out = 'empout';
        }
      }
      r.id = +o['a_' + p.k] || (p.id ? p.id + 1 : 0);
      r.ov = +o['o_' + p.k] || p.ov || 0;
      x.p.push(r);
    });
  (d.y || []).forEach((y) => {
    x.y = x.y || [];
    if (!x.y.some((q) => q.k === y.k)) x.y.push({ ...y, id: y.id ? y.id + 1 : 0 });
  });
  if (o.cc)
    names.forEach((c) => {
      if (!x.res.some((y) => y.c === c)) x.res.push({ c, r: '' });
    });
  S.cur = n;
  draft = {};
  editK = null;
  tab = 'home';
  save();
  render();
  setTimeout(() => showBalance(prevSeason), 250);
  return false;
}

const POSEN = {
  GOL: 'GK',
  ZAG: 'CB',
  LD: 'RB',
  LE: 'LB',
  ALD: 'RWB',
  ALE: 'LWB',
  VOL: 'CDM',
  MC: 'CM',
  MD: 'RM',
  ME: 'LM',
  MEI: 'CAM',
  PD: 'RW',
  PE: 'LW',
  SA: 'CF',
  CA: 'ST',
};
const NATD = {};
'Albânia|ALB|AL;Alemanha|GER|DE;Angola|ANG|AO;Arábia Saudita|KSA|SA;Argélia|ALG|DZ;Argentina|ARG|AR;Armênia|ARM|AM;Austrália|AUS|AU;Áustria|AUT|AT;Azerbaijão|AZE|AZ;Bélgica|BEL|BE;Benin|BEN|BJ;Bielorrússia|BLR|BY;Bolívia|BOL|BO;Bósnia e Herzegovina|BIH|BA;Brasil|BRA|BR;Bulgária|BUL|BG;Burkina Faso|BFA|BF;Cabo Verde|CPV|CV;Camarões|CMR|CM;Canadá|CAN|CA;Catar|QAT|QA;Cazaquistão|KAZ|KZ;Chile|CHI|CL;China|CHN|CN;Chipre|CYP|CY;Colômbia|COL|CO;Congo|CGO|CG;Coreia do Sul|KOR|KR;Costa do Marfim|CIV|CI;Costa Rica|CRC|CR;Croácia|CRO|HR;Curaçao|CUW|CW;Dinamarca|DEN|DK;Egito|EGY|EG;El Salvador|SLV|SV;Equador|ECU|EC;Escócia|SCO|gbsct;Eslováquia|SVK|SK;Eslovênia|SVN|SI;Espanha|ESP|ES;Estados Unidos|USA|US;Estônia|EST|EE;Filipinas|PHI|PH;Finlândia|FIN|FI;França|FRA|FR;Gabão|GAB|GA;Gana|GHA|GH;Geórgia|GEO|GE;Grécia|GRE|GR;Guatemala|GUA|GT;Guiné|GUI|GN;Guiné-Bissau|GNB|GW;Haiti|HAI|HT;Holanda|NED|NL;Honduras|HON|HN;Hungria|HUN|HU;Índia|IND|IN;Indonésia|IDN|ID;Inglaterra|ENG|gbeng;Irã|IRN|IR;Iraque|IRQ|IQ;Irlanda|IRL|IE;Irlanda do Norte|NIR|GB;Islândia|ISL|IS;Israel|ISR|IL;Itália|ITA|IT;Jamaica|JAM|JM;Japão|JPN|JP;Kosovo|KVX|XK;Letônia|LVA|LV;Lituânia|LTU|LT;Luxemburgo|LUX|LU;Macedônia do Norte|MKD|MK;Mali|MLI|ML;Marrocos|MAR|MA;México|MEX|MX;Moldávia|MDA|MD;Montenegro|MNE|ME;Nigéria|NGA|NG;Noruega|NOR|NO;Nova Zelândia|NZL|NZ;País de Gales|WAL|gbwls;Panamá|PAN|PA;Paraguai|PAR|PY;Peru|PER|PE;Polônia|POL|PL;Portugal|POR|PT;República Democrática do Congo|COD|CD;República Tcheca|CZE|CZ;Romênia|ROU|RO;Rússia|RUS|RU;Senegal|SEN|SN;Sérvia|SRB|RS;Suécia|SWE|SE;Suíça|SUI|CH;Suriname|SUR|SR;Tailândia|THA|TH;Trinidad e Tobago|TRI|TT;Tunísia|TUN|TN;Turquia|TUR|TR;Ucrânia|UKR|UA;Uruguai|URU|UY;Uzbequistão|UZB|UZ;Venezuela|VEN|VE;Vietnã|VIE|VN;Zâmbia|ZAM|ZM;Zimbábue|ZIM|ZW'
  .split(';')
  .forEach((s) => {
    const [n, c, i] = s.split('|');
    NATD[norm(n)] = { c, i };
  });
const flagOf = (i) =>
  !i
    ? ''
    : i.length === 2
      ? String.fromCodePoint(...[...i.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
      : String.fromCodePoint(0x1f3f4, ...[...i].map((c) => 0xe0000 + c.charCodeAt(0)), 0xe007f);
function natTag(n) {
  if (!n) return '';
  const x = NATD[norm(n)];
  return x ? flagOf(x.i) + ' ' + x.c : String(n).trim().slice(0, 3).toUpperCase();
}
const natSub = (h) => {
  const t = natTag(h.rows[h.rows.length - 1].p.nat);
  return t ? ' <span class="sub">' + esc(t) + '</span>' : '';
};

let FL = null;
function flashNow() {
  if (!FL) return;
  const f = FL;
  FL = null;
  try {
    const e = f();
    if (e && e.classList) {
      e.classList.add('flash');
      setTimeout(() => e.classList.remove('flash'), 950);
    }
  } catch (x) {}
}
if (document.addEventListener) {
  document.addEventListener('click', (e) => {
    const s = e.target.closest && e.target.closest('summary');
    if (!s) return;
    const dt = s.parentNode;
    if (dt && dt.tagName === 'DETAILS' && !dt.open) {
      dt.classList.add('anim');
      setTimeout(() => dt.classList.remove('anim'), 300);
    }
  });
}

const ACC0 = '#2f6f8f';
const ACCS = [
  ['Petróleo', '#2f6f8f'],
  ['Verde-musgo', '#4e7a63'],
  ['Índigo', '#4b5fa8'],
  ['Vinho', '#8a3f55'],
  ['Âmbar', '#a8741a'],
  ['Grafite', '#4b5563'],
  ['Roxo', '#6b4fa0'],
  ['Rosa antigo', '#a55a7a'],
];
function toHsl(hex) {
  const n = parseInt(hex.slice(1), 16),
    r = (n >> 16) / 255,
    g = ((n >> 8) & 255) / 255,
    b = (n & 255) / 255,
    mx = Math.max(r, g, b),
    mn = Math.min(r, g, b),
    l = (mx + mn) / 2;
  let hh = 0,
    s = 0;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    hh *= 60;
  }
  return [hh, s * 100, l * 100];
}
function fromHsl(hh, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + hh / 30) % 12,
    a = s * Math.min(l, 1 - l),
    f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const x = (v) =>
    Math.round(v * 255)
      .toString(16)
      .padStart(2, '0');
  return '#' + x(f(0)) + x(f(8)) + x(f(4));
}
let lastAcc = '';
function applyAcc() {
  const base = okHex(S.acc) ? S.acc : ACC0;
  if (base === lastAcc) return;
  if (!document.createElement || !document.head) return;
  lastAcc = base;
  const [hh, s, l] = toHsl(base),
    Lc = fromHsl(hh, s, Math.min(l, 46)),
    Dc = fromHsl(hh, Math.min(s, 70), Math.max(l, 64));
  let st = document.getElementById('accst');
  if (!st) {
    st = document.createElement('style');
    st.id = 'accst';
    document.head.appendChild(st);
  }
  st.textContent = `:root{--acc:${Lc};--onacc:${txtOn(Lc)}}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--acc:${Dc};--onacc:${txtOn(Dc)}}}:root[data-theme="dark"]{--acc:${Dc};--onacc:${txtOn(Dc)}}`;
}
function setAcc(c) {
  if (okHex(c)) {
    S.acc = c;
    save();
    render();
  }
}

const initials = (n) =>
  (n || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
const hueOf = (n) => {
  let s = 0;
  for (const c of String(n)) s = (s * 31 + c.charCodeAt(0)) % 360;
  return `hsl(${s},38%,42%)`;
};
function avMe() {
  // O escudo cadastrado na base de clubes é a fonte principal também para o clube treinado.
  const fromDatabase = clubBadge(S.club, 56);
  if (fromDatabase) return fromDatabase;
  const im = S.img && S.img.__crest;
  if (typeof im === 'string' && im.indexOf('data:image/') === 0)
    return `<img src="${im}" alt="Escudo personalizado de ${esc(S.club)}" style="width:56px;height:56px;object-fit:contain">`;
  return clubAvatar(S.club, 56);
}
function updVsBase() {
  const f = document.getElementById('mf');
  if (!f || !f.elements.adv) return;
  const b = document.getElementById('vsav');
  if (!b) return;
  const n = (f.elements.adv.value || '').trim();
  if (n) {
    b.classList.remove('empty');
    b.style.background = 'transparent';
    b.innerHTML = clubAvatar(n, 56);
    const er = document.getElementById('vserr');
    if (er) er.textContent = '';
  } else {
    b.classList.add('empty');
    b.style.background = '';
    b.textContent = '+';
  }
}
function updVs() {
  updVsBase();
  updFav();
}
function pickAdv() {
  const i = document.querySelector('#mf input[name=adv]');
  if (i) pkOpen(i);
}
function swapSides() {
  const f = document.getElementById('mf');
  if (!f) return;
  const a = f.elements.away,
    v = f.querySelector('.vs'),
    l = f.elements.sl,
    r = f.elements.sr;
  a.value = a.value === '1' ? '0' : '1';
  if (v) v.classList.toggle('away', a.value === '1');
  const t = l.value;
  l.value = r.value;
  r.value = t;
}

const ek = (c) => encodeURIComponent(c).replace(/'/g, '%27');
function addComp(f) {
  const c = new FormData(f).get('c').trim();
  if (c && !D().res.some((y) => y.c === c)) {
    D().res.push({ c, r: '' });
    save();
  }
  render();
  return false;
}
function delComp(c) {
  const d = D();
  if (d.m.some((m) => m.c === c)) return;
  mark('Campeonato removido');
  d.res = d.res.filter((y) => y.c !== c);
  save();
  render();
}
function seasonBounds(season) {
  const q = String(season || '').trim(),
    br = q.match(/^(\d{4})$/);
  if (br) {
    const y = +br[1];
    return { min: y + '-01-01', max: y + '-12-31', start: '01/01/' + y, end: '31/12/' + y };
  }
  const m = q.match(/^(\d{4})\/\d{2}$/);
  if (!m) return { min: '', max: '', start: '', end: '' };
  const y = +m[1],
    end = y + 1;
  return { min: `${y}-07-01`, max: `${end}-06-30`, start: `01/07/${y}`, end: `30/06/${end}` };
}
function validMatchDate(value, season) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return false;
  const dt = new Date(value + 'T12:00:00Z');
  if (isNaN(dt) || dt.toISOString().slice(0, 10) !== value) return false;
  const b = seasonBounds(season);
  return !b.min || (value >= b.min && value <= b.max);
}
function defaultMatchDate(season) {
  const b = seasonBounds(season);
  if (!b.min) return '';
  const dates = (S.data[season]?.m || [])
    .map((m) => m.date)
    .filter((d) => validMatchDate(d, season))
    .sort();
  if (dates.length) {
    const last = dates[dates.length - 1],
      next = new Date(`${last}T12:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 7);
    const candidate = next.toISOString().slice(0, 10);
    return candidate <= b.max ? candidate : last;
  }
  const now = new Date(),
    todayDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return todayDate >= b.min && todayDate <= b.max ? todayDate : b.min;
}
function formatMatchDate(value, locale = 'pt-BR', style = 'short') {
  const m = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  return new Date(+m[1], +m[2] - 1, +m[3], 12).toLocaleDateString(
    locale,
    style === 'long'
      ? { day: 'numeric', month: 'long', year: 'numeric' }
      : { day: '2-digit', month: 'short', year: 'numeric' },
  );
}
// Resumo da partida: placar (toque para minimizar), quem participou dos gols e os demais jogadores com notas; a canetinha abre a edição.
const fabOpt = () =>
  `<p class="sub">Botão rápido “＋ Partida” nas outras abas</p><div class="chips">${[
    [1, 'Ligado'],
    [0, 'Desligado'],
  ]
    .map(
      ([v, l]) =>
        `<button type="button" class="chip2${
          (() => {
            try {
              return (localStorage.getItem('fab') !== '0') === !!v;
            } catch (e) {
              return !!v;
            }
          })()
            ? ' on'
            : ''
        }" data-action="fabSet" data-v="${v}">${l}</button>`,
    )
    .join('')}</div>`;
const rsOpen = (i) => openM === i || (RSM[i] !== undefined ? RSM[i] : i === D().m.length - 1);
function rsum(x, i) {
  const d = D(),
    pl = x.pl || {},
    bn = (x.bn || []).map(String),
    pp = (k) => d.p.find((q) => String(q.k) === String(k)) || {};
  const rows = Object.keys(pl)
      .filter((k) => pp(k).n)
      .map((k) => ({
        k,
        n: pp(k).n,
        pos: pp(k).pos || '',
        nt: +pl[k].n || 0,
        g: +pl[k].g || 0,
        a: +pl[k].a || 0,
      })),
    ben = bn.filter((k) => !pl[k] && pp(k).n);
  if (!rows.length && !ben.length) return '';
  const best = rows.reduce((a, r) => (r.nt > (a ? a.nt : 0) ? r : a), null),
    cor = (n) => (n >= 7.5 ? '#58d27a' : n >= 6.5 ? '#d9d44a' : n >= 6 ? '#f29a3a' : '#ee5a5a'),
    f = (n) => (n ? n.toFixed(1).replace('.', ',') : '–'),
    fnt = "font-family:'Barlow Condensed',sans-serif;";
  const bg = (t) =>
    `<span style="${fnt}font-weight:600;font-size:13px;background:rgba(128,128,128,.22);border-radius:4px;padding:1px 6px">${t}</span>`;
  const card = (r) =>
    `<div style="display:flex;gap:10px;align-items:center;padding:10px 12px;border:1px solid rgba(128,128,128,.35);border-left:4px solid #e8b44c;border-radius:12px;background:rgba(128,128,128,.1)"><span style="flex:none;width:44px;height:44px;border-radius:50%;border:3px solid ${cor(r.nt)};color:${cor(r.nt)};display:grid;place-items:center;${fnt}font-weight:700;font-size:16px">${f(r.nt)}</span><div><div style="${fnt}font-weight:700;font-size:17px;line-height:1.1">${esc(r.n)}</div><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px">${r.g ? bg('⚽ ' + r.g + (r.g === 1 ? ' gol' : ' gols')) : ''}${r.a ? bg('🅰️ ' + r.a + (r.a === 1 ? ' assistência' : ' assistências')) : ''}</div></div></div>`;
  const row = (r) =>
    `<li style="display:grid;grid-template-columns:38px 1fr auto;gap:8px;align-items:center"><span style="${fnt}opacity:.6;font-weight:600;font-size:13px">${esc(r.pos)}</span><span>${esc(r.n)}${best && r === best && best.nt ? ' <b style="color:#58d27a">★ melhor em campo</b>' : ''}</span><b style="${fnt}font-size:17px;color:${cor(r.nt)}">${f(r.nt)}</b></li>`;
  const part = rows.filter((r) => r.g || r.a).sort((a, b) => b.g * 2 + b.a - (a.g * 2 + a.a) || b.nt - a.nt),
    rest = rows.filter((r) => !(r.g || r.a)).sort((a, b) => b.nt - a.nt);
  const gs = rows.reduce((a, r) => a + r.g, 0),
    pb = (fl, dl, t) =>
      `<button type="button" class="sm" data-action="rsPlacar" data-i="${i}" data-f="${fl}" data-d="${dl}" aria-label="${dl < 0 ? 'Diminuir' : 'Aumentar'} ${fl === 'gp' ? 'gols pró' : 'gols contra'}">${t}</button>`,
    sc = (fl) => `${pb(fl, -1, '−')} <b>${+x[fl] || 0}</b> ${pb(fl, 1, '+')}`;
  const plc = `<p class="sub" style="margin:6px 2px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">Corrigir placar: pró ${sc('gp')} contra ${sc('gc')} · ${gs === (+x.gp || 0) ? '✅' : '⚠️'} gols dos jogadores: ${gs} de ${+x.gp || 0}</p>`;
  if (openM === i) {
    const stp = (r, fl, t) =>
      `<span style="display:inline-flex;gap:5px;align-items:center">${t} <button type="button" class="sm" data-action="rsStep" data-i="${i}" data-k="${r.k}" data-f="${fl}" data-d="-1" aria-label="Diminuir ${t}">−</button><b style="${fnt}font-size:16px;min-width:26px;text-align:center;${fl === 'n' ? 'color:' + cor(r.nt) : ''}">${fl === 'n' ? f(r.nt) : r[fl]}</b><button type="button" class="sm" data-action="rsStep" data-i="${i}" data-k="${r.k}" data-f="${fl}" data-d="1" aria-label="Aumentar ${t}">+</button></span>`;
    return `<div class="ed-box"><h3>Elenco da partida <button type="button" class="sm" data-action="rsEdit" data-i="${i}" aria-label="Concluir edição">✔</button></h3><ul class="bal-list">${rows.map((r) => `<li style="display:block"><div><b>${esc(r.n)}</b> <span class="sub">${esc(r.pos)}</span></div><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:4px">${stp(r, 'n', 'Nota')}${stp(r, 'g', 'Gols')}${stp(r, 'a', 'Assist.')}</div></li>`).join('')}${ben.map((k) => `<li style="opacity:.55"><span>${esc(pp(k).n)}</span> <span class="sub">No banco</span></li>`).join('')}</ul></div>${plc}`;
  }
  return `<div class="ed-box"><h3>Participaram dos gols</h3>${part.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">${part.map(card).join('')}</div>` : '<p class="sub">Nenhum gol ou assistência registrado.</p>'}</div><div class="ed-box"><h3>Demais jogadores <button type="button" class="sm" data-action="rsEdit" data-i="${i}" aria-label="Editar partida">✎</button></h3><ul class="bal-list">${rest.map(row).join('')}${ben.map((k) => `<li style="display:grid;grid-template-columns:38px 1fr auto;gap:8px;opacity:.55"><span style="${fnt}font-weight:600;font-size:13px">${esc(pp(k).pos || 'BAN')}</span><span>${esc(pp(k).n)}</span><span class="sub">No banco</span></li>`).join('')}</ul></div>${openM === i ? plc : ''}`;
}
function vPartidasBase() {
  const d = D(),
    comps = d.res.map((x) => x.c),
    lu = lineupOn(),
    bounds = seasonBounds(S.cur),
    nextMatchDate = defaultMatchDate(S.cur);
  let l = d.m.map((x, i) => [x, i]);
  if ((so.m || 'rec') === 'rec') l.reverse();
  const last = d.m.length ? d.m[d.m.length - 1].c : '';
  const rowF = ([x, i]) => {
    const r = x.gp > x.gc ? 'V' : x.gp < x.gc ? 'D' : 'E',
      pl = x.pl || {},
      n = Object.keys(pl).length,
      gs = Object.values(pl).reduce((a, v) => a + (+v.g || 0), 0);
    const away = x.loc === 'Fora',
      L = away ? x.adv : S.club,
      Rn = away ? S.club : x.adv,
      a = away ? x.gc : x.gp,
      b = away ? x.gp : x.gc;
    const meta = [
      x.date ? formatMatchDate(x.date) : '',
      x.ph,
      x.et ? 'prorrogação' : '',
      x.loc === 'Neutro' ? 'campo neutro' : '',
      x.pg != null && x.pc != null ? 'pênaltis ' + x.pg + '–' + x.pc : '',
    ]
      .filter(Boolean)
      .map(esc)
      .join(' · ');
    const op = rsOpen(i),
      rs = op ? rsum(x, i) : '';
    return `<div class="mrow m${r}" data-mi="${i}"><div class="sb" data-action="rsToggle" data-i="${i}" aria-expanded="${op}" style="cursor:pointer"><span class="t l${away ? '' : ' me'}">${clubBadge(L, 26)}<span class="team-name">${esc(L)}</span></span><span class="sc2"><b>${a}</b><i>×</i><b>${b}</b></span><span class="t r${away ? ' me' : ''}">${clubBadge(Rn, 26)}<span class="team-name">${esc(Rn)}</span></span></div>
    ${
      op
        ? `<div class="mm"><span class="rs ${r}">${r === 'V' ? 'Vitória' : r === 'D' ? 'Derrota' : 'Empate'}</span><span class="sub">${meta}</span><button class="x" aria-label="Apagar partida" data-action="ev" data-ev-click="e77" data-p0="${i}">✕</button></div>${rs}
    <details class="ed" ${openM === i ? 'open' : ''}><summary${rs ? ' hidden' : ''}>${lu ? `Editar partida e atuações (${n} jogadores)` : 'Editar partida'}</summary>${mEdit(x, i)}${lu ? `<p class="sub">Gols dos jogadores: ${gs} · placar: ${x.gp}</p>${lineupBox(i)}` : ''}</details>`
        : ''
    }</div>`;
  };
  const names = [...new Set([...comps, ...d.m.map((m) => m.c || '')])];
  const groups = names.map((c) => [c, l.filter(([x]) => (x.c || '') === c)]).filter(([c, ms]) => ms.length);
  const grp = ([c, ms]) => {
    const q = recM({ m: ms.map((z) => z[0]) }),
      k = ek(c);
    return `<details class="grp" ${fg[k] === true ? 'open' : ''} ontoggle="fg['${k}']=this.open"><summary>${c ? compLogo(c, 22) : ''} ${esc(fa(c || 'Sem competição'))} <span class="sub">${ms.length} J · ${q.v}V ${q.e}E ${q.l}D · ${q.gp}:${q.gc}</span></summary>${tieSec(c)}${ms.map(rowF).join('')}</details>`;
  };
  return `<h2>Partidas de ${esc(S.cur)}</h2>
  ${
    comps.length
      ? `<details class="add" ${fo.m || !d.m.length ? 'open' : ''} ontoggle="fo.m=this.open;if(this.open)lnRemind()"><summary>+ Registrar partida</summary>
  <form id="mf" class="mfm" onsubmit="return add('m',this,event)">${lnChips()}<label class="chk sw"><input type="checkbox" data-action="copyLn" ${IX.noCopyLn ? '' : 'checked'}><span>Copiar escalação</span></label>
   ${calChips()}<input type="hidden" name="away" value="0">
   <div class="mfsel">
    <label>Competição<select name="c" data-action="ev" data-ev-change="e78">${comps.map((c) => `<option ${c === last ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <label>Rodada / fase<select name="ph" data-action="ev" data-ev-change="e79"></select></label>
   </div>
    <div class="match-date-field"><label>Data da partida<input type="date" name="date" data-action="run" data-on="change" data-fn="calByDate" data-val="1" title="A data da partida aparece no jornal e acompanha o período da temporada." value="${nextMatchDate}" ${bounds.min ? `min="${bounds.min}" max="${bounds.max}"` : ''} required></label><small>${bounds.min ? `${bounds.start} – ${bounds.end}` : ''}</small></div><p id="dateErr" class="stage-error" role="alert"></p>
   <p class="rule" id="rl"></p><p id="stageErr" class="stage-error" role="alert"></p>${!lu ? '<p class="sub stage-error">Registro de atuações desligado: os jogadores, gols e assistências desta partida não serão calculados automaticamente. Ative em Configurações &gt; Partidas.</p>' : ''}
   <div class="vs" id="vsbox">
    <div class="tm" id="tmMe"><span class="lbl"></span><div class="av">${avMe()}</div><div class="nm">${esc(S.club)}</div></div>
    <div class="scs"><div class="sbx"><input class="scb" type="number" name="sl" value="0" min="0" inputmode="numeric" onfocus="this.select()" aria-label="Gols do time da esquerda"><span class="xx">×</span><input class="scb" type="number" name="sr" value="0" min="0" inputmode="numeric" onfocus="this.select()" aria-label="Gols do time da direita"></div><button type="button" class="swapb" data-action="run" data-on="click" data-fn="swapSides">${ico('transf')} Trocar</button></div>
    <div class="tm" id="tmOp"><span class="lbl"></span><button type="button" class="av avp empty" id="vsav" data-action="run" data-on="click" data-fn="pickAdv" aria-label="Selecionar adversário">+</button><input class="vsnm" name="adv" list="dl-times" autocomplete="off" placeholder="Selecionar" data-action="ev" data-ev-input="e80" data-ev-change="e80" aria-label="Adversário"></div>
   </div>
   <p class="rule err" id="vserr" role="alert"></p><details class="ini" id="duelo" hidden><summary>Retrospecto</summary><p class="rule" id="fav"></p><p class="rule" id="ret"></p><details class="ini" id="retg"><summary>Jogos</summary><ul class="bal-list" id="retl"></ul></details></details><label class="et-btn" style="display:none"><input type="checkbox" name="et" ${matchET ? 'checked' : ''} data-action="ev" data-ev-change="e81"><span>Prorrogação</span></label>
   <div class="fifa-drop" ondragover="event.preventDefault();this.classList.add('on')" ondragleave="this.classList.remove('on')" ondrop="event.preventDefault();this.classList.remove('on');fifaHandleFiles(event.dataTransfer.files)"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button type="button" class="chip2" data-action="run" data-on="click" data-fn="fifaCamOpen" onpointerenter="fifaWarmPool()" style="display:inline-flex;align-items:center;gap:6px">📹 Ler pela câmera</button><label class="chip2" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px">📷 Ler print do FIFA<input type="file" accept="image/*" hidden data-action="ev" data-ev-change="e82"></label><span class="sub">aponte a câmera (ao vivo, com botão de foto) ou envie/cole print (<b>Ctrl+V</b>)</span></div><div id="fifa-print-msg" class="sub" style="margin-top:4px"></div><details class="fifa-imp" style="margin-top:6px"><summary class="sub">📋 Colar dados do Claude</summary><textarea id="fifa-imp-txt" rows="5" placeholder='{"jogadores":[{"nome":"M. Dembélé","nota":7.6,"gols":1,"assistencias":0,"minutos":90}]}' style="width:100%;box-sizing:border-box;margin-top:4px"></textarea><button type="button" class="chip2" data-action="impAplicar">Importar</button></details><div id="fifa-print-miss"></div></div><details class="match-advanced"><summary>Detalhes opcionais: pênaltis e atuações</summary><div class="pens"><label class="pen">Pênaltis do seu time<input type="number" name="pg" min="0" inputmode="numeric"></label><label class="pen">Pênaltis do adversário<input type="number" name="pc" min="0" inputmode="numeric"></label></div>
   
   ${lu ? `<div class="lu"><h3>Quem atuou (opcional)</h3>${lineupBox('n')}</div>` : ''}</details>
   <div class="match-actions"><button class="btn" type="submit">Salvar partida</button><button class="sm" type="submit" name="after" value="again">Salvar e registrar outra</button></div></form></details>`
      : '<p class="empty">Adicione ao menos um campeonato acima para registrar partidas.</p>'
  }
  ${groups.length ? groups.map(grp).join('') : '<p class="empty">Nenhuma partida nesta temporada. Registre a primeira acima.</p>'}
    <details class="add" ${fo.pc || !comps.length ? 'open' : ''} ontoggle="fo.pc=this.open"><summary>🏆 Campeonatos da temporada (${comps.length})</summary>
   <div class="chips" style="margin:6px 0">${comps.map((c) => `<span class="chip3">${esc(c)}${d.m.some((m) => m.c === c) ? '' : ` <button type="button" class="x" aria-label="Remover ${esc(c)}" data-c="${esc(c)}" data-action="ev" data-ev-click="e83">✕</button>`}</span>`).join('')}</div>
   <form onsubmit="return addComp(this)"><label>Adicionar campeonato<input name="c" list="dl-comps" autocomplete="off" placeholder="Digite e escolha" required></label><button class="btn">Adicionar</button></form>
   <p class="sub">Só os campeonatos desta lista aparecem ao registrar partidas. Quem já tem partidas não pode ser removido.</p></details>`;
}

function compAuto(p, d) {
  const o = {};
  (d.m || []).forEach((m) => {
    const x = m.pl && m.pl[p.k];
    if (!x) return;
    const c = norm(jc(m.c || '')),
      e = o[c] || (o[c] = { j: 0, g: 0, a: 0, mn: 0, df: 0, ns: 0, nc: 0, mv: 0 });
    e.j++;
    e.g += +x.g || 0;
    e.a += +x.a || 0;
    e.mn += x.min != null && x.min !== '' ? +x.min || 90 : 90;
    e.df += +x.def || 0;
    if (x.n !== '' && x.n != null) {
      e.ns += +x.n;
      e.nc++;
    }
    if (mvpKeys(m).has(String(p.k))) e.mv++;
  });
  return o;
}
function pcDelta(p, d) {
  const pc = d.pc && d.pc[p.k],
    t = { j: 0, g: 0, a: 0, df: 0 };
  if (!pc) return t;
  const au = compAuto(p, d);
  Object.entries(pc).forEach(([c, v]) => {
    const q = au[c] || { j: 0, g: 0, a: 0 },
      u = v.d ? v : { j: (+v.j || 0) - q.j, g: (+v.g || 0) - q.g, a: (+v.a || 0) - q.a };
    t.j += Math.max(-q.j, +u.j || 0);
    t.g += Math.max(-q.g, +u.g || 0);
    t.a += Math.max(-q.a, +u.a || 0);
    t.df += Math.max(-(q.df || 0), +u.df || 0);
  });
  return t;
}
function auto(p, d = D()) {
  let j = 0,
    g = 0,
    a = 0,
    y = 0,
    r = 0,
    s = 0,
    c = 0,
    mn = 0,
    df = 0,
    mv = 0;
  d.m.forEach((m) => {
    const x = m.pl && m.pl[p.k];
    if (!x) return;
    j++;
    mn += x.min != null && x.min !== '' ? +x.min || 90 : 90;
    df += +x.def || 0;
    if (mvpKeys(m).has(String(p.k))) mv++;
    g += +x.g || 0;
    a += +x.a || 0;
    y += +x.y || 0;
    r += +x.r || 0;
    if (x.n !== '' && x.n != null) {
      s += +x.n;
      c++;
    }
  });
  const q = pcDelta(p, d);
  return {
    j: j + q.j,
    g: g + q.g,
    a: a + q.a,
    mn: mn + q.j * 90,
    df: Math.max(0, df + q.df),
    mv,
    y,
    r,
    n: c ? s / c : null,
    ns: s,
    nc: c,
  };
}
function stats(p, d = D()) {
  const a = auto(p, d),
    b = p.base || {};
  let n = a.n;
  if (b.n != null) {
    const w = Math.max(b.j || 0, 0) || 1;
    n = (a.ns + b.n * w) / (a.nc + w);
  }
  const z = (v) => Math.max(0, v);
  return {
    j: z(a.j + (b.j || 0)),
    g: z(a.g + (b.g || 0)),
    a: z(a.a + (b.a || 0)),
    y: z(a.y + (b.y || 0)),
    r: z(a.r + (b.r || 0)),
    mn: z(a.mn + (b.j || 0) * 90),
    df: z(a.df + (b.df || 0)),
    mv: a.mv,
    n,
    nt: n == null ? '–' : (+n).toFixed(1),
  };
}
function pe(i, f, v) {
  D().p[i][f] = v;
  save();
}
function ed(k) {
  editK = editK === k ? null : k;
  render();
}
const cloneSquad = (src) => S.data[src].p.map(carryPlayer).filter(Boolean);
function impSquad(f) {
  const s = f.elements.src.value;
  if (!s || !S.data[s]) return false;
  const items = cloneSquad(s).filter((p) => !D().p.some((x) => x.k === p.k));
  mark('Elenco importado da temporada ' + s);
  items.forEach((p) => D().p.push(p));
  (S.data[s].y || [])
    .filter((y) => !(D().y || []).some((x) => x.k === y.k))
    .forEach((y) => {
      D().y = D().y || [];
      D().y.push({ ...y, id: y.id ? y.id + 1 : 0 });
    });
  save();
  render();
  return false;
}
const FOOT = ['Direito', 'Esquerdo', 'Ambidestro'];
const TL = { compra: 'Compra de', venda: 'Venda para', empin: 'Empréstimo de', empout: 'Empréstimo para' };
// ===== Empréstimos =====
// p.emp = {t:'in'|'out', m:6|12|24 (meses), r:meses restantes no início da temporada, cl:clube, opt:0|1, ov:valor da opção (milhões), s:temporada}
const empDur = (m) =>
  +m === 6
    ? '6 meses'
    : +m === 12
      ? '1 ano'
      : +m === 18
        ? '1 ano e meio'
        : +m === 24
          ? '2 anos'
          : +m === 30
            ? '2 anos e meio'
            : (+m || 12) + ' meses';
const empLeft = (p) => {
  const e = p && p.emp;
  if (!e) return 0;
  const r = e.r != null ? +e.r : +e.m;
  return Number.isFinite(r) && r > 0 ? r : 12;
};
const empOpt = (e) => (e && e.opt ? 'opção de compra' + (+e.ov ? ' ' + fm(+e.ov) + ' M' : '') : '');
function empLine(p) {
  const e = p.emp;
  if (!e) return '';
  const l = empLeft(p),
    m = +e.m || l;
  const who = e.cl ? (e.t === 'out' ? ' a ' : ' por ') + e.cl : '';
  return ['Emprestado' + who, empDur(m) + (l < m ? ' (restam ' + empDur(l) + ')' : ''), empOpt(e)]
    .filter(Boolean)
    .join(' · ');
}
function empTr(t) {
  if (t.fromLoan) return ' · opção de compra exercida';
  const e = t.emp;
  if (!e) return '';
  return ' · ' + [empDur(e.m), empOpt(e)].filter(Boolean).join(' · ');
}
const empDurSel = (m, k) =>
  `<select data-action="ev" data-ev-change="e84" data-p0="${k}">${[6, 12, 24].map((x) => `<option value="${x}" ${+m === x ? 'selected' : ''}>${empDur(x)}</option>`).join('')}</select>`;
const loanFields = () =>
  `<label class="lf" style="display:none">Duração do empréstimo<select name="em"><option value="6">6 meses</option><option value="12" selected>1 ano</option><option value="24">2 anos</option></select></label><label class="lf" style="display:none">Janela<select name="jw"><option value="1">1ª janela</option><option value="2">2ª janela</option></select></label><label class="chk sw lf" style="display:none"><input type="checkbox" name="eopt" data-action="ev" data-ev-change="e85"><span>Tem opção de compra</span></label><label class="lfv" style="display:none">Valor da opção de compra (milhões)<input type="number" name="eov" step="any" min="0" inputmode="decimal"></label>`;
function updLoan(f) {
  if (!f) return;
  const el = f.elements;
  const on = el.sit ? !!el.sit.value : !!(el.tipo && ['empin', 'empout'].includes(el.tipo.value));
  f.querySelectorAll('.lf').forEach((l) => {
    l.style.display = on ? '' : 'none';
  });
  const op = el.eopt;
  f.querySelectorAll('.lfv').forEach((l) => {
    l.style.display = on && op && op.checked ? '' : 'none';
  });
}
function empMk(t, o, cl) {
  const m = +o.em || 12;
  const jw = +o.jw || 1;
  return {
    t,
    m,
    jw,
    r: m + (jw === 2 && m >= 12 ? 6 : 0),
    cl: (cl || '').trim(),
    opt: o.eopt ? 1 : 0,
    ov: o.eopt ? num(o.eov) || 0 : 0,
    s: S.cur,
  };
}
const empFind = (k) => D().p.find((x) => x.k === k);
function empSet(k, f, v) {
  const p = empFind(k);
  if (!p || !p.emp) return;
  p.emp[f] = v;
  if (f === 'm') p.emp.r = v + (p.emp.jw === 2 && v >= 12 ? 6 : 0);
  save();
  if (f === 'm' || f === 'opt') render();
}
function empMode(k, v) {
  const p = empFind(k);
  if (!p) return;
  if (v === 'in') p.emp = { t: 'in', m: 12, r: 12, cl: '', opt: 0, ov: 0, s: S.cur };
  else delete p.emp;
  save();
  render();
}
function empDeal(k, tipo) {
  const d = D(),
    p = empFind(k);
  if (!p || !p.emp) return;
  const inp = document.getElementById('empov-' + k),
    v = inp && inp.value !== '' ? num(inp.value) : +p.emp.ov || 0,
    prev = { ...p.emp },
    cl = p.emp.cl || '';
  mark(tipo === 'compra' ? 'Jogador comprado' : 'Jogador vendido');
  if (tipo === 'venda') p.out = 'venda';
  delete p.emp;
  const tr = {
    id: 't-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
    tipo,
    j: p.n,
    cl,
    v,
    pk: p.k,
    fromLoan: 1,
    prevEmp: prev,
  };
  d.t.push(tr);
  maybeTransferNews(S.cur, tr, p);
  save();
  render();
}
function empBack(k) {
  const p = empFind(k);
  if (!p || p.out !== 'empout') return;
  mark('Jogador voltou do empréstimo');
  delete p.out;
  delete p.emp;
  save();
  render();
}
function empEdit(p) {
  const k = p.k,
    e = p.emp;
  const base = `<label>Vínculo<select data-action="run" data-on="change" data-fn="empMode" data-n="${k}" data-val="1"><option value="" ${e ? '' : 'selected'}>Contrato com o meu clube</option><option value="in" ${e ? 'selected' : ''}>Emprestado ao meu clube</option></select></label>`;
  if (!e) return `<div class="ef lnbox">${base}</div>`;
  return `<div class="ef lnbox">${base}<label>Clube de origem<input value="${esc(e.cl || '')}" list="dl-times" autocomplete="off" data-action="ev" data-ev-change="e86" data-p0="${k}"></label><label>Duração${empDurSel(e.m, k)}</label><label>Janela<select data-action="empJan" data-k="${k}"><option value="1">1ª janela</option><option value="2" ${e.jw === 2 ? 'selected' : ''}>2ª janela</option></select></label><label class="chk sw"><input type="checkbox" ${e.opt ? 'checked' : ''} data-action="ev" data-ev-change="e87" data-p0="${k}"><span>Tem opção de compra</span></label>${e.opt ? `<label>Valor da compra (milhões)<input id="empov-${k}" type="number" step="any" min="0" inputmode="decimal" value="${e.ov || ''}" data-action="ev" data-ev-change="e88" data-p0="${k}"></label><button type="button" class="sm" data-action="ev" data-ev-click="e89" data-p0="${k}">Comprar jogador</button>` : ''}${e.t === 'in' ? `<button type="button" class="sm" data-action="devolver" data-k="${k}">Devolver ao clube</button>` : ''}</div>`;
}
function empOutBox(p) {
  const k = p.k,
    e = p.emp;
  return `<details class="ed"><summary>Empréstimo</summary><div class="ef"><label>Clube<input value="${esc(e.cl || '')}" list="dl-times" autocomplete="off" data-action="ev" data-ev-change="e86" data-p0="${k}"></label><label>Duração${empDurSel(e.m, k)}</label><label>Janela<select data-action="empJan" data-k="${k}"><option value="1">1ª janela</option><option value="2" ${e.jw === 2 ? 'selected' : ''}>2ª janela</option></select></label><label class="chk sw"><input type="checkbox" ${e.opt ? 'checked' : ''} data-action="ev" data-ev-change="e87" data-p0="${k}"><span>Tem opção de compra</span></label>${e.opt ? `<label>Valor da compra (milhões)<input id="empov-${k}" type="number" step="any" min="0" inputmode="decimal" value="${e.ov || ''}" data-action="ev" data-ev-change="e88" data-p0="${k}"></label><button type="button" class="sm" data-action="ev" data-ev-click="e90" data-p0="${k}">Clube comprou</button>` : ''}<button type="button" class="sm" data-action="run" data-on="click" data-fn="empBack" data-n="${k}">Voltou ao clube</button></div></details>`;
}
function carryPlayer(p) {
  const { ovr, base, out, ent, emp, ...r } = p;
  r.id = r.id ? r.id + 1 : 0;
  if (emp) {
    const left = empLeft(p) - 12;
    if (emp.t === 'in') {
      if (left <= 0) return null;
      r.emp = { ...emp, r: left };
      return r;
    }
    if (out === 'empout') {
      if (left > 0) {
        r.out = 'empout';
        r.emp = { ...emp, r: left };
      }
      return r;
    }
  }
  return out ? null : r;
}
const empStay = (p) => !(p.emp && p.emp.t === 'in' && empLeft(p) <= 12);
function empCloseNote(p) {
  const e = p.emp,
    left = empLeft(p) - 12,
    a = e.cl ? ' (' + e.cl + ')' : '';
  if (e.t === 'in')
    return left <= 0
      ? 'Empréstimo termina' + a + ': não fica. Para manter, compre antes (aba Elenco) ou marque Fica.'
      : 'Empréstimo continua' + a + ': restam ' + empDur(left);
  return left <= 0
    ? 'Emprestado' + (e.cl ? ' a ' + e.cl : '') + ': volta ao clube'
    : 'Emprestado' + (e.cl ? ' a ' + e.cl : '') + ': continua cedido (restam ' + empDur(left) + ')';
}

function ratingClass(n) {
  if (n == null || n === '' || !Number.isFinite(+n)) return 'r-none';
  const v = +n;
  if (v < 6) return 'r' + Math.max(0, Math.floor(v));
  if (v < 6.75) return 'r65';
  if (v < 7.75) return 'r7';
  if (v < 8.75) return 'r8';
  if (v < 9.75) return 'r9';
  return 'r10';
}
const ovClass = (n) => {
  const v = +n;
  return v > 0 ? (v < 60 ? 'ov1' : v < 70 ? 'ov2' : v < 80 ? 'ov3' : v < 90 ? 'ov4' : 'ov5') : '';
};

function pov(i, f, v) {
  const p = D().p[i],
    au = auto(p);
  p.base = p.base || {};
  if (f === 'n') {
    if (v === '') delete p.base.n;
    else {
      const w = Math.max(p.base.j || 0, 0) || 1;
      p.base.n = +((+v * (au.nc + w) - au.ns) / w).toFixed(2);
    }
  } else if (v === '') delete p.base[f];
  else {
    const df = +v - au[f];
    if (df) p.base[f] = df;
    else delete p.base[f];
  }
  save();
  render();
}
function vElenco() {
  if (sub.el === 'b') return `<h2>Elenco de ${esc(S.cur)}</h2>${elSubs()}` + vYouth();
  const tot = D().p.filter((p) => !p.out).length,
    sec = fsec.elenco || 'TODOS';
  let l = D()
    .p.map((p, i) => [p, i])
    .filter(([p]) => !p.out);
  const cnt = { n: l.length, GOL: 0, DEF: 0, MEI: 0, ATQ: 0 };
  l.forEach(([p]) => {
    const s = sectorOf(p.pos);
    if (cnt[s] != null) cnt[s]++;
  });
  if (sec !== 'TODOS') l = l.filter(([p]) => sectorOf(p.pos) === sec);
  const kf = {
    ovr: (p, s) => -(p.ov || 0),
    pos: (p, s) => posIx(p) * 1000 - (p.ov || 0),
    nome: (p, s) => p.n.toLowerCase(),
    nr: (p, s) => p.nr || 999,
    idade: (p, s) => -(p.id || 0),
    j: (p, s) => -s.j,
    g: (p, s) => -s.g,
    a: (p, s) => -s.a,
    pg: (p, s) => -(s.g + s.a),
    pgj: (p, s) => -(s.j ? (s.g + s.a) / s.j : 0),
    min: (p, s) => -s.mn,
    def: (p, s) => -s.df,
    p90: (p, s) => -p90(s),
    nota: (p, s) => -(s.n == null ? -1 : s.n),
  }[so.elenco || 'ovr'];
  l = l
    .map((x) => [...x, stats(x[0])])
    .sort((a, b) => {
      const x = kf(a[0], a[2]),
        y = kf(b[0], b[2]);
      return typeof x === 'string' ? x.localeCompare(y, 'pt-BR') : x - y;
    });
  const out = D().p.filter((p) => p.out);
  const srcs = S.order.filter((s) => s !== S.cur && S.data[s].p.some((p) => !p.out)).reverse();
  const LB = { j: 'Jogos', g: 'Gols', a: 'Assistências', y: 'Amarelos', r: 'Vermelhos', n: 'Nota' };
  const sx = [
    ['sj', 'Jogos'],
    ['sg', 'Gols'],
    ['sa', 'Assist.'],
    ['sy', 'Amarelos'],
    ['sr', 'Vermelhos'],
  ];
  return `<h2>Elenco de ${esc(S.cur)}</h2>${elSubs()}
  <details class="add" ${fo.p || !tot ? 'open' : ''} ontoggle="fo.p=this.open"><summary>+ Adicionar jogador</summary>
  <form onsubmit="return add('p',this)">
   <label>Nome<input name="n" required></label>
   <label>Número<input type="number" name="nr" min="1" max="99"></label>
   <label>Nacionalidade<input name="nat" list="dl-nat" autocomplete="off" placeholder="Digite e escolha"></label>
   <label>Posição<select name="pos">${posOpts(undefined, true)}</select></label>
   <label>Idade<input type="number" name="id" min="15" max="50"></label>
   <label>Overall<input type="number" name="ov" min="1" max="99"></label>
   
   <label>Pé<select name="foot">${FOOT.map((x) => `<option>${x}</option>`).join('')}</select></label>
   
   <label>Situação<select name="sit" data-action="ev" data-ev-change="e85"><option value="">Contrato com o meu clube</option><option value="in">Emprestado ao meu clube</option><option value="out">Meu jogador, emprestado a outro clube</option></select></label>
   <label class="lf" style="display:none">Clube do empréstimo<input name="ecl" list="dl-times" autocomplete="off" placeholder="Digite e escolha"></label>
   ${loanFields()}
   <details class="ini"><summary>Estatísticas já acumuladas (opcional)</summary><div class="ef">${sx.map(([n, t]) => `<label>${t}<input type="number" name="${n}" min="0"></label>`).join('')}<label>Nota média<input type="number" name="sn" min="0" max="10" step="0.1"></label></div><p class="sub">Para números de antes do app. As partidas registradas daqui para frente somam por cima.</p></details>
   <button class="btn">Adicionar jogador</button></form>${srcs.length ? `<form class="import-squad" onsubmit="return impSquad(this)"><label>Importar jogadores da temporada anterior<select name="src">${srcs.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join('')}</select></label><button class="sm">Importar jogadores</button></form>` : ''}</details>

  ${elTools(cnt, sec)}
  ${
    l.length
      ? `<div class="scroll"><table class="roster-table"><thead><tr><th>Jogador</th><th title="Nota média">Nota</th><th>Ovr</th><th title="Jogos">J</th><th title="Gols">G</th><th title="Assistências">A</th><th title="Participações em gol: gols + assistências">G+A</th><th title="Participações em gol por jogo">G+A/J</th><th title="Minutos">MIN</th><th title="Defesas">DEF</th><th title="Participações em gol por 90 minutos">G+A/90</th><th title="Amarelos">🟨</th><th title="Vermelhos">🟥</th><th></th></tr></thead><tbody>${l
          .map(([p, i]) => {
            const s = stats(p),
              o = editK === p.k,
              b = p.base || {};
            const ni = (f, x) =>
              `<td data-label="${LB[f]}"><input class="ni${(f === 'n' ? b.n != null : !!b[f]) ? ' ov' : ''}" type="number" min="0" ${f === 'n' ? 'step="0.1" max="10"' : ''} value="${x}" aria-label="${LB[f]} de ${esc(p.n)}" data-action="ev" data-ev-change="e91" data-p0="${f}" data-p1="${i}"></td>`;
            const ei = (f, lab, t, ex) =>
              `<label>${lab}<input type="${t}" ${ex || ''} value="${esc(p[f] || '')}" data-action="ev" data-ev-change="e92" data-p0="${f}" data-p1="${i}"></label>`;
            const info = [
              natTag(p.nat),
              p.id ? p.id + 'A' : '',
              p.foot ? { Direito: 'D', Esquerdo: 'E', Ambidestro: 'Amb' }[p.foot] || p.foot : '',
            ]
              .filter(Boolean)
              .join(' · ');
            return `<tr${lesAtual(p.k) ? ' style="opacity:.45"' : ''}><td data-label="Jogador" style="box-shadow:inset 4px 0 0 var(--s-${sectorOf(p.pos)})">${p.nr ? `<span class="nn">${p.nr}</span> ` : ''}${esc(p.n)}<button type="button" class="pf-btn" data-action="ev" data-ev-click="e93" data-p0="${p.k}" aria-label="Ver perfil">${PF_ICO}</button>${isCap(p) ? ' <span class="cap" title="Capitão">C</span>' : ''}${p.emp ? ` <span class="emp" title="${esc(empLine(p))}">EMP</span>` : ''}${s.mv ? ' <span class="mv" title="Melhor da partida">★' + s.mv + '</span>' : ''}<div class="sub">${posBadge(p.pos)} ${esc(info)}</div>${p.emp ? `<div class="sub emp-l">${esc(empLine(p))}</div>` : ''}</td><td data-label="Nota"><span class="rating ${ratingClass(s.n)}">${s.nt}</span></td><td data-label="Overall" class="${ovClass(p.ov)}">${p.ov || '–'}</td>${ni('j', s.j)}${ni('g', s.g)}${ni('a', s.a)}<td data-label="G+A">${s.g + s.a}</td><td data-label="G+A/J">${fm2(s.j ? (s.g + s.a) / s.j : 0)}</td><td data-label="MIN">${s.mn}</td><td data-label="DEF">${p.pos === 'GOL' ? s.df : '–'}</td><td data-label="G+A/90">${fm2(p90(s))}</td>${ni('y', s.y)}${ni('r', s.r)}<td data-label="Ações" class="act"><button class="sm" aria-label="Editar ${esc(p.n)}" data-action="run" data-on="click" data-fn="ed" data-n="${p.k}">${o ? 'Fechar' : '✎'}</button><button class="x" aria-label="Remover ${esc(p.n)}" data-action="ev" data-ev-click="e94" data-p0="${i}">✕</button></td></tr>${o ? `<tr class="er"><td colspan="14"><div class="ef">${ei('n', 'Nome', 'text')}${ei('nr', 'Número', 'number', 'min="1" max="99"')}${ei('nat', 'Nacionalidade', 'text', 'list="dl-nat" autocomplete="off"')}<label>Posição<select data-action="ev" data-ev-change="e95" data-p0="${i}">${posOpts(p.pos)}</select></label>${ei('id', 'Idade', 'number')}${ei('ov', 'Overall', 'number')}<label>Pé<select data-action="ev" data-ev-change="e96" data-p0="${i}">${FOOT.map((x) => `<option ${x === p.foot ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>${empEdit(p)}</td></tr>` : ''}`;
          })
          .join(
            '',
          )}</tbody></table></div><p class="sub">As notas seguem faixas de cor inspiradas no SofaScore. Os totais incluem atuações registradas nas partidas e os ajustes digitados aqui. Use os campos para corrigir diferenças ou incluir números anteriores ao app; apagar um campo remove apenas o ajuste.</p>`
      : `<p class="empty">${sec !== 'TODOS' ? 'Nenhum jogador neste setor.' : 'Elenco vazio nesta temporada.'}</p>`
  }
  ${
    out.length
      ? `<details class="ini" open><summary>Saíram do clube</summary>${out
          .map((p) => {
            const s = stats(p);
            return `<div class="row"><span></span><div>${esc(p.n)}<div class="sub">${p.out === 'venda' ? 'Vendido' : p.out === 'devolvido' ? 'Devolvido ao clube' : 'Cedido por empréstimo'} · ${s.j} jogos · ${s.g} gols · ${s.a} ass.</div>${p.out === 'empout' && p.emp ? `<div class="sub emp-l">${esc(empLine(p))}</div>${empOutBox(p)}` : ''}</div><span></span><span></span></div>`;
          })
          .join('')}<p class="sub">Para desfazer uma saída, apague a transferência na aba Transferências.</p></details>`
      : ''
  }`;
}

function updTr() {
  const f = document.getElementById('tf');
  if (!f) return;
  updLoan(f);
  const tr = f.elements.tipo.value === 'troca',
    inn = tr || ['compra', 'empin'].includes(f.elements.tipo.value);
  f.elements.dir.closest('label').style.display = tr ? '' : 'none';
  f.querySelectorAll('.in').forEach((l) => {
    l.style.display = inn ? '' : 'none';
    l.querySelectorAll('input,select').forEach((e) => (e.disabled = !inn));
  });
  f.querySelectorAll('.out').forEach((l) => {
    l.style.display = inn && !tr ? 'none' : '';
    l.querySelectorAll('input,select').forEach((e) => (e.disabled = inn && !tr));
  });
}
function ui() {
  updStage();
  updPen();
  updRet();
  updTr();
  updVs();
}
function delT(i) {
  mark('Transferência apagada');
  const d = D(),
    t = d.t[i];
  for (const t of d.t[i].sw ? d.t.filter((z) => z.sw === d.t[i].sw) : [d.t[i]]) {
    if (t.pk) {
      const x = d.p.findIndex((p) => p.k === t.pk);
      if (x >= 0) {
        const q = d.p[x];
        if (t.fromLoan) {
          if (t.prevEmp) q.emp = t.prevEmp;
          if (t.tipo === 'venda') q.out = 'empout';
        } else if (q.ent === t.tipo) d.p.splice(x, 1);
        else {
          delete q.out;
          if (t.tipo === 'empout') delete q.emp;
        }
      }
    }
    d.t.splice(d.t.indexOf(t), 1);
  }
  save();
  render();
}

function vTransfBase() {
  const tk = so.t || 'rec';
  let l = D().t.map((t, i) => [t, i]);
  if (tk === 'rec') l.reverse();
  else if (tk === 'valor') l.sort((a, b) => b[0].v - a[0].v);
  else if (tk === 'nome') l.sort((a, b) => a[0].j.localeCompare(b[0].j, 'pt-BR'));
  else if (tk === 'tipo') l.sort((a, b) => a[0].tipo.localeCompare(b[0].tipo));
  const act = D().p.filter((p) => !p.out);
  return `<h2>Transferências de ${esc(S.cur)}</h2>
  <p class="sub">${finLine()}</p>
  <details class="add" ${fo.t || !l.length ? 'open' : ''} ontoggle="fo.t=this.open"><summary>+ Registrar transferência</summary>
  <form id="tf" onsubmit="return add('t',this)">
   <label>Tipo<select name="tipo" data-action="run" data-on="change" data-fn="updTr">${Object.entries({
     compra: 'Compra',
     venda: 'Venda',
     empin: 'Empréstimo recebido',
     empout: 'Empréstimo cedido',
     troca: 'Troca de jogador',
   })
     .map(([k, v]) => `<option value="${k}">${v}</option>`)
     .join('')}</select></label>
   <label class="in">Jogador<input name="j" required></label>
   <label class="out">Jogador do elenco<select name="jk" required>${act.length ? act.map((p) => `<option value="${p.k}">${esc(p.n)} (${p.pos})</option>`).join('') : '<option value="">Elenco vazio</option>'}</select></label>
   <label>Clube<input name="cl" list="dl-times" autocomplete="off" placeholder="Digite e escolha"></label>
   <label>Valor da transferência (milhões)<input type="number" name="v" step="any" min="0" value="0" required></label>
   <label style="display:none">Dinheiro da troca<select name="dir"><option value="pag">Eu paguei</option><option value="rec">Eu recebi</option></select></label>
   <label class="in">Posição<select name="pos">${posOpts(undefined, true)}</select></label>
   <label class="in">Idade<input type="number" name="id" min="15" max="50"></label>
   <label class="in">Número<input type="number" name="nr" min="1" max="99"></label>
   <label class="in">Nacionalidade<input name="nat" list="dl-nat" autocomplete="off" placeholder="Digite e escolha"></label>
   <label class="in">Overall<input type="number" name="ov" min="1" max="99"></label>
   
   <label class="in">Pé<select name="foot">${FOOT.map((x) => `<option>${x}</option>`).join('')}</select></label>
   ${loanFields()}
   
   <button class="btn">Registrar</button></form></details>
  <p class="sub">Compra e empréstimo recebido adicionam o jogador ao elenco e saem do caixa. Venda e empréstimo cedido tiram o jogador do elenco e entram no caixa. Empréstimo sem taxa: valor 0. Nos empréstimos, escolha a duração e a opção de compra: depois use Comprar no Elenco (jogador recebido) ou Clube comprou na lista Saíram do clube (jogador cedido).</p>
  ${profitHtml()}
  ${l.length ? `<details class="add" ${fo.tl === false ? '' : 'open'} ontoggle="fo.tl=this.open"><summary>Transferências da temporada</summary>` : ''}${
    D().t.length > 1
      ? sortSel(
          't',
          [
            ['rec', 'Mais recentes'],
            ['ant', 'Mais antigas'],
            ['valor', 'Maior valor'],
            ['nome', 'Jogador (A–Z)'],
            ['tipo', 'Tipo'],
          ],
          'rec',
        )
      : ''
  }
  ${l.length ? l.map(([t, i]) => `<div class="mrow"><div class="row"><span class="sc ${sg(t) > 0 ? 'pos' : 'neg'}">${sg(t) > 0 ? '+' : '−'}${fm(t.v)}</span><div><div>${esc(t.j)}</div><div class="sub">${t.sw ? 'Troca · ' : ''}${TL[t.tipo] || ''} ${esc(t.cl || '—')}${esc(empTr(t))}</div></div><span></span><button class="x" aria-label="Apagar transferência" data-action="run" data-on="click" data-fn="delT" data-n="${i}">✕</button></div><details class="ed" ${openT === i ? 'open' : ''}><summary>Editar</summary><div class="ef">${tfld(i, t, 'j', 'Jogador')}${tfld(i, t, 'cl', 'Clube', 'list="dl-times" autocomplete="off"')}<label>Valor (milhões)<input type="number" step="any" min="0" value="${t.v}" data-action="ev" data-ev-change="e97" data-p0="${i}"></label></div></details></div>`).join('') : '<p class="empty">Nenhuma transferência nesta temporada.</p>'}${l.length ? '</details>' : ''}`;
}

const finOf = (d) => d.fin || {};
function finCalc(d) {
  const f = finOf(d),
    T = d.t || [],
    add = (a) => a.reduce((x, t) => x + (+t.v || 0), 0),
    buy = add(T.filter((t) => sg(t) < 0)),
    sell = add(T.filter((t) => sg(t) > 0)),
    n = (k) => (f[k] == null || f[k] === '' ? null : +f[k]),
    tv = n('tv'),
    sv = n('sv'),
    sl = n('sl'),
    or = n('or') || 0,
    og = n('og') || 0;
  return {
    tv,
    sv,
    sl,
    or,
    og,
    buy,
    sell,
    rest: tv == null ? null : tv + sell - buy,
    wsob: sv == null || sl == null ? null : sv - sl,
    res: sell + or - buy - (sl || 0) - og,
    any: Object.keys(f).length > 0 || T.length > 0,
  };
}
function finLine() {
  const c = finCalc(D());
  return c.rest != null
    ? 'Verba restante: ' + fm(c.rest) + ' M'
    : 'Caixa atual: ' + fm(cashBefore() + net(D())) + ' M';
}
function finSave(f) {
  const d = D(),
    o = Object.fromEntries(new FormData(f));
  d.fin = {};
  ['tv', 'sv', 'sl', 'or', 'og'].forEach((k) => {
    const v = String(o[k] == null ? '' : o[k]).trim();
    if (v !== '') d.fin[k] = num(v);
  });
  save();
  render();
  return false;
}
function finCopy() {
  const i = S.order.indexOf(S.cur),
    p = i > 0 ? S.data[S.order[i - 1]].fin : null;
  if (!p) return;
  const d = D();
  d.fin = d.fin || {};
  ['tv', 'sv', 'sl'].forEach((k) => {
    if (p[k] != null && d.fin[k] == null) d.fin[k] = p[k];
  });
  save();
  render();
}
function vFin() {
  const d = D(),
    f = finOf(d),
    c = finCalc(d),
    i = S.order.indexOf(S.cur),
    prev = i > 0 ? S.data[S.order[i - 1]].fin : null,
    m = (x) => fm(x) + ' M',
    v = (k) => (f[k] == null ? '' : f[k]);
  const card = (l, x, cls) => `<div class="fin-card ${cls || ''}"><small>${l}</small><b>${x}</b></div>`,
    sgn = (x) => (x > 0 ? 'pos' : x < 0 ? 'neg' : '');
  const inp = (k, l) =>
    `<label>${l}<input type="number" name="${k}" step="any" inputmode="decimal" value="${v(k)}" placeholder="0"></label>`;
  const rows = S.order.map((s) => [s, finCalc(S.data[s])]).filter(([, x]) => x.any),
    T = { buy: 0, sell: 0, res: 0 };
  rows.forEach(([, x]) => {
    T.buy += x.buy;
    T.sell += x.sell;
    T.res += x.res;
  });
  return `<h2>Finanças de ${esc(S.cur)}</h2>
  <p class="sub">Valores em milhões. Compras e vendas vêm da sub-aba Transferências. No jogo o salário aparece por semana: mil por semana × 52 ÷ 1000 dá milhões por ano.</p>
  <details class="add" ${fo.fin || !Object.keys(f).length ? 'open' : ''} ontoggle="fo.fin=this.open"><summary>Lançar ou editar o orçamento da temporada</summary>
  <form onsubmit="return finSave(this)">${inp('tv', 'Verba de transferência (M)')}${inp('sv', 'Verba de salário (M por ano)')}${inp('sl', 'Gasto com salário (M por ano)')}${inp('or', 'Outras receitas (prêmios, patrocínio)')}${inp('og', 'Outros gastos (bônus, rescisões)')}<button class="btn">Salvar finanças</button></form>
  </details>
  ${prev && !Object.keys(f).length ? '<p><button type="button" class="sm" data-action="run" data-on="click" data-fn="finCopy">Copiar verbas da temporada anterior</button></p>' : ''}
  <div class="fin-grid">
   ${c.tv != null ? card('Verba de transferência', m(c.tv)) : ''}${c.rest != null ? card('Verba restante', m(c.rest), sgn(c.rest)) : ''}
   ${card('Compras', m(c.buy))}${card('Vendas', m(c.sell))}
   ${c.sv != null ? card('Verba de salário', m(c.sv)) : ''}${c.sl != null ? card('Gasto com salário', m(c.sl)) : ''}
   ${c.wsob != null ? card(c.wsob >= 0 ? 'Sobra na folha' : 'Estouro na folha', m(Math.abs(c.wsob)), (c.wsob >= 0 ? 'pos' : 'neg') + ' wide') : ''}
   ${c.or ? card('Outras receitas', m(c.or)) : ''}${c.og ? card('Outros gastos', m(c.og)) : ''}
   ${card('Resultado da temporada', (c.res > 0 ? '+' : c.res < 0 ? '−' : '') + m(Math.abs(c.res)), sgn(c.res) + ' wide')}
  </div>
  <p class="sub">Resultado = vendas + outras receitas − compras − salário − outros gastos.</p>
  ${rows.length ? `<details class="stats-extra"><summary>Todas as temporadas</summary><div class="scroll"><table><thead><tr><th>Temp.</th><th>Verba</th><th>Compras</th><th>Vendas</th><th>Folha</th><th>Result.</th></tr></thead><tbody>${rows.map(([s, x]) => `<tr><td>${esc(s)}</td><td>${x.tv == null ? '–' : fm(x.tv)}</td><td>${fm(x.buy)}</td><td>${fm(x.sell)}</td><td>${x.sl == null ? '–' : fm(x.sl)}</td><td>${fm(x.res)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td></td><td><b>${fm(T.buy)}</b></td><td><b>${fm(T.sell)}</b></td><td></td><td><b>${fm(T.res)}</b></td></tr></tbody></table></div></details>` : ''}`;
}
function vTransf() {
  return (
    pills(
      'tf',
      [
        ['t', 'Transferências'],
        ['f', 'Finanças'],
        ['o', 'Observação' + ((S.watch || []).length ? ' ' + S.watch.length : '')],
      ],
      't',
    ) + (sub.tf === 'f' ? vFin() : sub.tf === 'o' ? watchBox() : vTransfBase())
  );
}

var HPC = { c: '', s: '' },
  PCE = null;
function hpcComps() {
  const o = new Map();
  S.order.forEach((q) => {
    const d = S.data[q];
    (d.res || []).forEach((r) => r.c && o.set(norm(jc(r.c)), jc(r.c)));
    (d.m || []).forEach((m) => m.c && o.set(norm(jc(m.c)), jc(m.c)));
  });
  return [...o.entries()];
}
function hpcSel(k, v) {
  HPC[k] = v;
  PCE = null;
  render();
}
function hpcEdit(k) {
  PCE = PCE === String(k) ? null : String(k);
  render();
}
function hpcSave(k, f) {
  const d = S.data[HPC.s];
  if (!d) return false;
  const o = Object.fromEntries(new FormData(f)),
    p = (d.p || []).find((x) => String(x.k) === String(k)),
    au = (p && compAuto(p, d)[HPC.c]) || { j: 0, g: 0, a: 0, df: 0 },
    dl = (n) => (o[n] === '' || o[n] == null ? 0 : Math.max(0, Math.round(+o[n] || 0)) - au[n]);
  d.pc = d.pc || {};
  const e = (d.pc[k] = d.pc[k] || {}),
    x = { j: dl('j'), g: dl('g'), a: dl('a'), df: p && p.pos === 'GOL' ? dl('df') : 0, d: 1 };
  if (x.j || x.g || x.a || x.df) e[HPC.c] = x;
  else delete e[HPC.c];
  if (!Object.keys(e).length) delete d.pc[k];
  PCE = null;
  save();
  render();
  return false;
}
function hpcClear(k) {
  const d = S.data[HPC.s];
  if (d && d.pc && d.pc[k]) {
    delete d.pc[k][HPC.c];
    if (!Object.keys(d.pc[k]).length) delete d.pc[k];
  }
  PCE = null;
  save();
  render();
}
function vHistComp() {
  const comps = hpcComps();
  if (!comps.length)
    return '<h2>Por competição</h2><p class="empty">Registre partidas ou competições da temporada para ver os números por competição.</p>';
  if (!comps.some(([k]) => k === HPC.c)) HPC.c = comps[0][0];
  if (HPC.s !== 'all' && !S.order.includes(HPC.s)) HPC.s = S.cur;
  const all = HPC.s === 'all',
    seasons = all ? S.order : [HPC.s],
    H = {};
  seasons.forEach((q) => {
    const d = S.data[q];
    (d.p || []).forEach((p) => {
      const au = compAuto(p, d)[HPC.c] || { j: 0, g: 0, a: 0, mn: 0, df: 0, ns: 0, nc: 0, mv: 0 },
        mv = d.pc && d.pc[p.k] && d.pc[p.k][HPC.c],
        df = (f) => (mv ? (mv.d ? +mv[f] || 0 : (+mv[f] || 0) - au[f]) : 0),
        v = mv
          ? { j: Math.max(0, au.j + df('j')), g: Math.max(0, au.g + df('g')), a: Math.max(0, au.a + df('a')) }
          : au,
        h = (H[p.k] = H[p.k] || {
          k: p.k,
          n: p.n,
          pos: p.pos,
          j: 0,
          g: 0,
          a: 0,
          mn: 0,
          df: 0,
          ns: 0,
          nc: 0,
          mvp: 0,
          ts: 0,
          man: false,
          out: p.out,
          p: p,
          au: { j: 0, g: 0, a: 0 },
        });
      h.n = p.n;
      h.pos = p.pos;
      h.out = p.out;
      h.p = p;
      h.j += v.j;
      h.g += v.g;
      h.a += v.a;
      h.mn += mv ? Math.max(0, au.mn + (v.j - au.j) * 90) : au.mn;
      h.df += Math.max(0, au.df + df('df'));
      h.ns += au.ns;
      h.nc += au.nc;
      h.mvp += au.mv;
      if (v.j || v.g || v.a) h.ts++;
      if (mv) h.man = true;
      h.au = au;
    });
  });
  let rows = Object.values(H);
  if (all) rows = rows.filter((h) => h.j || h.g || h.a);
  const o = HPC.o || 'pg',
    pj = (h) => (h.j ? (h.g + h.a) / h.j : 0),
    p9 = (h) => (h.mn ? ((h.g + h.a) * 90) / h.mn : 0),
    nt = (h) => (h.nc ? h.ns / h.nc : -1);
  rows.sort(
    (a, b) =>
      (o === 'nome'
        ? 0
        : o === 'min'
          ? b.mn - a.mn
          : o === 'def'
            ? b.df - a.df
            : o === 'p90'
              ? p9(b) - p9(a)
              : o === 'nota'
                ? nt(b) - nt(a)
                : o === 'j'
                  ? b.j - a.j
                  : o === 'g'
                    ? b.g - a.g
                    : o === 'a'
                      ? b.a - a.a
                      : o === 'pgj'
                        ? pj(b) - pj(a)
                        : 0) ||
      b.g + b.a - (a.g + a.a) ||
      b.j - a.j ||
      a.n.localeCompare(b.n, 'pt-BR'),
  );
  const T = rows.reduce(
    (t, h) => ({
      j: t.j + h.j,
      g: t.g + h.g,
      a: t.a + h.a,
      mn: t.mn + h.mn,
      df: t.df + h.df,
      ns: t.ns + h.ns,
      nc: t.nc + h.nc,
    }),
    { j: 0, g: 0, a: 0, mn: 0, df: 0, ns: 0, nc: 0 },
  );
  const row = (h) => {
    const ed = PCE === String(h.k) && !all;
    if (ed)
      return `<div class="hc-edit"><form class="hpc-form" onsubmit="return hpcSave(${h.k},this)"><b>${esc(h.n)}</b><label>Jogos<input name="j" type="number" min="0" inputmode="numeric" placeholder="${h.au.j}" value="${h.j || ''}"></label><label>Gols<input name="g" type="number" min="0" inputmode="numeric" placeholder="${h.au.g}" value="${h.g || ''}"></label><label>Assistências<input name="a" type="number" min="0" inputmode="numeric" placeholder="${h.au.a}" value="${h.a || ''}"></label>${h.pos === 'GOL' ? `<label>Defesas<input name="df" type="number" min="0" inputmode="numeric" placeholder="${h.au.df}" value="${h.df || ''}"></label>` : ''}<button class="btn">Salvar</button><button type="button" class="sm" data-action="run" data-on="click" data-fn="hpcEdit" data-n="${h.k}">Cancelar</button>${h.man ? `<button type="button" class="sm" data-action="run" data-on="click" data-fn="hpcClear" data-n="${h.k}">Voltar ao automático</button>` : ''}</form></div>`;
    return `<div class="hrow hc${h.out ? ' gone' : ''}${h.j || h.g || h.a ? '' : ' gone-n'}"><span class="hn">${all ? '' : `<button type="button" class="sm hpc-pen" aria-label="Editar ${esc(h.n)}" data-action="run" data-on="click" data-fn="hpcEdit" data-n="${h.k}">✎</button>`}${posBadge(h.pos)} <span class="nm">${esc(h.n)}</span>${(() => {
      try {
        return natSub({ rows: [{ p: h.p }], out: h.out });
      } catch (e) {
        return '';
      }
    })()}${!all && isCap(h.p, HPC.s) ? ' <span class="cap" title="Capitão">C</span>' : ''}${h.mvp ? ` <span class="mv" title="Melhor da partida">★${h.mvp}</span>` : ''}</span><span>${all ? h.ts : h.ts ? 1 : 0}</span><span><span class="rating ${ratingClass(h.nc ? h.ns / h.nc : null)}">${h.nc ? (h.ns / h.nc).toFixed(1) : '–'}</span></span><span>${h.j}</span><span>${h.g}</span><span>${h.a}</span><span>${h.g + h.a}</span><span>${fm2(pj(h))}</span><span>${h.mn}</span><span>${h.pos === 'GOL' ? h.df : '–'}</span><span>${fm2(p9(h))}</span></div>`;
  };
  const campOf = (q) => {
    const d = S.data[q],
      ms = (d.m || []).filter((m) => norm(jc(m.c || '')) === HPC.c),
      r = (d.res || []).find((x) => norm(jc(x.c || '')) === HPC.c);
    if (!ms.length && !r) return '';
    const c = (ms[0] && ms[0].c) || r.c,
      z = recM({ m: ms });
    return `<article class="comp-stat-card"><div class="comp-stat-head"><b>${compLogo(c, 20)} ${esc(c)} · ${esc(q)}</b></div><div class="comp-stat-metrics"><div><span>Jogos</span><b>${ms.length}</b></div><div><span>V-E-D</span><b>${z.v}-${z.e}-${z.l}</b></div><div><span>Gols</span><b>${z.gp}–${z.gc}</b></div></div><p class="comp-stat-result"><span>Resultado / colocação</span><b>${esc((r && (r.r || (r.groupPlace ? r.groupPlace + 'º lugar no grupo' : ''))) || '–')}</b></p></article>`;
  };
  const camp = (all ? S.order.slice().reverse() : [HPC.s]).map(campOf).join('');
  return `<h2>Por competição</h2><p class="sub">Jogos, gols e assistências de cada jogador em uma competição. Em uma temporada, toque no ✎ para acertar os números à mão (por exemplo, para incluir jogos de antes de usar o app). O que você digitar vira o total de agora; as partidas registradas depois continuam somando por cima, e ao apagar uma partida os dados dela saem daqui.</p>
  <div class="hpc-sel"><label>Competição<select data-action="run" data-on="change" data-fn="hpcSel" data-s="c" data-val="1">${comps.map(([k, n]) => `<option value="${esc(k)}"${k === HPC.c ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label>Temporada<select data-action="run" data-on="change" data-fn="hpcSel" data-s="s" data-val="1"><option value="all"${all ? ' selected' : ''}>Todas as temporadas</option>${S.order
    .slice()
    .reverse()
    .map((q) => `<option${q === HPC.s ? ' selected' : ''}>${esc(q)}</option>`)
    .join('')}</select></label>${
    rows.length
      ? `<label>Ordenar por<select data-action="run" data-on="change" data-fn="hpcSel" data-s="o" data-val="1">${[
          ['pg', 'G+A'],
          ['j', 'Jogos'],
          ['g', 'Gols'],
          ['a', 'Assistências'],
          ['pgj', 'G+A por jogo'],
          ['nota', 'Nota média'],
          ['min', 'MIN'],
          ['def', 'DEF'],
          ['p90', 'G+A/90'],
          ['nome', 'Nome (A–Z)'],
        ]
          .map(([k, n]) => `<option value="${k}"${o === k ? ' selected' : ''}>${n}</option>`)
          .join('')}</select></label>`
      : ''
  }</div>
  ${camp ? `<div class="comp-stats-cards">${camp}</div>` : ''}
  ${rows.length ? `<div class="scroll"><div class="hlist hclist"><div class="hrow hc hh"><span></span><span>Temp.</span><span>Nota</span><span>Jogos</span><span>Gols</span><span>Ass.</span><span title="Participações em gol: gols + assistências">G+A</span><span title="Participações em gol por jogo">G+A/J</span><span title="Minutos">MIN</span><span title="Defesas">DEF</span><span title="G+A por 90 minutos">G+A/90</span></div><div class="hrow hc ht"><span class="hn">Total</span><span>${all ? S.order.length : 1}</span><span><span class="rating ${ratingClass(T.nc ? T.ns / T.nc : null)}">${T.nc ? (T.ns / T.nc).toFixed(1) : '–'}</span></span><span>${T.j}</span><span>${T.g}</span><span>${T.a}</span><span>${T.g + T.a}</span><span>${fm2(pj(T))}</span><span>${T.mn}</span><span>${T.df}</span><span>${fm2(p9(T))}</span></div>${rows.map(row).join('')}</div></div>` : '<p class="empty">Nenhum jogador com números nesta competição.</p>'}`;
}
function vHist() {
  return (
    pills(
      'hv',
      [
        ['g', 'Geral'],
        ['c', 'Por competição'],
      ],
      'g',
    ) + (sub.hv === 'c' ? vHistComp() : vHistBase())
  );
}
function vHistBase() {
  const H = {},
    ref = [...S.order].reverse().find((s) => S.data[s].p.length);
  S.order.forEach((s) =>
    S.data[s].p.forEach((p) => {
      const h = (H[p.k] = H[p.k] || { n: p.n, rows: [] });
      h.n = p.n;
      h.out = p.out;
      h.rows.push({ s, p, st: stats(p, S.data[s]) });
    }),
  );
  const list = Object.values(H)
    .map((h) => {
      const t = { j: 0, g: 0, a: 0, y: 0, r: 0, ns: 0, nw: 0, mn: 0, df: 0, mv: 0 };
      h.rows.forEach(({ st }) => {
        t.j += st.j;
        t.mn += st.mn;
        t.df += st.df;
        t.mv += st.mv;
        t.g += st.g;
        t.a += st.a;
        t.y += st.y;
        t.r += st.r;
        if (st.n != null) {
          const w = Math.max(st.j, 1);
          t.ns += st.n * w;
          t.nw += w;
        }
      });
      h.t = t;
      h.nt = t.nw ? (t.ns / t.nw).toFixed(1) : '–';
      h.gone = !(h.rows[h.rows.length - 1].s === ref && !h.out);
      return h;
    })
    .sort(histCmp);
  const TT = { g: 0, a: 0, ns: 0, nw: 0, mn: 0, df: 0 };
  list.forEach((h) => {
    TT.mn += h.t.mn;
    TT.df += h.t.df;
    TT.g += h.t.g;
    TT.a += h.t.a;
    TT.ns += h.t.ns;
    TT.nw += h.t.nw;
  });
  const tj = S.order.reduce((n, s) => n + rec(S.data[s]).j, 0);
  const totRow = list.length
    ? `<div class="hrow ht"><span class="hn">Total</span><span>${S.order.length}</span><span><span class="rating ${ratingClass(TT.nw ? TT.ns / TT.nw : null)}">${TT.nw ? (TT.ns / TT.nw).toFixed(1) : '–'}</span></span><span>${tj}</span><span>${TT.g}</span><span>${TT.a}</span><span>${TT.g + TT.a}</span><span>${fm2(tj ? (TT.g + TT.a) / tj : 0)}</span><span>${TT.mn}</span><span>${TT.df}</span><span>${fm2(TT.mn ? ((TT.g + TT.a) * 90) / TT.mn : 0)}</span></div>`
    : '';
  return `<h2>Histórico geral</h2><p class="sub">Soma todas as temporadas de cada jogador. Abra um nome para ver a evolução ano a ano.</p>
  ${sortSel(
    'hist',
    [
      ['j', 'Jogos'],
      ['g', 'Gols'],
      ['a', 'Assistências'],
      ['pg', 'Participações em gol'],
      ['pgj', 'G+A por jogo'],
      ['nota', 'Nota média'],
      ['temp', 'Temporadas'],
      ['nome', 'Nome (A–Z)'],
    ],
    'j',
  )}
  ${list.length ? '<div class="scroll"><div class="hlist"><div class="hrow hh"><span></span><span>Temp.</span><span>Nota</span><span>Jogos</span><span>Gols</span><span>Ass.</span><span title="Participações em gol: gols + assistências">G+A</span><span title="Participações em gol por jogo">G+A/J</span><span>MIN</span><span>DEF</span><span title="G+A por 90 minutos">G+A/90</span></div>' + totRow + list.map((h) => `<details class="ed hd${h.gone ? ' gone' : ''}"><summary class="hrow"><span class="hn"><i class="ar">▸</i>${posBadge(h.rows[h.rows.length - 1].p.pos)} <span class="nm">${esc(h.n)}</span>${natSub(h)}${h.t.mv ? ` <span class="mv" title="Melhor da partida">★${h.t.mv}</span>` : ''}</span><span>${h.rows.length}</span><span><span class="rating ${ratingClass(h.nt)}">${h.nt}</span></span><span>${h.t.j}</span><span>${h.t.g}</span><span>${h.t.a}</span><span>${h.t.g + h.t.a}</span><span>${fm2(h.t.j ? (h.t.g + h.t.a) / h.t.j : 0)}</span><span>${h.t.mn}</span><span>${h.rows.some((r) => r.p.pos === 'GOL') ? h.t.df : '–'}</span><span>${fm2(h.t.mn ? ((h.t.g + h.t.a) * 90) / h.t.mn : 0)}</span></summary><button type="button" class="sm" data-action="run" data-on="click" data-fn="perfilOpen" data-n="${h.rows[0].p.k}">Ver perfil completo</button><div class="scroll"><table><thead><tr><th>Temporada</th><th>Nota</th><th>Pos</th><th>Idade</th><th>Ovr</th><th>J</th><th>Gols</th><th>Ast.</th><th>G+A</th><th>G+A/J</th><th>MIN</th><th>DEF</th><th>G+A/90</th><th>🟨</th><th>🟥</th></tr></thead><tbody>${h.rows.map(({ s, p, st }) => `<tr><td>${esc(s)}${isCap(p, s) ? ' <span class="cap" title="Capitão">C</span>' : ''}</td><td><span class="rating ${ratingClass(st.nt)}">${st.nt}</span></td><td>${posBadge(p.pos)}</td><td>${p.id || '–'}</td><td class="${ovClass(p.ov)}">${p.ov || '–'}</td><td>${st.j}</td><td>${st.g}</td><td>${st.a}</td><td>${st.g + st.a}</td><td>${fm2(st.j ? (st.g + st.a) / st.j : 0)}</td><td>${st.mn}</td><td>${p.pos === 'GOL' ? st.df : '–'}</td><td>${fm2(p90(st))}</td><td>${st.y}</td><td>${st.r}</td></tr>`).join('')}</tbody></table></div></details>`).join('') + '</div></div>' : '<p class="empty">Sem jogadores ainda. O histórico aparece quando você cadastrar o elenco.</p>'}`;
}

function nextName() {
  const y = sYr(S.cur);
  return y && y < 9999 && /^\d{4}(\/\d{2})?$/.test(S.cur)
    ? sLabel(y + 1, /\//.test(S.cur) ? 'eu' : 'br')
    : '';
}
let AUTO_CH = false,
  QUIET_CH = false;
function reconcileFinals(season) {
  const d = S.data[season];
  if (!d) return false;
  d.champs = Array.isArray(d.champs) ? d.champs : [];
  d.res = Array.isArray(d.res) ? d.res : [];
  let changed = false;
  const seen = new Set();
  (Array.isArray(d.m) && d.m.length ? ties(d) : []).forEach((t) => {
    if (!/^Final/.test(t.base) || !t.c) return;
    seen.add(norm(t.c));
    const c = t.c,
      key = norm(c),
      e = d.champs.find((x) => norm(x.competition) === key);
    if (e && !e.auto) return;
    const x = d.res.find((y) => norm(y.c) === key),
      win = t.res === 'avancou' ? S.club : t.res === 'eliminado' ? String(t.adv || '').trim() : '';
    if (win) {
      if (!e || norm(e.club) !== norm(win)) {
        AUTO_CH = true;
        try {
          upsertChampion(season, c, win);
        } finally {
          AUTO_CH = false;
        }
        changed = true;
      }
      const want = norm(win) === norm(S.club) ? 'Campeão' : 'Vice-campeão';
      if (x && (!x.r || x.auto) && x.r !== want) {
        x.r = want;
        x.auto = true;
        changed = true;
      }
    } else if (e) {
      d.champs = d.champs.filter((y) => y !== e);
      d.news = (d.news || []).filter((n) => n.key !== `champion:${key}`);
      if (x && x.auto) {
        x.r = '';
        delete x.auto;
      }
      changed = true;
    }
  });
  d.champs
    .filter((e) => e.auto && !seen.has(norm(e.competition)))
    .forEach((e) => {
      d.champs = d.champs.filter((y) => y !== e);
      d.news = (d.news || []).filter((n) => n.key !== `champion:${norm(e.competition)}`);
      const x = d.res.find((y) => norm(y.c) === norm(e.competition));
      if (x && x.auto) {
        x.r = '';
        delete x.auto;
      }
      changed = true;
    });
  return changed;
}
function reconcileAllFinals() {
  let ch = false;
  const first = !S.recon;
  NEWS_QUIET = first;
  try {
    S.order.forEach((s) => {
      QUIET_CH = s !== S.cur;
      try {
        if (reconcileFinals(s)) ch = true;
      } finally {
        QUIET_CH = false;
      }
    });
  } finally {
    NEWS_QUIET = false;
  }
  if (first) {
    S.recon = 1;
    ch = true;
  }
  return ch;
}
function upsertChampion(season, competition, club, vice) {
  const d = S.data[season];
  if (!d || !competition || !club) return;
  d.champs = Array.isArray(d.champs) ? d.champs : [];
  const before = rankPosition(club),
    key = norm(competition),
    old = d.champs.find((x) => norm(x.competition) === key);
  let ent = old;
  if (old) old.club = club;
  else {
    ent = { competition, club };
    d.champs.push(ent);
  }
  if (AUTO_CH) ent.auto = true;
  else delete ent.auto;
  if (norm(club) !== norm(S.club)) d.news = (d.news || []).filter((n) => n.key !== `champion:${key}`);
  if (arguments.length > 3) {
    if (vice && norm(vice) !== norm(club)) ent.vice = vice;
    else delete ent.vice;
  }
  const after = rankPosition(club),
    delta = before ? before - after : 0,
    points = compTitlePoints(competition),
    move =
      delta > 0
        ? ` e sobe da posição ${before} para ${after}`
        : after
          ? ` e passa a ocupar a posição ${after}`
          : '';
  const titleByLang = {
      pt: `${club} conquista ${competition}`,
      en: `${club} win ${competition}`,
      es: `${club} conquista ${competition}`,
    },
    bodyByLang = {
      pt: `O título acrescenta um bônus de ${points.toFixed(1)} pontos ao ranking interno${move}.`,
      en: `The title adds a ${points.toFixed(1)}-point bonus to the internal ranking${delta > 0 ? ` and moves the club from ${before}th to ${after}th place` : after ? ` and places the club at ${after}th` : ''}.`,
      es: `El título añade un bonus de ${points.toFixed(1)} puntos a la clasificación interna${delta > 0 ? ` y sube al club del puesto ${before} al ${after}` : after ? ` y deja al club en el puesto ${after}` : ''}.`,
    };
  if (norm(club) === norm(S.club) && !QUIET_CH)
    addNews(season, {
      key: `champion:${key}`,
      kind: 'champion',
      importance: 100,
      title: titleByLang.pt,
      titleByLang,
      body: bodyByLang.pt,
      bodyByLang,
      competition,
    });
}
function registerChampion(form) {
  const o = Object.fromEntries(new FormData(form)),
    season = o.season,
    competition = (o.comp || '').trim(),
    club = (o.club || '').trim(),
    vice = (o.vice || '').trim();
  if (!S.data[season] || !competition || !club) return false;
  upsertChampion(season, competition, club, vice);
  sub.champSeason = season;
  save();
  render();
  return false;
}
function removeChampion(season, competition) {
  const d = S.data[season];
  if (!d) return;
  const explicit = (d.champs || []).some((x) => norm(x.competition) === norm(competition));
  d.champs = (d.champs || []).filter((x) => norm(x.competition) !== norm(competition));
  if (!explicit) d.res = (d.res || []).filter((x) => !(norm(x.c) === norm(competition) && x.r === 'Campeão'));
  d.news = (d.news || []).filter((x) => x.key !== `champion:${norm(competition)}`);
  save();
  render();
}
function filterClubRankRows(q) {
  const term = norm(q),
    rows = [...document.querySelectorAll('#club-rank-table tbody tr')];
  rows.forEach((r) => (r.hidden = !!term && !r.dataset.club.includes(term)));
}
function vChampions() {
  const season = sub.champSeason && S.order.includes(sub.champSeason) ? sub.champSeason : S.cur,
    all = S.order.slice().reverse();
  return `<details class="stats-extra"><summary>Campeões das competições</summary><p class="sub">Registre o campeão e, se quiser, o vice de cada torneio, mesmo que seu clube não tenha participado. Os dois pontuam no ranking interno (o vice com bônus menor) e o título pode gerar notícia.</p><form onsubmit="return registerChampion(this)"><label>Temporada<select name="season" data-action="ev" data-ev-change="e98">${all.map((s) => `<option value="${esc(s)}" ${s === season ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label><label>Competição<input name="comp" list="dl-comps" autocomplete="off" placeholder="Ex.: UEFA Champions League" required></label><label>Clube campeão<input name="club" list="dl-times" autocomplete="off" placeholder="Ex.: Bayern de Munique" required></label><label>Clube vice (opcional)<input name="vice" list="dl-times" autocomplete="off" placeholder="Ex.: Real Madrid"></label><button class="btn">Registrar campeão</button></form>${all
    .map((s) => {
      const champs = seasonChampions(s),
        lang = appLanguage(),
        count =
          lang === 'en'
            ? champs.length === 1
              ? 'champion'
              : 'champions'
            : lang === 'es'
              ? champs.length === 1
                ? 'campeón'
                : 'campeones'
              : champs.length === 1
                ? 'campeão'
                : 'campeões';
      return `<details class="season-champions"><summary>${esc(s)} · ${champs.length} ${count}</summary>${champs.length ? champs.map((c) => `<div class="row"><span>${trophy(c.competition, 30)}</span><div><b>${esc(c.competition)}</b><div class="sub">${esc(c.club)}${c.vice ? ' · vice: ' + esc(c.vice) : ''}</div></div><span></span><button class="x" aria-label="Remover campeão de ${esc(c.competition)} em ${esc(s)}" data-season="${esc(s)}" data-comp="${esc(c.competition)}" data-action="ev" data-ev-click="e99">✕</button></div>`).join('') : '<p class="sub">Nenhum campeão registrado nesta temporada.</p>'}</details>`;
    })
    .join('')}</details>`;
}

function vTemp() {
  const d = D();
  return `<h2>Temporadas</h2>
  <details class="add" ${fo.ts === false ? '' : 'open'} ontoggle="fo.ts=this.open"><summary>Todas as temporadas</summary>
  ${sortSel('s', RECANT, 'rec')}
  ${totalSeasons()}
  ${(so.s === 'ant' ? [...S.order] : [...S.order].reverse())
    .map((s) => {
      const x = S.data[s],
        r = rec(x),
        ch = seasonChampions(s).filter((c) => norm(c.club) === norm(S.club));
      return `<div class="row"><span class="sc">${esc(s)}</span><div><div>${r.j} J · ${r.v}V ${r.e}E ${r.l}D · ${r.gp}:${r.gc} G${ch.length ? ' · ' + ch.map((c) => trophy(c.competition, 24)).join(' ') : ''}</div></div><button class="sm" data-action="run" data-on="click" data-fn="showBalance" data-s="${esc(s)}">Balanço</button> <button class="sm" data-action="ev" data-ev-click="e100" data-p0="${esc(s)}">Abrir</button>${S.order.length > 1 ? (seasonDeleteConfirm === s ? `<span class="season-delete-confirm"><button class="sm" data-action="run" data-on="click" data-fn="delSeason" data-s="${esc(s)}">Apagar mesmo</button> <button class="sm" data-action="ev" data-ev-click="e101">Cancelar</button></span>` : `<button class="x" aria-label="Apagar temporada ${esc(s)}" data-action="run" data-on="click" data-fn="delSeason" data-s="${esc(s)}">✕</button>`) : '<span></span>'}</div>`;
    })
    .join('')}</details>
  ${vChampions()}
  ${vClubRank()}
  <details class="stats-extra"><summary>Fechar temporada</summary>${vClose()}</details>
  <details class="stats-extra"><summary>Troféus e prêmios</summary>${vTrof()}</details>`;
}

let renderedTab = null,
  detailStates = {},
  statsDetailOpenRequest = null;
function detailKey(el) {
  return (el.querySelector(':scope > summary')?.textContent || '')
    .trim()
    .replace(/\s+·.*$/, '')
    .replace(/\s+\(\d+\)$/, '');
}
function render() {
  applyRules();
  try {
    let ch = reconcileAllFinals();
    if (pruneNews()) ch = true;
    if (ch) persist();
  } catch (e) {}
  if (MENU) {
    renderMenu();
    return;
  }
  const app = document.getElementById('app');
  if (app && renderedTab) {
    const counts = {},
      state = {};
    app.querySelectorAll('details').forEach((el) => {
      const title = detailKey(el),
        n = counts[title] || 0;
      counts[title] = n + 1;
      state[title + '#' + n] = el.open;
    });
    detailStates[renderedTab] = state;
  }
  applyAcc();
  applyTema();
  queueMicrotask(() => {
    ui();
    armPickers();
    flashNow();
    bkOpen = false;
  });
  document.getElementById('top').innerHTML = head();
  document.getElementById('tabs').innerHTML = navHtml();
  const v = {
    home: vHome,
    partidas: vPartidas,
    elenco: vElenco,
    transf: vTransf,
    rank: vStats,
    carreira: vCarr,
    config: vConfig,
  }[tab]();
  app.innerHTML =
    (BROKEN ? '<p class="bkw">Não consegui ler esta carreira. Nada será salvo por cima dela. Não limpe os dados do navegador e peça ajuda para recuperar.</p>' : '') +
    banner() +
    v;
  const saved = detailStates[tab] || {},
    counts = {};
  app.querySelectorAll('details').forEach((el) => {
    const title = detailKey(el),
      n = counts[title] || 0;
    counts[title] = n + 1;
    const key = title + '#' + n;
    el.open = el.matches('.ed') && el.firstElementChild.hidden ? el.hasAttribute('open') : Object.prototype.hasOwnProperty.call(saved, key) ? saved[key] === true : false;
    el.dataset.detailState = key;
    el.addEventListener('toggle', () => {
      const state = detailStates[renderedTab] || (detailStates[renderedTab] = {});
      state[el.dataset.detailState] = el.open;
    });
  });
  if (statsDetailOpenRequest) {
    if (statsDetailOpenRequest.startsWith('comp-season:')) {
      const season = statsDetailOpenRequest.slice(12);
      app.querySelectorAll('.comp-season-group').forEach((el) => {
        if (detailKey(el) === season) el.open = true;
      });
    } else
      app.querySelectorAll('details').forEach((el) => {
        if (detailKey(el) === statsDetailOpenRequest) el.open = true;
      });
    statsDetailOpenRequest = null;
  }
  renderedTab = tab;
  applyInfo();
}

function add(k, f, event) {
  if (event && event.preventDefault) event.preventDefault();
  const o = Object.fromEntries(new FormData(f)),
    d = D();
  if (k === 'm' && !validMatchDate(o.date, S.cur)) {
    const er = document.getElementById('dateErr');
    if (er) er.textContent = 'A data precisa estar dentro da temporada.';
    return false;
  }
  if (k === 'm' && hasDuplicateMatch(o.c, o.ph)) {
    const er = document.getElementById('stageErr');
    if (er) er.textContent = 'Já existe uma partida desta competição registrada nessa rodada/fase.';
    return false;
  }
  if (k === 'm') {
    if (!(o.adv || '').trim()) {
      const er = document.getElementById('vserr');
      if (er) er.textContent = 'Escolha o adversário: toque no círculo com +.';
      return false;
    }
    const away = o.away === '1',
      sl = +o.sl || 0,
      sr = +o.sr || 0,
      m = {
        id: 'm-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
        date: o.date,
        adv: o.adv.trim(),
        loc: isNeutro(o.ph) ? 'Neutro' : away ? 'Fora' : 'Casa',
        gp: away ? sr : sl,
        gc: away ? sl : sr,
        c: (o.c || '').trim(),
        ph: o.ph || '',
        pg: pn(o.pg),
        pc: pn(o.pc),
        et: o.et ? 1 : 0,
        pl: draft,
        bn: BANCO,
      };
    d.m.push(m);
    BANCO = [];
    try {
      maybeMatchNews(m, S.cur);
    } catch (err) {
      console.error('Falha ao gerar notícia da partida', err);
    }
    try {
      calDone(m, f);
    } catch (err) {
      console.error('Falha ao atualizar calendário', err);
    }
    draft = {};
    FIFA_SUB = {};
    FIFA_MISS = [];
    FL = () => document.querySelector('[data-mi="' + (D().m.length - 1) + '"]');
  }
  if (k === 'p') {
    const b = {};
    [
      ['sj', 'j'],
      ['sg', 'g'],
      ['sa', 'a'],
      ['sy', 'y'],
      ['sr', 'r'],
    ].forEach(([x, f]) => {
      if (+o[x]) b[f] = +o[x];
    });
    if (o.sn !== undefined && o.sn !== '') b.n = +o.sn;
    const np = {
      n: o.n.trim(),
      nr: +o.nr || 0,
      nat: (o.nat || '').trim(),
      pos: o.pos,
      id: +o.id || 0,
      ov: +o.ov || 0,
      foot: o.foot,
      k: nk(),
    };
    if (Object.keys(b).length) np.base = b;
    if (o.sit === 'in' || o.sit === 'out') {
      np.emp = empMk(o.sit, o, o.ecl);
      if (o.sit === 'out') np.out = 'empout';
    }
    d.p.push(np);
  }
  if (k === 'r' && o.c.trim()) {
    const c = o.c.trim(),
      r = (o.r || '').trim(),
      x = d.res.find((y) => y.c === c);
    if (x) {
      if (r) {
        x.r = r;
        delete x.auto;
      }
    } else d.res.push({ c, r });
    if (norm(r) === 'campeao') upsertChampion(S.cur, c, S.club);
    else
      d.champs = (d.champs || []).filter(
        (y) => !(norm(y.competition) === norm(c) && norm(y.club) === norm(S.club)),
      );
  }
  if (k === 't') {
    const sw = o.tipo === 'troca' ? 's' + Date.now().toString(36) : '';
    if (sw && !(o.j || '').trim()) return false;
    for (const x of sw
      ? [
          { ...o, tipo: 'venda', v: o.dir === 'rec' ? o.v : 0 },
          { ...o, tipo: 'compra', v: o.dir === 'rec' ? 0 : o.v },
        ]
      : [o]) {
      const o = x;
      const inn = o.tipo === 'compra' || o.tipo === 'empin';
      let nm, pk, player;
      if (inn) {
        nm = o.j.trim();
        const np = {
          n: nm,
          nr: +o.nr || 0,
          nat: (o.nat || '').trim(),
          pos: o.pos,
          id: +o.id || 0,
          ov: +o.ov || 0,
          foot: o.foot,
          k: nk(),
          ent: o.tipo,
        };
        if (o.tipo === 'empin') np.emp = empMk('in', o, o.cl);
        d.p.push(np);
        pk = np.k;
        player = np;
      } else {
        const q = d.p.find((x) => String(x.k) === o.jk);
        if (!q) return false;
        q.out = o.tipo;
        if (o.tipo === 'empout') q.emp = empMk('out', o, o.cl);
        nm = q.n;
        pk = q.k;
        player = q;
      }
      const transfer = {
        id: 't-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
        tipo: o.tipo,
        j: nm,
        cl: (o.cl || '').trim(),
        v: num(o.v),
        pk,
      };
      if (o.tipo === 'empin' || o.tipo === 'empout') {
        const e = empMk(o.tipo === 'empin' ? 'in' : 'out', o, o.cl);
        transfer.emp = { m: e.m, opt: e.opt, ov: e.ov };
      }
      if (sw) transfer.sw = sw;
      d.t.push(transfer);
      maybeTransferNews(S.cur, transfer, player || {});
    }
    if (k === 'm' && event && event.submitter && event.submitter.value === 'again') fo.m = true;
  }
  save();
  render();
  return false;
}
let seasonDeleteConfirm = null;
function delSeason(s) {
  if (seasonDeleteConfirm !== s) {
    seasonDeleteConfirm = s;
    render();
    return;
  }
  seasonDeleteConfirm = null;
  mark('Temporada apagada');
  delete S.data[s];
  S.order = S.order.filter((x) => x !== s);
  if (S.cur === s) S.cur = S.order[S.order.length - 1];
  save();
  render();
}
// Balão flutuante de confirmação ao lado do botão tocado.
let BUB = null;
function closeBub() {
  const b = document.getElementById('bub');
  if (b) b.remove();
  BUB = null;
}
function bub(msg, fn, ok) {
  const ev = window.event,
    t = ev && ev.target && ev.target.closest ? ev.target.closest('button') : null;
  if (!t) {
    if (confirm(msg)) fn();
    return;
  }
  closeBub();
  const b = document.createElement('div');
  b.id = 'bub';
  b.setAttribute('role', 'alertdialog');
  b.style.cssText =
    'position:fixed;z-index:9999;background:#1b252e;color:#eef2f5;border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:10px 12px;box-shadow:0 6px 24px rgba(0,0,0,.5);max-width:240px;font-size:14px';
  b.innerHTML = `<div style="margin-bottom:8px">${esc(msg)}</div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="sm" data-action="bubNo">Não</button><button type="button" class="btn" data-action="bubYes">${esc(ok || 'Apagar')}</button></div>`;
  document.body.appendChild(b);
  BUB = fn;
  const r = t.getBoundingClientRect(),
    w = b.offsetWidth,
    h = b.offsetHeight;
  let x = r.left - w - 8;
  if (x < 8) x = Math.min(r.right + 8, innerWidth - w - 8);
  b.style.left = Math.max(8, x) + 'px';
  b.style.top = Math.min(Math.max(8, r.top + r.height / 2 - h / 2), innerHeight - h - 8) + 'px';
}
function del(k, i) {
  bub('Apagar este item?', () => delGo(k, i));
}
function delGo(k, i) {
  mark(
    {
      m: 'Partida apagada',
      p: 'Jogador removido',
      t: 'Transferência apagada',
      res: 'Resultado apagado',
      aw: 'Prêmio apagado',
    }[k] || 'Item apagado',
  );
  D()[k].splice(i, 1);
  save();
  render();
}
function normalizeCareerData(x) {
  if (
    !x ||
    typeof x !== 'object' ||
    typeof x.cur !== 'string' ||
    !Array.isArray(x.order) ||
    !x.data ||
    typeof x.data !== 'object' ||
    !x.order.includes(x.cur) ||
    !x.data[x.cur]
  )
    return false;
  for (const se of x.order) {
    const d = x.data[se];
    if (!d || typeof d !== 'object') return false;
    for (const k of ['m', 'p', 't', 'res', 'aw', 'champs', 'news']) {
      if (d[k] == null) d[k] = [];
      if (!Array.isArray(d[k])) return false;
    }
  }
  return true;
}
let pendingRestore = null;
function prepareRestore(raw) {
  try {
    const box = document.getElementById('bk'),
      d = JSON.parse(raw == null ? (box ? box.value : '') : raw);
    let incoming = {},
      legacy = null;
    if (d && d.v === 2) {
      if (
        !d.ix ||
        !Array.isArray(d.ix.list) ||
        !d.ix.list.length ||
        !d.ix.list.some((c) => c && c.id === d.ix.cur) ||
        !d.data ||
        typeof d.data !== 'object'
      )
        throw new Error('invalid');
      d.ix = Object.assign({}, d.ix, {
        list: d.ix.list.filter(
          (c) =>
            c &&
            (!c.arch || (d.arch && typeof d.arch[c.id] === 'string') || localStorage.getItem('arch-' + c.id)),
        ),
      });
      if (!d.ix.list.some((c) => c.id === d.ix.cur && !c.arch)) throw new Error('invalid');
      for (const c of d.ix.list) {
        if (c.arch) continue;
        const value = d.data[c.id];
        if (!normalizeCareerData(value)) throw new Error('invalid');
        incoming[keyOf(c.id)] = JSON.stringify(value);
      }
      if (d.clubDb && typeof d.clubDb === 'object')
        incoming[CLUB_DB_KEY] = JSON.stringify({
          clubs: Array.isArray(d.clubDb.clubs) ? d.clubDb.clubs : [],
          images: d.clubDb.images && typeof d.clubDb.images === 'object' ? d.clubDb.images : {},
          ts: Date.now(),
        });
      d.ix = Object.assign({}, d.ix, cloudKeep());
      incoming['carreiras-v1'] = JSON.stringify(d.ix);
    } else {
      legacy = mig(d);
      if (!normalizeCareerData(legacy)) throw new Error('invalid');
      incoming[keyOf(IX.cur)] = JSON.stringify(legacy);
    }
    pendingRestore = { d, incoming, legacy };
    bkm = 'Backup reconhecido. Confira e confirme a restauração abaixo.';
    render();
    return false;
  } catch (e) {
    pendingRestore = null;
    bkm =
      e && e.message === 'invalid'
        ? 'Backup incompatível ou incompleto. Nenhum dado foi alterado.'
        : 'Não foi possível ler este backup. Confira se o texto JSON está completo.';
    render();
    return false;
  }
}
function cancelRestore() {
  pendingRestore = null;
  pasteDraft = '';
  bkm = 'Restauração cancelada; os dados atuais foram mantidos.';
  render();
}
let RESTORE_OK = false;
async function commitRestore() {
  RESTORE_OK = false;
  if (!pendingRestore) return false;
  const { d, incoming, legacy } = pendingRestore,
    fromCloud = !!pendingRestore.cloud;
  pendingRestore = null;
  const previous = new Map(Object.keys(incoming).map((k) => [k, localStorage.getItem(k)]));
  try {
    // Salva no localStorage com imagens limpas para garantir cota livre
    try {
      for (const [k, v] of Object.entries(incoming)) {
        if (k === CLUB_DB_KEY) {
          try {
            const parsed = JSON.parse(v);
            localStorage.setItem(
              k,
              JSON.stringify({ clubs: parsed.clubs || [], images: {}, ts: Date.now() }),
            );
          } catch (_) {
            localStorage.setItem(k, v);
          }
        } else if (k.startsWith('carreira-') || k === KEY) {
          try {
            const parsed = JSON.parse(v);
            parsed.img = {};
            localStorage.setItem(k, JSON.stringify(parsed));
          } catch (_) {
            localStorage.setItem(k, v);
          }
        } else {
          localStorage.setItem(k, v);
        }
      }
    } catch (e) {
      for (const [k, v] of previous) {
        try {
          if (v == null) localStorage.removeItem(k);
          else localStorage.setItem(k, v);
        } catch (_) {}
      }
      throw e;
    }

    if (d && d.v === 2 && !fromCloud) {
      const keepIds = new Set(d.ix.list.filter((c) => !c.arch).map((c) => c.id));
      IX.list.forEach((c) => {
        if (!keepIds.has(c.id) && !c.arch) {
          try {
            localStorage.removeItem(keyOf(c.id));
          } catch (_) {}
          try {
            delete CAREER_IMGS[c.id];
            idbDelPrefix('c:' + c.id + ':');
          } catch (_) {}
        }
      });
    }
    let imgFail = false;
    try {
      // Salva imagens no IndexedDB e em memória para não inflar o localStorage
      if (d && d.v === 2) {
        if (d.clubDb && d.clubDb.images && typeof d.clubDb.images === 'object') {
          CLUB_DB.images = CLUB_DB.images || {};
          for (const [k, v] of Object.entries(d.clubDb.images)) {
            if (typeof v === 'string' && v.startsWith('data:image/')) {
              CLUB_DB.images[k] = v;
              if (!(await idbPutImg('club:' + k, v))) imgFail = true;
            }
          }
        }
        if (d.data && typeof d.data === 'object') {
          for (const [cid, cval] of Object.entries(d.data)) {
            if (cval && cval.img && typeof cval.img === 'object') {
              CAREER_IMGS[cid] = CAREER_IMGS[cid] || {};
              for (const [ik, iv] of Object.entries(cval.img)) {
                if (typeof iv === 'string' && iv.startsWith('data:image/')) {
                  CAREER_IMGS[cid][ik] = iv;
                  if (!(await idbPutImg('c:' + cid + ':' + ik, iv))) imgFail = true;
                  if (cid === d.ix.cur) {
                    S.img = S.img || {};
                    S.img[ik] = iv;
                  }
                }
              }
            }
          }
        }
      } else if (legacy && legacy.img) {
        S.img = S.img || {};
        for (const [ik, iv] of Object.entries(legacy.img)) {
          if (typeof iv === 'string' && iv.startsWith('data:image/')) {
            S.img[ik] = iv;
            if (!(await idbPutImg('c:' + IX.cur + ':' + ik, iv))) imgFail = true;
          }
        }
      }
    } catch (_) {
      imgFail = true;
    }
    if (d && d.v === 2) {
      if (d.clubDb) {
        CLUB_DB.clubs = Array.isArray(d.clubDb.clubs) ? d.clubDb.clubs : [];
        CLUB_DB.off = Array.isArray(d.clubDb.off) ? d.clubDb.off : [];
        CLUB_DB.images = CLUB_DB.images || d.clubDb.images || {};
      }
      try {
        Object.entries(d.arch || {}).forEach(([id, r]) => localStorage.setItem('arch-' + id, r));
      } catch (_) {}
      const keepA = IX.list.filter((c) => c.arch);
      IX = d.ix;
      try {
        keepA.forEach((c) => {
          if (!IX.list.find((x) => x.id === c.id)) IX.list.push(c);
        });
      } catch (_) {}
      loadCur();
      if (CAREER_IMGS[IX.cur]) S.img = Object.assign({}, S.img || {}, CAREER_IMGS[IX.cur]);
    } else {
      S = legacy;
      fix();
      syncName();
    }
    draft = {};
    editK = null;
    openM = null;
    pasteDraft = '';
    bkm = imgFail
      ? 'Backup restaurado, mas algumas imagens não puderam ser salvas. Restaure de novo ou adicione-as pelo app.'
      : 'Backup restaurado com sucesso!';
    RESTORE_OK = true;
    render();
    return false;
  } catch (e) {
    bkm =
      e && e.name === 'QuotaExceededError'
        ? 'O armazenamento deste navegador está cheio. Exporte os dados atuais antes de liberar espaço e tente novamente.'
        : 'Não foi possível concluir a restauração: ' + ((e && e.message) || 'Erro desconhecido');
    render();
    return false;
  }
}
applyTema();
var READY = true;
fix();
if (IX.skipMenu && !careerInfo(IX.cur).vazia) MENU = false;
render();
protectStorage();
try {
  if (S && S.hxv !== 1) {
    const d = S.data[S.cur];
    NEWS_QUIET = true;
    SEQC = careerSeq();
    (d.m || []).forEach((m) => {
      if (m.id) milestoneNews(m, S.cur);
    });
    SEQC = null;
    NEWS_QUIET = false;
    S.hxv = 1;
    save();
  }
} catch (e) {
  NEWS_QUIET = false;
  SEQC = null;
}
shareImgs();
(async () => {
  try {
    const all = await idbGetAllImgs(),
      ids = new Set(IX.list.map((c) => c.id));
    for (const k of Object.keys(all)) {
      if (k.startsWith('c:') && !ids.has(k.split(':')[1])) await idbDelImg(k);
    }
  } catch (e) {}
})();
waitMediaReady();
setTimeout(() => {
  if (cloudIn() && IX.cloudAuto !== false) cloudSync(true);
}, 5000);
document.addEventListener('visibilitychange', () => {
  if (!cloudIn() || IX.cloudAuto === false) return;
  if (document.hidden) {
    if (IX.cloudDirty) cloudSync(true);
  } else if (!IX.cloudDirty && Date.now() - CL.last > 60000) cloudSync(true);
});

function fabSync() {
  let c = document.getElementById('aifab');
  const win = document.getElementById('aim');
  if (win && (MENU || AIC !== IX.cur)) win.remove();
  if (MENU) {
    if (c) c.remove();
  } else if (!c) {
    c = document.createElement('button');
    c.id = 'aifab';
    c.className = 'fab';
    c.type = 'button';
    c.dataset.action = 'ai';
    c.dataset.op = 'open';
    c.setAttribute('aria-label', 'Assistente');
    c.textContent = '💬';
    document.body.appendChild(c);
  }
  const fab = document.getElementById('aifab');
  if (fab) fab.classList.toggle('min', aiMin());
  let b = document.getElementById('fab');
  let on = true;
  try {
    on = localStorage.getItem('fab') !== '0';
  } catch (e) {}
  if (!on || MENU || tab === 'partidas') {
    if (b) b.remove();
    return;
  }
  if (!b) {
    b = document.createElement('button');
    b.id = 'fab';
    b.className = 'fab';
    b.type = 'button';
    b.setAttribute('aria-label', 'Registrar partida');
    b.textContent = '＋ Partida';
    b.onclick = () => {
      tab = 'partidas';
      sub.pm = 'r';
      fo.m = true;
      render();
      window.scrollTo(0, 0);
    };
    document.body.appendChild(b);
  }
}
(function () {
  const r0 = render;
  render = function () {
    r0.apply(this, arguments);
    try {
      fabSync();
    } catch (e) {}
  };
})();
// ===== Leitura de print do FIFA 22 direto no navegador =====
// Lê a tela "Desempenho Individual" / "Player Performance" a partir de um print
// colado (Ctrl+V), arrastado ou escolhido pelo botão — sem instalar nada.
const fifaTok = (s) =>
  norm(s)
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
function fifaLev(a, b) {
  if (a === b) return 0;
  const m = a.length,
    n = b.length;
  if (!m || !n) return m || n;
  let p = [...Array(n + 1).keys()];
  for (let i = 1; i <= m; i++) {
    const c = [i];
    for (let j = 1; j <= n; j++)
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[n];
}
function fifaScore(fifaNome, appNome) {
  const ft = fifaTok(fifaNome),
    at = fifaTok(appNome);
  if (!ft.length || !at.length) return 0;
  const ini = ft.length > 1 && ft[0].length === 1 ? ft[0] : '',
    sob = (ini ? ft.slice(1) : ft).filter((t) => t !== 'jr' && t !== 'junior').join(''),
    full = at.join(''),
    atS = at.filter((t) => t !== 'jr' && t !== 'junior');
  if (!sob) return 0;
  if (ft.join('') === full) return 100;
  const bonus = ini && at.length > 1 && at[0][0] === ini ? 5 : 0;
  for (let k = 1; k <= atS.length; k++) if (atS.slice(-k).join('') === sob) return 90 + bonus;
  if (atS.some((t) => t === sob) || (full.includes(sob) && sob.length >= 4)) return 75 + bonus;
  if (sob.includes(atS.join('')) && atS.join('').length >= 4) return 70;
  for (let k = 1; k <= Math.min(3, atS.length); k++) {
    const cand = atS.slice(-k).join('');
    if (!cand) continue;
    const d = fifaLev(sob, cand),
      r = 1 - d / Math.max(sob.length, cand.length);
    if (r >= (bonus ? 0.7 : 0.78)) return Math.round(58 + r * 15) + bonus;
  }
  const fLast = ft.slice(-1)[0] || '';
  if (fLast.length >= 4) {
    for (let k = 1; k <= Math.min(2, atS.length); k++) {
      const cand = atS.slice(-k).join('');
      if (cand.length >= 4 && 1 - fifaLev(fLast, cand) / Math.max(fLast.length, cand.length) >= 0.78)
        return 62;
    }
  }
  return 0;
}
const fifaKey = (s) => fifaTok(s).join('');
function fifaPair(jog) {
  const elenco = D().p.filter((p) => !p.out),
    saved = (S && S.fifaMap) || {},
    pares = [];
  const usadoJ = new Set(),
    usadoP = new Set(),
    map = new Map();
  jog.forEach((j, i) => {
    const pk = saved[fifaKey(j.nome)];
    const p = pk != null && elenco.find((x) => String(x.k) === String(pk));
    if (p && !usadoP.has(p.k)) {
      usadoJ.add(i);
      usadoP.add(p.k);
      map.set(i, p);
    }
  });
  jog.forEach((j, i) => {
    if (usadoJ.has(i)) return;
    elenco.forEach((p) => {
      if (usadoP.has(p.k)) return;
      const s = fifaScore(j.nome, p.n);
      if (s >= 70) pares.push({ i, p, s });
    });
  });
  pares.sort((a, b) => b.s - a.s);
  pares.forEach((x) => {
    if (usadoJ.has(x.i) || usadoP.has(x.p.k)) return;
    usadoJ.add(x.i);
    usadoP.add(x.p.k);
    map.set(x.i, x.p);
  });
  return map;
}
let FIFA_WORKER = null,
  FIFA_BUSY = false,
  FIFA_SUB = {},
  FIFA_MISS = [];
function fifaBind(idx, pk) {
  const j = FIFA_MISS[idx];
  if (!j || !pk) return;
  const p = D().p.find((x) => String(x.k) === String(pk));
  if (!p) return;
  S.fifaMap = S.fifaMap || {};
  S.fifaMap[fifaKey(j.nome)] = p.k;
  save();
  const L = LX('n'),
    o = L[p.k] || { y: 0, r: 0, min: dMin('n'), def: 0 };
  L[p.k] = { ...o, g: j.g, a: j.a, n: Math.min(10, Math.max(NOTA_MIN, j.nota)) };
  if (j.sub) FIFA_SUB[p.k] = j.sub;
  else delete FIFA_SUB[p.k];
  FIFA_MISS.splice(idx, 1);
  const det = document.querySelector('#mf .match-advanced');
  if (det) det.open = true;
  if (document.getElementById('picked-n')) refreshPicked('n');
  fifaRenderMiss();
}
function fifaRenderMiss() {
  const box = document.getElementById('fifa-print-miss');
  if (!box) return;
  if (!FIFA_MISS.length) {
    box.innerHTML = '';
    return;
  }
  const opts = D()
    .p.filter((p) => !p.out)
    .sort(posCmp)
    .map((p) => `<option value="${p.k}">${esc(p.n)} (${esc(p.pos || '')})</option>`)
    .join('');
  box.innerHTML = FIFA_MISS.map(
    (j, idx) =>
      `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px"><span class="sub" style="color:var(--loss)">Não achei <b>${esc(j.nome)}</b> (nota ${j.nota.toFixed(1)}):</span><select data-action="run" data-on="change" data-fn="fifaBind" data-n="${idx}" data-val="1" style="max-width:210px;padding:3px 6px"><option value="">Vincular ao jogador…</option>${opts}</select></div>`,
  ).join('');
}
function fifaSetMin(c, k, v, f = 'min') {
  const L = LX(c);
  if (!L[k]) return;
  L[k][f] = f === 'def' ? Math.max(0, Math.round(+v) || 0) : Math.min(120, Math.max(1, Math.round(+v) || dMin(c)));
}
function fifaDetectSubs(ctx, W, H, y0Base, hBase) {
  const sx = W / 1024,
    sy = H / 575,
    x0 = Math.floor(204 * sx),
    w = Math.max(4, Math.floor(20 * sx)),
    nx = Math.floor(104 * sx),
    nw = Math.max(8, Math.floor(90 * sx)),
    out = [];
  for (let i = 0; i < 12; i++) {
    const y0 = Math.floor((y0Base + i * hBase + 2) * sy),
      h = Math.max(4, Math.floor((hBase - 4) * sy));
    const d = ctx.getImageData(x0, y0, w, h).data;
    let seta = 0;
    for (let k = 0; k < d.length; k += 4) {
      const r = d[k],
        g = d[k + 1],
        b = d[k + 2];
      if ((g > 135 && r < 110 && b < 110) || (r > 150 && g < 100 && b < 100)) seta++;
    }
    if (seta < 5) {
      out.push('');
      continue;
    }
    const nd = ctx.getImageData(nx, y0, nw, h).data;
    let br = 0;
    for (let k = 0; k < nd.length; k += 4) if (Math.max(nd[k], nd[k + 1], nd[k + 2]) > 215) br++;
    out.push(br / (nd.length / 4) < 0.015 ? 'out' : 'in');
  }
  return out;
}
// Compara gols e assistências lidos com o placar do seu time; usado pela foto e pelo print.
function fifaConfereGols() {
  const f = document.getElementById('mf');
  if (!f || !f.elements.sl || !f.elements.sr) return [];
  const away = f.elements.away && f.elements.away.value === '1',
    own = (away ? +f.elements.sr.value : +f.elements.sl.value) || 0;
  let sg = 0,
    sa = 0;
  Object.values(LX('n')).forEach((x) => {
    sg += +x.g || 0;
    sa += +x.a || 0;
  });
  if (sg !== own && (sg > 0 || own > 0))
    return ['⚠️ Gols lidos: ' + sg + '; placar do seu time: ' + own + '. Confira os gols.'];
  if (sa > sg) return ['⚠️ Há mais assistências (' + sa + ') que gols (' + sg + '). Confira.'];
  return [];
}
function fifaMsg(txt, err) {
  const el = document.getElementById('fifa-print-msg');
  if (el) {
    el.textContent = txt || '';
    el.style.color = err ? 'var(--loss)' : '';
  }
}
function fifaLoadScript(src) {
  return new Promise((res, rej) => {
    if (window.Tesseract) return res();
    const sc = document.createElement('script');
    sc.src = src;
    sc.onload = res;
    sc.onerror = () => rej(new Error('Sem internet para carregar o leitor de imagem.'));
    document.head.appendChild(sc);
  });
}
async function fifaWorker() {
  clearTimeout(FIFA_OCR_T);
  if (FIFA_WORKER) return FIFA_WORKER;
  await fifaLoadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
  FIFA_WORKER = await Tesseract.createWorker('eng', 1, {});
  return FIFA_WORKER;
}
function fifaFindTitleDy(ctx, W, H) {
  const sx = W / 1024,
    sy = H / 575,
    x0 = Math.floor(20 * sx),
    y0 = Math.floor(20 * sy),
    w = Math.max(1, Math.floor(300 * sx)),
    h = Math.max(1, Math.floor(75 * sy));
  const d = ctx.getImageData(x0, y0, w, h).data;
  let minY = 1e9,
    maxY = -1;
  for (let y = 0; y < h; y++) {
    let vivos = 0;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4,
        r = d[i],
        g = d[i + 1],
        b = d[i + 2],
        mx = Math.max(r, g, b);
      if (mx > 170 && (mx - Math.min(r, g, b)) / mx > 0.55) vivos++;
    }
    if (vivos / w > 0.03) {
      if (y < minY) minY = y;
      maxY = y;
    }
  }
  if (maxY < 0) return null;
  return (minY + maxY) / 2 / sy + 20 - 44;
}
function fifaPrepCol(srcCanvas, W, H, x0r, x1r, y0Base, hBase) {
  const sx = W / 1024,
    sy = H / 575,
    esc = 3,
    N = 12;
  const cw = Math.max(1, Math.round((x1r - x0r) * sx) * esc),
    ch = Math.max(1, Math.round((hBase - 4) * sy) * esc),
    passo = ch * 2;
  const out = document.createElement('canvas');
  out.width = cw + 40;
  out.height = passo * N + ch;
  const octx = out.getContext('2d');
  octx.fillStyle = '#fff';
  octx.fillRect(0, 0, out.width, out.height);
  const tmp = document.createElement('canvas');
  tmp.width = cw;
  tmp.height = ch;
  const tctx = tmp.getContext('2d');
  tctx.imageSmoothingEnabled = true;
  tctx.imageSmoothingQuality = 'high';
  for (let i = 0; i < N; i++) {
    const sy0 = (y0Base + i * hBase + 2) * sy,
      sh = (hBase - 4) * sy;
    tctx.drawImage(srcCanvas, x0r * sx, sy0, (x1r - x0r) * sx, sh, 0, 0, cw, ch);
    const img = tctx.getImageData(0, 0, cw, ch),
      d = img.data,
      n = cw * ch,
      vals = new Uint8Array(n);
    let maxV = 0,
      azuis = 0;
    for (let k = 0; k < n; k++) if (d[k * 4 + 2] > 180 && d[k * 4] < 90 && d[k * 4 + 1] < 130) azuis++;
    // linha selecionada: no fundo azul vivo o canal azul esconde o texto branco, então é ignorado
    const sel = azuis > n * 0.5;
    for (let k = 0; k < n; k++) {
      const v = Math.max(d[k * 4], d[k * 4 + 1], sel ? 0 : d[k * 4 + 2]);
      vals[k] = v;
      if (v > maxV) maxV = v;
    }
    const s = Uint8Array.from(vals).sort(),
      med = s[n >> 1],
      inv = med > 128;
    const med2 = inv ? 255 - med : med;
    let max2 = 0;
    if (inv) {
      for (let k = 0; k < n; k++) {
        const v = 255 - vals[k];
        vals[k] = v;
        if (v > max2) max2 = v;
      }
    } else max2 = maxV;
    const lim = Math.max(70, (max2 + med2) >> 1);
    for (let k = 0; k < n; k++) {
      const c = vals[k] > lim ? 0 : 255;
      d[k * 4] = c;
      d[k * 4 + 1] = c;
      d[k * 4 + 2] = c;
      d[k + 3] = 255;
    }
    tctx.putImageData(img, 0, 0);
    octx.drawImage(tmp, 20, i * passo + (ch >> 1));
  }
  return { canvas: out, passo, N };
}
async function fifaReadCol(worker, prep, whitelist) {
  await worker.setParameters({ tessedit_pageseg_mode: '6', tessedit_char_whitelist: whitelist || '' });
  const res = await worker.recognize(prep.canvas, {}, { blocks: true });
  const out = Array(prep.N).fill('');
  const d = (res && res.data) || {};
  let items = d.lines;
  if ((!items || !items.length) && d.blocks) {
    items = [];
    d.blocks.forEach((b) =>
      (b.paragraphs || []).forEach((p) => (p.lines || []).forEach((l) => items.push(l))),
    );
  }
  if ((!items || !items.length) && d.words) items = d.words;
  (items || []).forEach((ln) => {
    const txt = (ln.text || '').trim();
    if (!txt || !ln.bbox) return;
    const idx = Math.floor((ln.bbox.y0 + ln.bbox.y1) / 2 / prep.passo);
    if (idx >= 0 && idx < prep.N) out[idx] = (out[idx] + ' ' + txt).trim();
  });
  return out;
}
function fifaParseNota(txt) {
  const t = String(txt || '')
    .toUpperCase()
    .replace(/,/g, '.');
  if (t.includes('N') || t.includes('/')) return null;
  const ok = (v) => (v >= 3 && v <= 10 ? Math.round(v * 10) / 10 : null),
    tk = t.match(/\d{1,2}\.\d(?!\d)/g);
  if (tk) return tk.length === 1 ? ok(parseFloat(tk[0])) : null;
  const ds = t.match(/\d+/g) || [];
  if (ds.length !== 1) return null;
  const d = ds[0];
  if (d === '10' || d === '100') return 10;
  return d.length === 2 ? ok(parseFloat(d[0] + '.' + d[1])) : null;
}
function fifaParseInt(txt) {
  const m = String(txt || '').match(/\d+/),
    v = m ? +m[0] : 0;
  return v > 9 ? 0 : v;
}
async function fifaReadPrint(file) {
  if (FIFA_BUSY || !file) return;
  FIFA_BUSY = true;
  fifaMsg('⏳ Lendo print do FIFA… (na primeira vez demora alguns segundos)');
  try {
    const bmp = await createImageBitmap(file);
    const cv = document.createElement('canvas');
    cv.width = bmp.width;
    cv.height = bmp.height;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(bmp, 0, 0);
    if (bmp.close) bmp.close();
    if (cv.width / Math.max(1, cv.height) < 1.45) {
      fifaMsg('Tire o print da tela inteira do jogo (Print Screen), sem recortar só a tabela.', true);
      FIFA_BUSY = false;
      return;
    }
    const dy = fifaFindTitleDy(ctx, cv.width, cv.height);
    if (dy == null) {
      fifaMsg(
        'Não achei a tela "Desempenho Individual" nesse print (' + cv.width + 'x' + cv.height + ').',
        true,
      );
      FIFA_BUSY = false;
      return;
    }
    const escY = (575 - Math.max(0, dy)) / 575,
      y0Base = 188 * escY + dy,
      hBase = 26.2 * escY;
    const w = await fifaWorker();
    const nomes = await fifaReadCol(w, fifaPrepCol(cv, cv.width, cv.height, 102, 206, y0Base, hBase), '');
    const notas = await fifaReadCol(
      w,
      fifaPrepCol(cv, cv.width, cv.height, 222, 264, y0Base, hBase),
      '0123456789.,ND/A',
    );
    const gols = await fifaReadCol(
      w,
      fifaPrepCol(cv, cv.width, cv.height, 266, 294, y0Base, hBase),
      '0123456789',
    );
    const assts = await fifaReadCol(
      w,
      fifaPrepCol(cv, cv.width, cv.height, 302, 338, y0Base, hBase),
      '0123456789',
    );
    const subs = fifaDetectSubs(ctx, cv.width, cv.height, y0Base, hBase);
    const jog = [];
    for (let i = 0; i < 12; i++) {
      const nome = nomes[i].replace(/^[\s|._-]+|[\s|._-]+$/g, '');
      if (nome.length < 2) continue;
      jog.push({
        nome,
        nota: fifaParseNota(notas[i]),
        g: fifaParseInt(gols[i]),
        a: fifaParseInt(assts[i]),
        sub: subs[i] || '',
      });
    }
    fifaAplicar(jog, cv.width + 'x' + cv.height);
  } catch (e) {
    fifaMsg('Erro ao ler o print: ' + ((e && e.message) || e), true);
  }
  FIFA_BUSY = false;
  fifaOcrIdle();
}
// Grava no registro as linhas lidas (print) ou coladas (texto do Claude): pareia os nomes, preenche e confere com o placar.
function fifaAplicar(jog, dim) {
  const map = fifaPair(jog),
    L = LX('n');
  FIFA_MISS = [];
  let n = 0;
  jog.forEach((j, i) => {
    const p = map.get(i);
    if (!p) {
      if (j.nota != null) FIFA_MISS.push(j);
      return;
    }
    if (j.nota == null) return;
    const o = L[p.k] || { y: 0, r: 0, min: dMin('n'), def: 0 };
    L[p.k] = { ...o, g: j.g, a: j.a, n: Math.min(10, Math.max(NOTA_MIN, j.nota)) };
    if (j.min > 0) L[p.k].min = Math.min(120, Math.max(1, Math.round(j.min)));
    if (j.sub) FIFA_SUB[p.k] = j.sub;
    else delete FIFA_SUB[p.k];
    n++;
  });
  if (n) {
    const det = document.querySelector('#mf .match-advanced');
    if (det) det.open = true;
    if (document.getElementById('picked-n')) refreshPicked('n');
  }
  fifaRenderMiss();
  if (!n && !FIFA_MISS.length) fifaMsg('Li 0 linhas' + (dim ? ' (' + dim + ')' : '') + '.', true);
  else if (!n) fifaMsg('Nenhum nome bateu direto com ' + S.club + '. Vincule abaixo uma vez só:', true);
  else {
    const av = fifaConfereGols();
    fifaMsg(
      '✅ ' +
        n +
        ' jogadores preenchidos!' +
        (FIFA_MISS.length ? ' Vincule os que faltaram abaixo:' : ' Confira abaixo e salve.') +
        (av.length ? ' ' + av.join(' ') : ''),
      av.length > 0,
    );
  }
}
// Importa o texto que o Claude devolve a partir do print: JSON {"jogadores":[{nome,nota,gols,assistencias,minutos}]} ou linhas "nome; nota; gols; assist; minutos".
function fifaImportar(txt) {
  const num = (v) => {
    const x = parseFloat(String(v == null ? '' : v).replace(',', '.'));
    return isNaN(x) ? null : x;
  };
  let jog = [];
  try {
    const m = String(txt).match(/[\[{][\s\S]*[\]}]/);
    if (m) {
      let o = JSON.parse(m[0]);
      if (!Array.isArray(o)) o = o.jogadores || [];
      jog = o.map((x) => ({
        nome: String(x.nome || '').trim(),
        nota: num(x.nota),
        g: Math.max(0, num(x.gols) || 0),
        a: Math.max(0, num(x.assistencias) || 0),
        min: num(x.minutos),
        sub: '',
      }));
    }
  } catch (e) {}
  if (!jog.length)
    String(txt)
      .split('\n')
      .forEach((l) => {
        const c = l.split(/[;|\t]/).map((t) => t.trim());
        if (c.length >= 3 && c[0] && num(c[1]) != null)
          jog.push({
            nome: c[0],
            nota: num(c[1]),
            g: Math.max(0, num(c[2]) || 0),
            a: Math.max(0, num(c[3]) || 0),
            min: num(c[4]),
            sub: '',
          });
      });
  jog = jog.filter((x) => x.nome);
  if (!jog.length) {
    fifaMsg('Não entendi o texto colado. Use o formato que o Claude enviou.', true);
    return false;
  }
  fifaAplicar(jog, '');
  return true;
}
function fifaHandleFiles(files) {
  if (files && files[0]) fifaReadPrint(files[0]);
}
document.addEventListener('paste', (e) => {
  if (MENU || tab !== 'partidas' || sub.pm === 'e' || sub.pm === 'c') return;
  const items = (e.clipboardData && e.clipboardData.items) || [];
  for (const it of items) {
    if (it.type && it.type.startsWith('image/')) {
      const f = it.getAsFile();
      if (f) {
        e.preventDefault();
        fo.m = true;
        if (!document.getElementById('mf')) render();
        setTimeout(() => fifaReadPrint(f), 50);
        return;
      }
    }
  }
});

// ===== Leitura ao vivo pela câmera (sem tirar nem salvar foto) =====
let CAM_STREAM = null,
  CAM_TIMER = null,
  CAM_SCANNING = false,
  CAM_PAUSED = false,
  CAM_FACING = 'environment',
  CAM_ZOOM = 1,
  CAM_PREV = null,
  CAM_SKIP = 0,
  CAM_HITS = {},
  CAM_MISS_SEEN = {},
  CAM_RES = { w: 1280, h: 720 },
  FOTO_SES = null,
  BIN_ADJ = 0;
let FIFA_POOL = null,
  FIFA_POOL_PROM = null,
  FIFA_OCR_T = null;
// Desliga os motores de leitura (memória) depois de 1 minuto sem uso; voltam a carregar quando precisar.
function fifaOcrIdle() {
  clearTimeout(FIFA_OCR_T);
  FIFA_OCR_T = setTimeout(async () => {
    if (FIFA_BUSY || document.getElementById('fifa-cam-root') || (FIFA_POOL_PROM && !FIFA_POOL)) {
      fifaOcrIdle();
      return;
    }
    const ws = new Set([FIFA_WORKER]);
    if (FIFA_POOL) ['wTxt', 'wNP', 'wGA'].forEach((k) => ws.add(FIFA_POOL[k]));
    FIFA_WORKER = null;
    FIFA_POOL = null;
    FIFA_POOL_PROM = null;
    for (const w of ws) {
      try {
        if (w) await w.terminate();
      } catch (e) {}
    }
  }, 60000);
}
const FIFA_POS_RE =
  /^(GOL|GK|ZAG|CB|LD|RB|LE|LB|ADD|RWB|ADE|LWB|ALD|ALE|VOL|CDM|MC|CM|MD|RM|ME|LM|MEI|CAM|PD|RW|PE|LW|SA|CF|CA|ST|ATA|TATA|YOU|RES|SUB)\b\s*/i;
const _hR = new Uint32Array(256),
  _hG = new Uint32Array(256),
  _hB = new Uint32Array(256),
  _hD = new Uint32Array(256);
function _pct256(h, target) {
  let a = 0;
  for (let i = 0; i < 256; i++) {
    a += h[i];
    if (a >= target) return i;
  }
  return 255;
}

// Binariza qualquer cor de texto (vermelho, laranja, amarelo, verde, cinza apagado de substituído ou preto)
// sobre qualquer cor de fundo (azul escuro, reflexo de TV, barra verde-limão, rosa Premier League, laranja Europa League)
function fifaBinarizeCellRGB(im, dw, dh) {
  const d = im.data,
    n = dw * dh,
    dists = new Uint8Array(n),
    padY = Math.min(6, dh >> 3);
  _hD.fill(0);
  for (let y = 0; y < dh; y++) {
    _hR.fill(0);
    _hG.fill(0);
    _hB.fill(0);
    const ro = y * dw;
    for (let x = 0; x < dw; x++) {
      const k = (ro + x) * 4;
      _hR[d[k]]++;
      _hG[d[k + 1]]++;
      _hB[d[k + 2]]++;
    }
    const bgR = _pct256(_hR, dw >> 1),
      bgG = _pct256(_hG, dw >> 1),
      bgB = _pct256(_hB, dw >> 1);
    for (let x = 0; x < dw; x++) {
      const k = (ro + x) * 4,
        dist = Math.max(Math.abs(d[k] - bgR), Math.abs(d[k + 1] - bgG), Math.abs(d[k + 2] - bgB));
      dists[ro + x] = dist;
      if (y >= padY && y < dh - padY) _hD[dist]++;
    }
  }
  const midN = Math.max(1, (dh - padY * 2) * dw),
    noise = _pct256(_hD, midN >> 1),
    peak = _pct256(_hD, Math.floor(midN * 0.996));
  const thr = Math.max(noise + 21 + BIN_ADJ, ((noise + peak) >> 1) + BIN_ADJ);
  for (let i = 0; i < n; i++) {
    const c = dists[i] > thr ? 0 : 255,
      k = i * 4;
    d[k] = c;
    d[k + 1] = c;
    d[k + 2] = c;
    d[k + 3] = 255;
  }
  {
    const y0 = padY,
      y1 = dh - padY,
      alt = y1 - y0;
    for (let x = 0; x < dw; x++) {
      let esc = 0;
      for (let y = y0; y < y1; y++) if (d[(y * dw + x) * 4] === 0) esc++;
      if (esc >= alt * 0.8)
        for (let y = 0; y < dh; y++) {
          const k = (y * dw + x) * 4;
          d[k] = d[k + 1] = d[k + 2] = 255;
        }
    }
  }
}

function fifaBinarizeStripRGB(srcCanvas, sx, sw, H, bh) {
  const out = document.createElement('canvas');
  out.width = sw + 24;
  out.height = H + 24;
  const octx = out.getContext('2d');
  octx.fillStyle = '#fff';
  octx.fillRect(0, 0, out.width, out.height);
  const tmp = document.createElement('canvas');
  tmp.width = sw;
  tmp.height = H;
  const tctx = tmp.getContext('2d', { willReadFrequently: true });
  tctx.drawImage(srcCanvas, sx, 0, sw, H, 0, 0, sw, H);
  const im = tctx.getImageData(0, 0, sw, H),
    d = im.data,
    dists = new Uint8Array(sw * H);
  for (let y = 0; y < H; y++) {
    _hR.fill(0);
    _hG.fill(0);
    _hB.fill(0);
    const ro = y * sw;
    for (let x = 0; x < sw; x++) {
      const k = (ro + x) * 4;
      _hR[d[k]]++;
      _hG[d[k + 1]]++;
      _hB[d[k + 2]]++;
    }
    const bgR = _pct256(_hR, sw >> 1),
      bgG = _pct256(_hG, sw >> 1),
      bgB = _pct256(_hB, sw >> 1);
    for (let x = 0; x < sw; x++) {
      const k = (ro + x) * 4;
      dists[ro + x] = Math.max(Math.abs(d[k] - bgR), Math.abs(d[k + 1] - bgG), Math.abs(d[k + 2] - bgB));
    }
  }
  const bandH = bh || 30;
  for (let by = 0; by < H; by += bandH) {
    const yEnd = Math.min(H, by + bandH),
      n = (yEnd - by) * sw;
    _hD.fill(0);
    for (let y = by; y < yEnd; y++) {
      const ro = y * sw;
      for (let x = 0; x < sw; x++) _hD[dists[ro + x]]++;
    }
    const noise = _pct256(_hD, n >> 1),
      peak = _pct256(_hD, Math.floor(n * 0.992)),
      thr = Math.max(noise + 20, (noise + peak) >> 1);
    for (let y = by; y < yEnd; y++) {
      const ro = y * sw;
      for (let x = 0; x < sw; x++) {
        const k = (ro + x) * 4,
          c = dists[ro + x] > thr ? 0 : 255;
        d[k] = c;
        d[k + 1] = c;
        d[k + 2] = c;
        d[k + 3] = 255;
      }
    }
  }
  tctx.putImageData(im, 0, 0);
  octx.drawImage(tmp, 12, 12);
  return out;
}

async function fifaWarmPool() {
  clearTimeout(FIFA_OCR_T);
  if (FIFA_POOL) return FIFA_POOL;
  if (FIFA_POOL_PROM) return FIFA_POOL_PROM;
  FIFA_POOL_PROM = (async () => {
    await fifaLoadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
    const wTxt = await fifaWorker();
    await wTxt.setParameters({ tessedit_pageseg_mode: '6', tessedit_char_whitelist: '' });
    let wNP = wTxt,
      wGA = wTxt,
      ded = false;
    try {
      const [a, b] = await Promise.all([
        Tesseract.createWorker('eng', 1, {}),
        Tesseract.createWorker('eng', 1, {}),
      ]);
      await Promise.all([
        a.setParameters({ tessedit_pageseg_mode: '6', tessedit_char_whitelist: '0123456789.,ND/A' }),
        b.setParameters({ tessedit_pageseg_mode: '6', tessedit_char_whitelist: '0123456789' }),
      ]);
      wNP = a;
      wGA = b;
      ded = true;
    } catch (e) {}
    FIFA_POOL = { wTxt, wNP, wGA, ded };
    return FIFA_POOL;
  })();
  try {
    return await FIFA_POOL_PROM;
  } catch (e) {
    FIFA_POOL_PROM = null;
    throw e;
  }
}

async function fifaReadFixed(wk, prep) {
  const res = await wk.recognize(prep.canvas, {}, { blocks: true });
  const out = Array(prep.N).fill(''),
    d = (res && res.data) || {};
  let items = d.lines;
  if ((!items || !items.length) && d.blocks) {
    items = [];
    d.blocks.forEach((b) =>
      (b.paragraphs || []).forEach((p) => (p.lines || []).forEach((l) => items.push(l))),
    );
  }
  if ((!items || !items.length) && d.words) items = d.words;
  (items || []).forEach((ln) => {
    const txt = (ln.text || '').trim();
    if (!txt || !ln.bbox) return;
    const idx = Math.floor((ln.bbox.y0 + ln.bbox.y1) / 2 / prep.passo);
    if (idx >= 0 && idx < prep.N) out[idx] = (out[idx] + ' ' + txt).trim();
  });
  return out;
}

function fifaNotaCor(ctx, W, H, r) {
  const x0 = Math.floor(W * 0.51),
    w0 = Math.max(8, Math.floor(W * 0.18)),
    y0 = Math.max(0, Math.floor(r.yc - r.rh * 0.4)),
    h0 = Math.max(4, Math.min(H - y0, Math.floor(r.rh * 0.8)));
  const d = ctx.getImageData(x0, y0, w0, h0).data,
    n = d.length >> 2,
    R = new Uint8Array(n),
    G = new Uint8Array(n),
    B = new Uint8Array(n);
  for (let k = 0; k < n; k++) {
    R[k] = d[k * 4];
    G[k] = d[k * 4 + 1];
    B[k] = d[k * 4 + 2];
  }
  const med = (a) => Uint8Array.from(a).sort()[n >> 1],
    mr = med(R),
    mg = med(G),
    mb = med(B),
    dist = new Uint8Array(n);
  for (let k = 0; k < n; k++)
    dist[k] = Math.max(Math.abs(R[k] - mr), Math.abs(G[k] - mg), Math.abs(B[k] - mb));
  const lim = Math.max(60, Uint8Array.from(dist).sort()[Math.floor(n * 0.92)]);
  let sr = 0,
    sg = 0,
    sb = 0,
    c = 0;
  for (let k = 0; k < n; k++)
    if (dist[k] >= lim) {
      sr += R[k];
      sg += G[k];
      sb += B[k];
      c++;
    }
  if (c < 6) return '';
  const rr = sr / c,
    gg = sg / c,
    bb = sb / c,
    mx = Math.max(rr, gg, bb),
    mn = Math.min(rr, gg, bb);
  if (mx < 100 || (mx - mn) / mx < 0.45) return '';
  const dl = mx - mn;
  let hh =
    mx === rr
      ? 60 * (((gg - bb) / dl) % 6)
      : mx === gg
        ? 60 * ((bb - rr) / dl + 2)
        : 60 * ((rr - gg) / dl + 4);
  if (hh < 0) hh += 360;
  return hh >= 315 || hh <= 18 ? 'r' : hh <= 75 ? 'm' : hh <= 185 ? 'g' : '';
}
async function fifaScanCamCanvas(cv) {
  const W = cv.width,
    H = cv.height,
    ctx = cv.getContext('2d', { willReadFrequently: true }),
    K = Math.max(1, W / 500),
    UP = Math.max(1, 2 / K);
  const pool = await fifaWarmPool();
  if (!pool.ded) await pool.wTxt.setParameters({ tessedit_pageseg_mode: '6', tessedit_char_whitelist: '' });
  const nw = Math.floor(W * 0.46),
    ncv = fifaBinarizeStripRGB(cv, 0, nw, H, Math.round(30 * K));
  const r1 = await pool.wTxt.recognize(ncv, {}, { blocks: true });
  const rawLines = [],
    d1 = (r1 && r1.data) || {};
  if (d1.lines && d1.lines.length) rawLines.push(...d1.lines);
  else if (d1.blocks)
    d1.blocks.forEach((b) =>
      (b.paragraphs || []).forEach((p) => (p.lines || []).forEach((l) => rawLines.push(l))),
    );
  const rows = [];
  rawLines.forEach((l) => {
    if (!l || !l.bbox) return;
    let t = (l.text || '').replace(/[|=@©<>«»~_]+/g, ' ').trim();
    t = t
      .replace(/^[^A-Za-zÀ-ÿ]+/, '')
      .replace(FIFA_POS_RE, '')
      .replace(/^[^A-Za-zÀ-ÿ]+/, '')
      .replace(/[-=.,\s]+$/, '')
      .trim();
    if (
      t.length < 3 ||
      /^(POS|NOME|NAME|NP|AST|RESUMO|MELHOR|DESEMPENHO|INDIVIDUAL|VOLTAR|ORDENAR)$/i.test(t)
    )
      return;
    const yc = (l.bbox.y0 + l.bbox.y1) / 2 - 12,
      rh = Math.max(22 * K, Math.min(62 * K, (l.bbox.y1 - l.bbox.y0) * 1.42));
    if (yc < 4 || yc > H - 4) return;
    if (rows.length && Math.abs(yc - rows[rows.length - 1].yc) < 18 * K) return;
    rows.push({ nome: t, yc, rh });
  });
  if (!rows.length) return [];
  {
    const ds = [];
    for (let i = 1; i < rows.length; i++) {
      const dd = rows[i].yc - rows[i - 1].yc;
      if (dd > 20 * K) ds.push(dd);
    }
    ds.sort((a, b) => a - b);
    const pitch = ds.length ? ds[ds.length >> 1] : 0;
    if (pitch >= 24 * K && pitch <= 80 * K)
      rows.forEach((r) => {
        r.rh = Math.min(62 * K, pitch * 1.05);
      });
  }
  function prepCol(x0p, x1p, dh, passo) {
    const sx = Math.floor(W * x0p),
      sw = Math.max(8, Math.floor(W * (x1p - x0p))),
      dw = Math.round(sw * UP),
      N = rows.length;
    const out = document.createElement('canvas');
    out.width = dw + 36;
    out.height = Math.max(80, N * passo + 28);
    const octx = out.getContext('2d');
    octx.fillStyle = '#fff';
    octx.fillRect(0, 0, out.width, out.height);
    const tmp = document.createElement('canvas');
    tmp.width = dw;
    tmp.height = dh;
    const tctx = tmp.getContext('2d', { willReadFrequently: true });
    tctx.imageSmoothingEnabled = true;
    tctx.imageSmoothingQuality = 'high';
    rows.forEach((r, i) => {
      const sy = Math.max(0, r.yc - r.rh * 0.45),
        sh = Math.max(8, Math.min(H - sy, r.rh * 0.9));
      tctx.drawImage(cv, sx, sy, sw, sh, 0, 0, dw, dh);
      const im = tctx.getImageData(0, 0, dw, dh);
      fifaBinarizeCellRGB(im, dw, dh);
      tctx.putImageData(im, 0, 0);
      octx.drawImage(tmp, 18, i * passo + 16);
    });
    return { canvas: out, passo, N };
  }
  const DH = Math.max(40, Math.round(Math.min(rows[0].rh * 0.9, H) * UP)),
    PS = DH + 30,
    pNP = prepCol(0.51, 0.69, DH, PS),
    pG = prepCol(0.69, 0.84, DH, PS),
    pA = prepCol(0.84, 1.0, DH, PS);
  let notas, gols, assts;
  if (pool.ded) {
    const [nRes, gaRes] = await Promise.all([
      fifaReadFixed(pool.wNP, pNP),
      (async () => [await fifaReadFixed(pool.wGA, pG), await fifaReadFixed(pool.wGA, pA)])(),
    ]);
    notas = nRes;
    gols = gaRes[0];
    assts = gaRes[1];
  } else {
    notas = await fifaReadCol(pool.wTxt, pNP, '0123456789.,ND/A');
    gols = await fifaReadCol(pool.wTxt, pG, '0123456789');
    assts = await fifaReadCol(pool.wTxt, pA, '0123456789');
    await pool.wTxt.setParameters({ tessedit_pageseg_mode: '6', tessedit_char_whitelist: '' });
  }
  const peaks = rows.map((r) => {
    const y0 = Math.max(0, Math.floor(r.yc - r.rh * 0.35)),
      h = Math.max(4, Math.min(H - y0, Math.floor(r.rh * 0.7)));
    const x0 = Math.floor(W * 0.08),
      w0 = Math.max(8, Math.floor(W * 0.34));
    const d = ctx.getImageData(x0, y0, w0, h).data,
      arr = new Uint8Array(d.length >> 2);
    for (let k = 0, j = 0; k < d.length; k += 4, j++) arr[j] = Math.max(d[k], d[k + 1], d[k + 2]);
    arr.sort();
    return arr[Math.floor(arr.length * 0.92)] || 0;
  });
  const srtP = [...peaks].sort((a, b) => a - b),
    hiPeak = srtP[Math.min(srtP.length - 1, Math.floor(srtP.length * 0.75))] || 220;
  return rows.map((r, i) => {
    const y0 = Math.max(0, Math.floor(r.yc - r.rh * 0.38)),
      h = Math.max(4, Math.min(H - y0, Math.floor(r.rh * 0.76)));
    const ax = Math.floor(W * 0.43),
      aw = Math.max(6, Math.floor(W * 0.11)),
      ad = ctx.getImageData(ax, y0, aw, h).data;
    let seta = 0;
    for (let k = 0; k < ad.length; k += 4) {
      const R = ad[k],
        G = ad[k + 1],
        B = ad[k + 2];
      if ((G > 120 && G - B > 35 && G - R > 18) || (R > 138 && R - B > 40 && R - G > 28)) seta++;
    }
    const totA = ad.length >> 2,
      subTag = seta >= 7 && seta < totA * 0.38 ? (peaks[i] < hiPeak * 0.86 ? 'out' : 'in') : '';
    const nt = fifaParseNota(notas[i]),
      cor = fifaNotaCor(ctx, W, H, r),
      ruim =
        nt != null &&
        ((cor === 'r' && nt >= 6.6) || (cor === 'g' && nt < 7.4) || (cor === 'm' && (nt < 5.4 || nt > 8.6)));
    return {
      nome: r.nome,
      nota: ruim ? null : nt,
      g: fifaParseInt(gols[i]),
      a: fifaParseInt(assts[i]),
      sub: subTag,
    };
  });
}

function fifaCamRenderUI() {
  const cnt = Object.values(CAM_HITS).filter((h) => h.sure).length,
    pend = Object.keys(CAM_HITS).length - cnt;
  const cEl = document.getElementById('fcam-cnt');
  if (cEl)
    cEl.textContent = cnt + (cnt === 1 ? ' lido' : ' lidos') + (pend ? ' · ' + pend + ' a confirmar' : '');
  const bOk = document.getElementById('fcam-ok');
  if (bOk) bOk.textContent = cnt ? `✅ Concluir (${cnt})` : 'Fechar';
  const zEl = document.getElementById('fcam-zoom');
  if (zEl) zEl.textContent = CAM_ZOOM + '×';
  const lst = document.getElementById('fcam-list');
  if (lst) {
    const entries = Object.values(CAM_HITS);
    lst.innerHTML = entries.length
      ? entries
          .map(
            (h) =>
              `<span class="fcam-tag">${h.sure ? '✅' : '❔'} ${esc(h.n)} ${h.nota.toFixed(1)}${h.g ? ' · ' + h.g + 'G' : ''}${h.a ? ' · ' + h.a + 'A' : ''}${h.sub === 'in' ? ' ↗' : h.sub === 'out' ? ' ↙' : ''}</span>`,
          )
          .join('')
      : '<span style="font-size:12px;color:#7e8a9a">Os jogadores reconhecidos aparecem aqui na hora…</span>';
  }
}
function fifaCamStatus(t) {
  const s = document.getElementById('fcam-st');
  if (s) s.textContent = t;
}

function fifaCamMerge(jog) {
  if (!jog || !jog.length) return 0;
  const map = fifaPair(jog),
    L = LX('n'),
    top = (o) => {
      let b = '',
        c = 0;
      for (const k in o)
        if (o[k] > c) {
          b = k;
          c = o[k];
        }
      return { v: b, c };
    };
  let added = 0,
    updated = 0,
    touched = 0;
  jog.forEach((j, i) => {
    if (j.nota == null) return;
    const p = map.get(i);
    if (!p) {
      const mk = fifaKey(j.nome);
      if (mk.length < 3) return;
      const cur = CAM_MISS_SEEN[mk] || { count: 0, j };
      cur.count++;
      cur.j = j;
      CAM_MISS_SEEN[mk] = cur;
      return;
    }
    const prev = CAM_HITS[p.k] || { obs: { n: {}, g: {}, a: {}, s: {} }, votes: 0, sure: false };
    const vt = (f, v) => {
      prev.obs[f][v] = (prev.obs[f][v] || 0) + 1;
    };
    vt('n', String(j.nota));
    vt('g', String(j.g));
    vt('a', String(j.a));
    vt('s', j.sub || '');
    const bn = top(prev.obs.n),
      bg = top(prev.obs.g),
      ba = top(prev.obs.a),
      bs = top(prev.obs.s);
    const need = Math.max(4, Math.ceil((prev.votes + 1) * 0.75)),
      sure = bn.c >= need && bg.c >= need && ba.c >= need,
      nota = Math.min(10, Math.max(NOTA_MIN, +bn.v)),
      g = +bg.v,
      a = +ba.v,
      sub = bs.v;
    CAM_HITS[p.k] = { k: p.k, n: p.n, nota, g, a, sub, votes: prev.votes + 1, sure, obs: prev.obs };
    touched++;
    if (sure) {
      const o = L[p.k] || { y: 0, r: 0, min: dMin('n'), def: 0 };
      L[p.k] = { ...o, g, a, n: nota };
      if (sub) FIFA_SUB[p.k] = sub;
      if (!prev.sure) added++;
      else updated++;
    } else if (prev.sure) {
      delete L[p.k];
      updated++;
    }
  });
  if (touched) fifaCamRenderUI();
  if (added || updated) {
    if (added && navigator.vibrate) {
      try {
        navigator.vibrate(20);
      } catch (e) {}
    }
    if (document.getElementById('picked-n')) refreshPicked('n');
  }
  return added;
}

function fifaCamCropVideo(W0) {
  const vid = document.getElementById('fcam-vid'),
    box = document.getElementById('fcam-box');
  if (!vid || !box || !vid.videoWidth || !vid.videoHeight) return null;
  const vr = vid.getBoundingClientRect(),
    br = box.getBoundingClientRect();
  if (!vr.width || !br.width) return null;
  const vw = vid.videoWidth,
    vh = vid.videoHeight,
    z = CAM_ZOOM || 1,
    scale = Math.max(vr.width / vw, vr.height / vh) * z;
  const offX = (vw * scale - vr.width) / 2,
    offY = (vh * scale - vr.height) / 2;
  const sx = Math.max(0, (br.left - vr.left + offX) / scale),
    sy = Math.max(0, (br.top - vr.top + offY) / scale);
  const sw = Math.max(32, Math.min(vw - sx, br.width / scale)),
    sh = Math.max(32, Math.min(vh - sy, br.height / scale));
  const W = W0 ? Math.max(64, Math.min(W0, Math.round(sw))) : 500,
    H = Math.max(Math.round((280 * W) / 500), Math.round((W * sh) / sw));
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  cv.getContext('2d', { willReadFrequently: true }).drawImage(vid, sx, sy, sw, sh, 0, 0, W, H);
  return cv;
}

function fifaCamIsSteady(cv) {
  const S2 = 12,
    sm = document.createElement('canvas');
  sm.width = S2;
  sm.height = S2;
  const ctx = sm.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(cv, 0, 0, S2, S2);
  const d = ctx.getImageData(0, 0, S2, S2).data,
    cur = new Uint8Array(S2 * S2);
  for (let i = 0; i < cur.length; i++) cur[i] = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3;
  if (!CAM_PREV) {
    CAM_PREV = cur;
    CAM_SKIP = 0;
    return true;
  }
  let diff = 0;
  for (let i = 0; i < cur.length; i++) diff += Math.abs(cur[i] - CAM_PREV[i]);
  CAM_PREV = cur;
  if (diff / cur.length <= 28) {
    CAM_SKIP = 0;
    return true;
  }
  CAM_SKIP++;
  // Nunca trava mais que ~2s por tremor natural da mão!
  if (CAM_SKIP >= 6) {
    CAM_SKIP = 0;
    return true;
  }
  return false;
}

async function fifaCamRunScan(force) {
  if (!document.getElementById('fifa-cam-root') || CAM_SCANNING || (!force && CAM_PAUSED)) return;
  const cv = fifaCamCropVideo();
  if (!cv) return;
  if (!force && !fifaCamIsSteady(cv)) {
    if (!Object.keys(CAM_HITS).length) fifaCamStatus('📱 Estabilizando imagem…');
    return;
  }
  CAM_SCANNING = true;
  if (force || !Object.keys(CAM_HITS).length) fifaCamStatus('⚡ Lendo tabela…');
  try {
    const jog = await fifaScanCamCanvas(cv);
    const added = fifaCamMerge(jog);
    const tot = Object.values(CAM_HITS).filter((h) => h.sure).length;
    if (added > 0)
      fifaCamStatus(
        `✅ +${added} ${added === 1 ? 'lido' : 'lidos'}! Role no FIFA para os reservas ou toque em Concluir.`,
      );
    else if (tot > 0)
      fifaCamStatus(`✅ ${tot} na lista. Role no FIFA se faltarem reservas ou toque em Concluir.`);
    else if (Object.keys(CAM_HITS).length)
      fifaCamStatus('🔎 Confirmando as leituras… segure o celular firme por alguns segundos.');
    else fifaCamStatus('📱 Encaixe NOME, NP, G e AST na moldura (use 1.5× se estiver longe).');
  } catch (e) {}
  CAM_SCANNING = false;
}

async function fifaCamStartStream() {
  if (CAM_STREAM) {
    CAM_STREAM.getTracks().forEach((t) => t.stop());
    CAM_STREAM = null;
  }
  let st = null;
  try {
    st = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: CAM_FACING }, width: { ideal: CAM_RES.w }, height: { ideal: CAM_RES.h } },
      audio: false,
    });
  } catch (e) {
    st = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
  }
  try {
    const tr = st.getVideoTracks()[0];
    if (tr && tr.applyConstraints)
      tr.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {});
  } catch (e) {}
  CAM_STREAM = st;
  const vid = document.getElementById('fcam-vid');
  if (vid) {
    vid.srcObject = st;
    vid.style.transform = CAM_ZOOM > 1 ? `scale(${CAM_ZOOM})` : '';
    try {
      await vid.play();
    } catch (e) {}
  }
}

function fifaCamToggleZoom() {
  CAM_ZOOM = CAM_ZOOM === 1 ? 1.5 : CAM_ZOOM === 1.5 ? 2 : 1;
  CAM_PREV = null;
  const vid = document.getElementById('fcam-vid');
  if (vid) vid.style.transform = CAM_ZOOM > 1 ? `scale(${CAM_ZOOM})` : '';
  fifaCamRenderUI();
}

// ===== Leitura por foto: a foto é tirada dentro do app, fica só na memória durante a leitura e é descartada =====
async function fotoAbrir() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    fifaMsg('A câmera precisa do app aberto em endereço seguro (HTTPS) ou instalado.', true);
    return;
  }
  FOTO_SES = {
    fotos: [],
    conf: {},
    written: new Set(),
    busy: false,
    res: { hits: {}, miss: {}, vistos: [] },
  };
  CAM_RES = { w: 1920, h: 1080 };
  CAM_ZOOM = 1;
  CAM_PREV = null;
  CAM_PAUSED = true;
  CAM_SCANNING = false;
  let root = document.getElementById('fifa-cam-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'fifa-cam-root';
    document.body.appendChild(root);
  }
  root.innerHTML = `<div class="fcam">
    <div class="fcam-top">
      <b>📸 Leitura por foto <span class="fcam-cnt" id="foto-cnt">0 lidos</span></b>
      <div class="fcam-tbtns">
        <button type="button" class="fcam-btn" id="fcam-zoom" data-action="fotoZoom" title="Zoom para focar melhor sem colar na TV" style="padding:6px 10px">1×</button>
        <button type="button" class="fcam-btn" data-action="fotoFlip" title="Trocar câmera" style="padding:6px 10px">🔄</button>
        <button type="button" class="fcam-btn" data-action="fotoConcluir" title="Concluir" style="padding:6px 10px">✕</button>
      </div>
    </div>
    <div class="fcam-stage">
      <video id="fcam-vid" autoplay playsinline muted style="transform-origin:center center"></video>
      <div class="fcam-box" id="fcam-box">
        <div class="fcam-cols"><span>NOME</span><span>NP</span><span>G</span><span>AST</span></div>
        <div class="fcam-grid"><i></i><i></i><i></i><i></i></div>
      </div>
    </div>
    <div class="fcam-foot">
      <p class="fcam-st" id="fcam-st">⏳ Abrindo câmera…</p>
      <div class="fcam-list" id="foto-list"></div>
      <div id="foto-conf" style="max-height:30vh;overflow:auto"></div>
      <div class="fcam-acts">
        <button type="button" class="fcam-btn" id="foto-tirar" data-action="fotoTirar">📸 Tirar foto</button>
        <button type="button" class="fcam-btn" data-action="camVivo">📹 Ao vivo</button>
        <button type="button" class="fcam-btn" data-action="fotoDesfazer">↩ Refazer última</button>
        <button type="button" class="fcam-btn fcam-ok" data-action="fotoConcluir">Concluir</button>
      </div>
    </div>
  </div>`;
  fotoRender();
  try {
    await fifaCamStartStream();
    fifaCamStatus('⏳ Preparando o leitor (só na 1ª vez)…');
    await fifaWarmPool();
    fifaCamStatus('📸 Encaixe NOME, NP, G e AST na moldura, toque na tela para focar e tire a foto.');
  } catch (e) {
    fifaCamClose(true);
    FOTO_SES = null;
    fifaMsg(
      'Não consegui abrir a câmera: ' + ((e && e.message) || 'verifique a permissão de câmera no navegador.'),
      true,
    );
  }
}

// Várias leituras da mesma foto (larguras e limiares um pouco diferentes). Cada campo vale o que mais se repete
// e só entra no registro com acordo forte; o resto vai para "Conferir". Fotos seguidas (ao rolar a lista) se somam.
function fotoRecalc() {
  const S0 = FOTO_SES;
  if (!S0) return;
  const top = (o) => {
    let b = '',
      c = 0;
    for (const k in o)
      if (o[k] > c) {
        b = k;
        c = o[k];
      }
    return { v: b, c };
  };
  const hits = {},
    miss = {},
    vistos = [];
  S0.fotos.forEach((ft) => {
    const vs = new Set();
    ft.passes.forEach((jog) => {
      if (!jog || !jog.length) return;
      const map = fifaPair(jog);
      jog.forEach((j, i) => {
        if (j.nota == null) return;
        const p = map.get(i),
          vt = (o, f, v) => {
            o.obs[f][v] = (o.obs[f][v] || 0) + 1;
          };
        if (!p) {
          const mk = fifaKey(j.nome);
          if (mk.length < 3) return;
          const m = miss[mk] || (miss[mk] = { n: 0, nome: j.nome, obs: { n: {}, g: {}, a: {}, s: {} } });
          m.n++;
          vt(m, 'n', String(j.nota));
          vt(m, 'g', String(j.g));
          vt(m, 'a', String(j.a));
          return;
        }
        const h = hits[p.k] || (hits[p.k] = { k: p.k, n: p.n, seen: 0, obs: { n: {}, g: {}, a: {}, s: {} } });
        h.seen++;
        vs.add(String(p.k));
        vt(h, 'n', String(j.nota));
        vt(h, 'g', String(j.g));
        vt(h, 'a', String(j.a));
        vt(h, 's', j.sub || '');
      });
    });
    vistos.push(vs);
  });
  Object.values(hits).forEach((h) => {
    const bn = top(h.obs.n),
      bg = top(h.obs.g),
      ba = top(h.obs.a),
      bs = top(h.obs.s),
      need = Math.max(4, Math.ceil(h.seen * 0.8));
    h.nota = +bn.v;
    h.g = +bg.v;
    h.a = +ba.v;
    h.sub = bs.v;
    h.sure = h.seen >= 4 && bn.c >= need && bg.c >= need && ba.c >= need;
    const cf = S0.conf[h.k];
    if (cf) {
      h.nota = cf.n;
      h.g = cf.g;
      h.a = cf.a;
      h.sure = true;
    }
  });
  const L = LX('n');
  S0.written.forEach((k) => {
    const h = hits[k];
    if (!h || !h.sure) {
      delete L[k];
      S0.written.delete(k);
    }
  });
  Object.values(hits).forEach((h) => {
    if (!h.sure) return;
    const o = L[h.k] || { y: 0, r: 0, min: dMin('n'), def: 0 };
    L[h.k] = { ...o, g: h.g, a: h.a, n: Math.min(10, Math.max(NOTA_MIN, h.nota)) };
    if (h.sub) FIFA_SUB[h.k] = h.sub;
    S0.written.add(h.k);
  });
  S0.res = { hits, miss, vistos };
  if (document.getElementById('picked-n')) refreshPicked('n');
}

async function fotoLerFoto(hr) {
  const S0 = FOTO_SES;
  if (!S0) return;
  const base = hr.width,
    fs = [1, 0.8, 0.65, 0.55, 0.72, 0.9, 0.75],
    adj = [0, -4, 4, 0, -2, 2, -3],
    passes = [];
  for (let i = 0; i < fs.length; i++) {
    const w = Math.max(520, Math.round(base * fs[i])),
      cv = document.createElement('canvas');
    cv.width = w;
    cv.height = Math.max(8, Math.round((hr.height * w) / base));
    const cx = cv.getContext('2d', { willReadFrequently: true });
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(hr, 0, 0, cv.width, cv.height);
    BIN_ADJ = adj[i];
    fifaCamStatus('⏳ Lendo a foto… passada ' + (i + 1) + ' de ' + fs.length);
    try {
      passes.push(await fifaScanCamCanvas(cv));
    } catch (e) {
      passes.push([]);
    }
    cv.width = cv.height = 0;
  }
  BIN_ADJ = 0;
  S0.fotos.push({ passes });
  fotoRecalc();
}

// Soma das diferenças entre pixels vizinhos: quanto maior, menos borrado o quadro.
function fifaNitidez(cv) {
  const w = cv.width,
    d = cv.getContext('2d').getImageData(0, 0, w, cv.height).data;
  let t = 0;
  for (let i = 4; i < d.length; i += 8) t += Math.abs(d[i + 1] - d[i - 3]);
  return t;
}

async function fotoTirar() {
  const S0 = FOTO_SES;
  if (!S0 || S0.busy) return;
  const vid = document.getElementById('fcam-vid');
  let hr = fifaCamCropVideo(1000);
  if (!hr) {
    fifaCamStatus('⏳ A câmera ainda não está pronta. Tente de novo em um instante.');
    return;
  }
  S0.busy = true;
  const bt = document.getElementById('foto-tirar');
  if (bt) bt.disabled = true;
  let nit = fifaNitidez(hr);
  for (let i = 0; i < 4; i++) {
    await new Promise((r) => setTimeout(r, 120));
    const c = fifaCamCropVideo(1000);
    if (!c) continue;
    const n = fifaNitidez(c);
    if (n > nit) {
      hr.width = hr.height = 0;
      hr = c;
      nit = n;
    } else c.width = c.height = 0;
  }
  try {
    if (vid) vid.pause();
  } catch (e) {}
  try {
    await fotoLerFoto(hr);
    const n = S0.fotos.length,
      vs = S0.res.vistos,
      cur = vs[n - 1] || new Set(),
      ant = new Set();
    vs.slice(0, n - 1).forEach((s) => s.forEach((k) => ant.add(k)));
    let rep = 0;
    cur.forEach((k) => {
      if (ant.has(k)) rep++;
    });
    const novos = cur.size - rep;
    fifaCamStatus(
      '📸 Foto ' +
        n +
        ': ' +
        novos +
        (novos === 1 ? ' jogador novo' : ' jogadores novos') +
        (n > 1 ? ', ' + rep + ' repetido' + (rep === 1 ? '' : 's') : '') +
        '. ' +
        (n > 1 && rep === 0
          ? '⚠️ Nenhum jogador repetiu: pode ter pulado linhas. Role menos e tire de novo (↩ Refazer última).'
          : 'Se a lista rolar no jogo, role e tire outra foto; senão, toque em Concluir.'),
    );
  } catch (e) {
    BIN_ADJ = 0;
    fifaCamStatus('Não consegui ler esta foto. Tente de novo.');
  }
  hr.width = hr.height = 0;
  try {
    if (vid) vid.play();
  } catch (e) {}
  S0.busy = false;
  if (bt) bt.disabled = false;
  fotoRender();
}

function fotoRender() {
  const S0 = FOTO_SES;
  if (!S0) return;
  const hs = Object.values(S0.res.hits),
    ok = hs.filter((h) => h.sure),
    du = hs.filter((h) => !h.sure).sort((a, b) => b.seen - a.seen);
  const c = document.getElementById('foto-cnt');
  if (c)
    c.textContent =
      ok.length +
      (ok.length === 1 ? ' lido' : ' lidos') +
      (du.length ? ' · ' + du.length + ' a conferir' : '');
  const l = document.getElementById('foto-list');
  if (l)
    l.innerHTML = ok.length
      ? ok
          .map(
            (h) =>
              `<span class="fcam-tag">✅ ${esc(h.n)} ${h.nota.toFixed(1)}${h.g ? ' · ' + h.g + 'G' : ''}${h.a ? ' · ' + h.a + 'A' : ''}</span>`,
          )
          .join('')
      : '<span class="fcam-st">Os jogadores lidos aparecem aqui…</span>';
  const cf = document.getElementById('foto-conf');
  if (cf)
    cf.innerHTML = du.length
      ? '<p class="fcam-st">⚠️ Conferir: confirme ou corrija e toque em Confirmar.</p>' +
        du
          .map(
            (h) =>
              `<div class="fcam-list" data-k="${h.k}" style="flex-wrap:wrap"><span class="fcam-tag">❔ ${esc(h.n)}</span><input type="number" data-f="n" step="0.1" min="3" max="10" value="${h.nota.toFixed(1)}" style="width:64px;min-height:36px;padding:4px 6px" aria-label="Nota de ${esc(h.n)}"><span class="fcam-st">G</span><input type="number" data-f="g" min="0" max="9" value="${h.g}" style="width:52px;min-height:36px;padding:4px 6px" aria-label="Gols de ${esc(h.n)}"><span class="fcam-st">A</span><input type="number" data-f="a" min="0" max="9" value="${h.a}" style="width:52px;min-height:36px;padding:4px 6px" aria-label="Assistências de ${esc(h.n)}"><button type="button" class="fcam-btn" data-action="fotoConf" data-k="${h.k}" style="padding:6px 10px">Confirmar</button></div>`,
          )
          .join('')
      : '';
}

function fotoConf(k) {
  const S0 = FOTO_SES;
  if (!S0 || S0.busy) return;
  const row = document.querySelector('#foto-conf [data-k="' + k + '"]');
  if (!row) return;
  const v = (f) => {
    const i = row.querySelector('[data-f="' + f + '"]');
    return i ? parseFloat(String(i.value).replace(',', '.')) : NaN;
  };
  const n = Math.round(v('n') * 10) / 10,
    g = Math.round(v('g')),
    a = Math.round(v('a'));
  if (!(n >= 3 && n <= 10) || !(g >= 0 && g <= 9) || !(a >= 0 && a <= 9)) {
    fifaCamStatus('Valores inválidos: nota de 3,0 a 10, gols e assistências de 0 a 9.');
    return;
  }
  S0.conf[k] = { n, g, a };
  fotoRecalc();
  fotoRender();
}

function fotoDesfazer() {
  const S0 = FOTO_SES;
  if (!S0 || S0.busy) return;
  if (!S0.fotos.length) {
    fifaCamStatus('Ainda não há foto para refazer.');
    return;
  }
  S0.fotos.pop();
  fotoRecalc();
  fotoRender();
  fifaCamStatus('↩ Última foto descartada. Tire de novo.');
}

function fotoConcluir() {
  const S0 = FOTO_SES;
  if (!S0) return;
  if (S0.busy) {
    fifaCamStatus('⏳ Aguarde a leitura terminar.');
    return;
  }
  const top = (o) => {
    let b = '',
      c = 0;
    for (const k in o)
      if (o[k] > c) {
        b = k;
        c = o[k];
      }
    return { v: b, c };
  };
  const hs = Object.values(S0.res.hits),
    ok = hs.filter((h) => h.sure).length,
    du = hs.filter((h) => !h.sure).map((h) => h.n),
    av = [];
  const nao = [],
    ult = (s) =>
      norm(s)
        .split(/[^a-z]+/)
        .filter(Boolean)
        .pop() || '',
    lidos = new Set(hs.map((h) => ult(h.n)));
  Object.values(S0.res.miss).forEach((m) => {
    if (lidos.has(ult(m.nome))) return;
    const bn = top(m.obs.n),
      bg = top(m.obs.g),
      ba = top(m.obs.a);
    if (m.n >= 3 && bn.c >= 3 && bg.c >= 3 && ba.c >= 3) {
      if (!FIFA_MISS.some((x) => fifaKey(x.nome) === fifaKey(m.nome)))
        FIFA_MISS.push({ nome: m.nome, nota: +bn.v, g: +bg.v, a: +ba.v, sub: '' });
    } else if (m.n >= 2) nao.push(m.nome);
  });
  if (du.length) av.push('⚠️ Sem confirmação (não incluídos): ' + du.join(', ') + '. Preencha à mão.');
  if (nao.length) av.push('⚠️ Nome não reconhecido e sem leitura firme: ' + nao.join(', ') + '.');
  av.push(...fifaConfereGols());
  fifaCamClose(true); // desliga a câmera e remove a tela; nenhuma imagem foi guardada
  FOTO_SES = null;
  const det = document.querySelector('#mf .match-advanced');
  if (det && ok) det.open = true;
  if (document.getElementById('picked-n')) refreshPicked('n');
  fifaRenderMiss();
  let msg = ok
    ? '✅ ' +
      ok +
      (ok === 1 ? ' jogador preenchido' : ' jogadores preenchidos') +
      ' por foto. ' +
      (FIFA_MISS.length ? 'Vincule abaixo quem faltou:' : 'Confira abaixo e salve.')
    : FIFA_MISS.length
      ? 'Vincule abaixo quem faltou:'
      : 'Nenhum jogador foi confirmado por foto.';
  if (av.length) msg += ' ' + av.join(' ');
  fifaMsg(msg, !ok || av.length > 0);
}

async function fifaCamOpen() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    fifaMsg('A câmera ao vivo precisa do app aberto em endereço seguro (HTTPS) ou instalado.', true);
    return;
  }
  CAM_HITS = {};
  CAM_MISS_SEEN = {};
  CAM_PREV = null;
  CAM_SKIP = 0;
  CAM_PAUSED = false;
  CAM_SCANNING = false;
  CAM_ZOOM = 1;
  CAM_RES = { w: 1280, h: 720 };
  let root = document.getElementById('fifa-cam-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'fifa-cam-root';
    document.body.appendChild(root);
  }
  root.innerHTML = `<div class="fcam">
    <div class="fcam-top">
      <b>📹 Leitura ao vivo <span class="fcam-cnt" id="fcam-cnt">0 lidos</span></b>
      <div class="fcam-tbtns">
        <button type="button" class="fcam-btn" id="fcam-zoom" data-action="run" data-on="click" data-fn="fifaCamToggleZoom" title="Zoom para focar melhor sem colar na TV" style="padding:6px 10px">1×</button>
        <button type="button" class="fcam-btn" data-action="run" data-on="click" data-fn="fifaCamFlip" title="Trocar câmera" style="padding:6px 10px">🔄</button>
        <button type="button" class="fcam-btn" data-action="run" data-on="click" data-fn="fifaCamClose" style="padding:6px 10px">✕</button>
      </div>
    </div>
    <div class="fcam-stage">
      <video id="fcam-vid" autoplay playsinline muted style="transform-origin:center center"></video>
      <div class="fcam-box" id="fcam-box">
        <div class="fcam-cols"><span>NOME</span><span>NP</span><span>G</span><span>AST</span></div>
        <div class="fcam-grid"><i></i><i></i><i></i><i></i></div>
        <div class="fcam-laser" id="fcam-laser"></div>
      </div>
    </div>
    <div class="fcam-foot">
      <p class="fcam-st" id="fcam-st">⏳ Abrindo câmera…</p>
      <div class="fcam-list" id="fcam-list"></div>
      <div class="fcam-acts">
        <button type="button" class="fcam-btn" data-action="ev" data-ev-click="e102">⚡ Ler agora</button>
        <button type="button" class="fcam-btn" data-action="camFoto">📸 Foto</button>
        <button type="button" class="fcam-btn" id="fcam-pause" data-action="run" data-on="click" data-fn="fifaCamPause">⏸ Pausar</button>
        <button type="button" class="fcam-btn fcam-ok" id="fcam-ok" data-action="run" data-on="click" data-fn="fifaCamClose">Fechar</button>
      </div>
    </div>
  </div>`;
  fifaCamRenderUI();
  try {
    await fifaCamStartStream();
    fifaCamStatus(
      FIFA_POOL ? '📱 Encaixe NOME, NP, G e AST na moldura' : '⏳ Preparando leitor rápido (só na 1ª vez)…',
    );
    await fifaWarmPool();
    fifaCamStatus('📱 Encaixe NOME, NP, G e AST na moldura');
    clearInterval(CAM_TIMER);
    setTimeout(() => fifaCamRunScan(false), 150);
    CAM_TIMER = setInterval(() => fifaCamRunScan(false), 280);
  } catch (e) {
    fifaCamClose(true);
    fifaMsg(
      'Não consegui abrir a câmera: ' + ((e && e.message) || 'verifique a permissão de câmera no navegador.'),
      true,
    );
  }
}

async function fifaCamFlip() {
  CAM_FACING = CAM_FACING === 'environment' ? 'user' : 'environment';
  CAM_PREV = null;
  try {
    await fifaCamStartStream();
  } catch (e) {}
}

function fifaCamPause() {
  CAM_PAUSED = !CAM_PAUSED;
  CAM_PREV = null;
  const b = document.getElementById('fcam-pause'),
    lz = document.getElementById('fcam-laser');
  if (b) b.textContent = CAM_PAUSED ? '▶ Continuar' : '⏸ Pausar';
  if (lz) lz.classList.toggle('off', CAM_PAUSED);
  fifaCamStatus(
    CAM_PAUSED
      ? '⏸ Pausado — role a lista no FIFA e toque em Continuar.'
      : '📱 Encaixe NOME, NP, G e AST na moldura',
  );
}

function fifaCamClose(silent) {
  clearInterval(CAM_TIMER);
  CAM_TIMER = null;
  CAM_SCANNING = false;
  fifaOcrIdle();
  if (CAM_STREAM) {
    try {
      CAM_STREAM.getTracks().forEach((t) => t.stop());
    } catch (e) {}
    CAM_STREAM = null;
  }
  const root = document.getElementById('fifa-cam-root');
  if (root) root.remove();
  if (silent) return;
  const usedNames = new Set(Object.values(CAM_HITS).map((h) => fifaKey(h.n)));
  Object.entries(CAM_MISS_SEEN).forEach(([mk, v]) => {
    if (v.count >= 2 && !usedNames.has(mk) && !FIFA_MISS.some((x) => fifaKey(x.nome) === mk))
      FIFA_MISS.push(v.j);
  });
  const n = Object.values(CAM_HITS).filter((h) => h.sure).length,
    dv = Object.values(CAM_HITS)
      .filter((h) => !h.sure)
      .map((h) => h.n);
  if (n) {
    const det = document.querySelector('#mf .match-advanced');
    if (det) det.open = true;
    if (document.getElementById('picked-n')) refreshPicked('n');
  }
  fifaRenderMiss();
  if (n)
    fifaMsg(
      '✅ ' +
        n +
        ' ' +
        (n === 1 ? 'jogador preenchido' : 'jogadores preenchidos') +
        ' pela câmera!' +
        (FIFA_MISS.length ? ' Vincule abaixo quem faltou:' : ' Confira abaixo e salve.'),
    );
  else if (FIFA_MISS.length)
    fifaMsg(
      'Reconheci linhas na câmera, mas o nome não bateu direto com ' +
        S.club +
        '. Vincule abaixo uma vez só:',
      true,
    );
  if (dv.length) {
    const el = document.getElementById('fifa-print-msg');
    fifaMsg(
      (el && el.textContent ? el.textContent + ' ' : '') +
        '⚠️ Leitura não confirmada (não incluídos): ' +
        dv.join(', ') +
        '. Preencha à mão.',
      true,
    );
  }
}

// Instalação PWA e cache offline do aplicativo.
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch((err) => {
      console.warn('Não foi possível ativar o modo offline:', err);
    });
  });
}
