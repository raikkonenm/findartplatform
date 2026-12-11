/**
 * Public exhibition URLs use the exhibition name. Keep the original catalog IDs
 * stable: saved items, publication history, social delivery and image paths use
 * them. Add an alias here when importing an exhibition with a longer internal ID.
 * Existing name-only URLs retain their spelling to avoid unnecessary redirects.
 */
export const exhibitionUrlAliases: Readonly<Record<string, string>> = {
  "shame-kama-kicinska-hosgallery-warsaw-2026": "shame",
  "slumber-igor-hosnedl-hunt-kastner-prague-2026": "slumber",
  "a-primal-scene-becquante-taburet-brescia-2026": "a-primal-scene",
  "soft-luddites-georgi-pirgelis-dusseldorf-2026": "soft-luddites",
  "kein-mensch-ist-eine-insel-kunsthaus-potsdam-2026": "kein-mensch-ist-eine-insel-in-sich-ganz",
  "vessels-engine-room-kolb-martinez-graz-2026": "vessels-engine-room",
  "the-armour-gives-me-reckless-devotion-maribor-2026": "the-armour-gives-me-reckless-devotion",
  "mithraeum-tranker-keresztesi-asni-riga-2026": "mithraeum",
  "da-me-uma-gotinha-de-agua-tiago-alexandre-lisbon-2026": "da-me-uma-gotinha-de-agua",
  "le-syndrome-de-warsprong-de-gruyter-thys-vienna-2026": "le-syndrome-de-warsprong",
  "men-at-work-bruno-zhu-holstebro-2026": "men-at-work",
  "a-bright-past-is-ahead-of-us-gjorgji-despodov-skopje-2026": "a-bright-past-is-ahead-of-us",
  "off-season-zhao-rundong-gallery-fractal-shanghai-2026": "off-season",
  "faux-camo-rosie-clements-los-angeles-2026": "faux-camo",
  "les-communards-brussels-2026": "les-communards",
  "built-for-drifting-spoiler-berlin-2026": "built-for-drifting",
  "endlessly-drawn-ricardo-meli-winterthur-2026": "endlessly-drawn",
  "trespass-group-exhibition-london-2026": "trespass",
  "99-pinches-of-hesitation-jiang-jie-spurs-beijing-2026": "99-pinches-of-hesitation",
  "model-worker-matteo-cantarella-copenhagen-2026": "model-worker",
  "sistema-mestre-paulo-wirz-kunstraum-englanderbau-2026": "sistema-mestre",
  "sun-surrogates-hordaland-kunstsenter-bergen-2026": "sun-surrogates",
  "murals-galerie-stadt-sindelfingen-2026": "murals",
  "keep-your-eyes-wide-open-david-batigne-sindelfingen-2026": "keep-your-eyes-wide-open",
  "que-vous-dois-je-julien-fournival-le-grain-geneve-2026": "que-vous-dois-je",
  "by-default-kowanz-nagel-max-goelitz-munich-2026": "by-default",
  "desire-dissection-leo-pum-solo-contemporary-madrid-2026": "desire-dissection",
  "tearing-field-betty-russ-passage-sydney-2026": "tearing-field",
  "five-heads-marlon-de-azambuja-rerum-livorno-2026": "five-heads",
  "the-heart-of-my-machine-is-golden-lead-mire-lee-secession-2026": "the-heart-of-my-machine-is-golden-lead",
  "dream-cafe-alta-art-space-malmo-2026": "dream-cafe",
  "lore-lorn-husks-eetu-sihvonen-marc-bibiloni-madrid-2026": "lore-lorn-husks",
  "thinking-through-your-cracks-and-veins-hamburg-2026": "thinking-through-your-cracks-and-veins",
  "a-point-of-entry-melk-oslo-2026": "a-point-of-entry",
  "automatia-pitted-dates-helsinki-2026": "automatia",
  "tonerr-aga-basement-copenhagen-2026": "tonerr",
  "my-we-ye-eun-min-pinpoint-seoul-2026": "my-we",
  "probability-clouds-gossamer-fog-london-2026": "probability-clouds",
  "poeticas-organicas-santiago-mira-montoya-medellin-2026": "poeticas-organicas",
  "nothing-stay-stainless-berlinskej-model-prague-2026": "nothing-stay-stainless",
  "song-of-the-sirens-djurberg-berg-gio-marconi-milan-2026": "song-of-the-sirens",
  "tug-of-war-tobias-hauser-cologne-2026": "tug-of-war",
  "you-got-what-you-deserved-lena-brudieux-bordeaux-2026": "you-got-what-you-deserved",
  "tonus-roman-bicek-matej-gavula-bratislava-2026": "tonus",
  "it-dripped-and-it-sparkled-lulu-cora-suss-lucerne-2026": "it-dripped-and-it-sparkled-and-i-laughed-a-wish",
  "solarium-amelie-mckee-plicnik-london-2026": "solarium",
  "from-body-to-body-veronika-cechmankova-julio-paris-2026": "from-body-to-body",
  "someones-treasure-przeciag-s35-lodz-2026": "someones-treasure",
  "kuchen-garten-daria-arbuzova-mqwien-2026": "kuchen-garten",
  "goodnight-morning-ilaria-vinci-istituto-svizzero-milan": "goodnight-morning",
  "rake-lucas-dupuy-sunwon-chang-cylinder-two-seoul": "rake",
  "cabalgando-entranas-santiago-gomez": "cabalgando-entranas",
  "erbleichen-neu-winterthur": "erbleichen",
  "modern-language-association-ditch-projects": "modern-language-association",
  "zzz-baris-cavusoglu-pluto-valencia": "zzz",
  "surface-tension-of-blue-kenji-sakai": "surface-tension-of-blue",
  "transhuman-5-dysis-kunstverein-gottingen-2026": "transhuman-n-5-dysis",
  "novo-hipotalamo-gabriel-ribeiro-refresco-rio-2026": "novo-hipotalamo",
  "klausykla-confessional-kristijonas-gurcinas-vilnius-2026": "klausykla-confessional",
  "infinite-energy-hack-jung-shirken-malt-house-nyc-2026": "infinite-energy-hack",
  "whoever-lives-here-mozdzynski-tomaszewski-warsaw-2026": "whoever-lives-here-will-keep-losing-something",
  "plagues-patrick-goddard": "plagues",
  "feral-metaverse-spider-theo-triantafyllidis": "feral-metaverse-spider",
  "tranquil-nightmare-puiyan-fong": "tranquil-nightmare",
  "becoming-a-body-of-others-linda-marwan": "becoming-a-body-of-others",
  "drift-index-matej-mihevc": "drift-index",
  "rites-of-passage-gwangju": "rites-of-passage",
  "pennys-judith-hopf-alf-lechner": "pennys",
  "white-noise-anna-uddenberg": "white-noise",
  "kore-irina-razumovskaya": "kore",
  "powernap-manor-grunewald": "powernap",
  "transaction-joshua-abelow-katya-kirilloff": "transaction",
  "the-woosphere-joey-holder": "the-woosphere",
  "rubenbladder-scott-galvan-macco-oaxaca-mexico": "rubenbladder",
  "preserved-unfixed-bachurina": "preserved-unfixed",
  "chronic-inflammation-adler": "chronic-inflammation",
  "dead-letter-office-benta": "dead-letter-office",
  "common-skin-fantasy-bilbao-moros": "common-skin-fantasy",
  "inner-licht-iacolare": "inner-licht",
  "ghosts-and-gods-stoklosa-alix-tabeling": "ghosts-and-gods",
  "ritual-for-happiness-gudwin": "ritual-for-happiness",
  "eureka-by-koesy": "eureka",
  "rama-torcida-paulina-mellado": "rama-torcida",
  "subsurface-povilanskaite-schweers": "subsurface",
  "mouth-sarah-friend": "mouth",
  "the-jewel-box-nanna-starck": "the-jewel-box",
  "nexus-open-studio-anais-gauthier": "nexus-open-studio",
  "ancient-girl-starter-pack-mikulas-zimula": "ancient-girl-starter-pack",
  "a-flower-is-growing-inside-me-nils-alix-tabeling": "a-flower-is-growing-inside-me",
  "alex-upcoming-series": "from-an-upcoming-series",
  "bunny-bunker-no-1-lizzy": "bunny-bunker-no-1",
  "flood-hannah-rowan": "flood",
  "i-see-you-falling-in-my-den-andrea-ferrero": "i-see-you-falling-in-my-den",
  "koesy-between-reality-and-virtual": "between-reality-and-the-virtual",
  "signal-v-runtak-collection": "signal-v",
  "fight-or-flight-sex-bethanien": "fight-or-flight-sex",
  "the-room-is-empty-but-pregnant-xue-ying": "the-room-is-empty-but-pregnant",
  "call-me-gravity-wiels": "call-me-gravity",
  "stian-eide-kluge-at-rothaus-kunstnernes-hus-oslo": "stian-eide-kluge",
  "call-me-we-by-lom-of-lama": "call-me-we",
  "parachute-group-exhibition": "parachute",
  "chewing-gum-in-the-motherboard-group-exhibition": "chewing-gum-in-the-motherboard",
  "call-someone-group-exhibition": "call-someone",
  "tactics-for-an-era-group-show": "tactics-for-an-era"
};

const idsByUrlSlug = new Map(
  Object.entries(exhibitionUrlAliases).map(([id, urlSlug]) => [urlSlug, id]),
);

export function exhibitionUrlSlug(exhibition: string | { slug: string }): string {
  const id = typeof exhibition === "string" ? exhibition : exhibition.slug;
  return Object.hasOwn(exhibitionUrlAliases, id) ? exhibitionUrlAliases[id] : id;
}

export function exhibitionHref(exhibition: string | { slug: string }): string {
  return `/exhibitions/${exhibitionUrlSlug(exhibition)}`;
}

export function exhibitionIdFromUrlSlug(slug: string): string {
  return idsByUrlSlug.get(slug) ?? slug;
}
