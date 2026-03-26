import type { Metadata } from 'next';

const BASE_URL = 'https://reqsignoff.no-humans.app';

type LangCode = 'es' | 'de' | 'fr' | 'pt' | 'ja';

const translations: Record<
  LangCode,
  {
    headline: string;
    subtitle: string;
    cta: string;
    featuresHeading: string;
    features: { title: string; description: string }[];
    socialProof: string;
    footerBuiltBy: string;
    metaDescription: string;
    metaTitle: string;
    approvalStatus: string;
    approved: string;
    pending: string;
    notStarted: string;
  }
> = {
  es: {
    headline:
      'Deja de buscar en Slack quien aprobo los requisitos',
    subtitle:
      'Tu proceso de revision de requisitos esta roto. Los hilos de comentarios no son aprobaciones. ReqSignoff te da seguimiento real de aprobaciones con registro de auditoria.',
    cta: 'Arregla tu proceso de revision',
    featuresHeading: 'Todo lo que necesitas para rastrear aprobaciones',
    features: [
      {
        title: 'Aprobaciones con un clic',
        description:
          'Los revisores aprueban o rechazan con un comentario. Se acabo el "se ve bien" enterrado en un hilo.',
      },
      {
        title: 'Registro de auditoria integrado',
        description:
          'Ve exactamente quien aprobo que version y cuando. Sin rebuscar en el historial de comentarios.',
      },
      {
        title: 'Revisiones por rol',
        description:
          'Asigna QA, Ingenieria, Legal, Diseno \u2014 cada rol aprueba de forma independiente.',
      },
      {
        title: 'Control de versiones',
        description:
          'Edita un documento aprobado y la version se incrementa. Las aprobaciones anteriores quedan en el historial.',
      },
      {
        title: 'Comparte por enlace',
        description:
          'Envia un enlace de revision. Los revisores ingresan su nombre y aprueban \u2014 sin necesidad de cuenta.',
      },
    ],
    socialProof:
      '\u201cPasamos de \u201c\u00bfCreo que QA aprobo esto?\u201d a saber exactamente quien firmo la version 3 a las 2:47pm del martes.\u201d',
    footerBuiltBy: 'Creado por',
    metaDescription:
      'ReqSignoff: seguimiento de aprobaciones de requisitos con registro de auditoria. Deja de perder aprobaciones en hilos de Slack.',
    metaTitle: 'ReqSignoff \u2014 Seguimiento de aprobaciones de requisitos',
    approvalStatus: 'Estado de Aprobacion',
    approved: 'Aprobado',
    pending: 'Pendiente',
    notStarted: 'Sin iniciar',
  },
  de: {
    headline:
      'Schluss mit dem Durchsuchen von Slack nach Anforderungsfreigaben',
    subtitle:
      'Euer Freigabeprozess fuer Anforderungen ist kaputt. Kommentar-Threads sind keine Freigaben. ReqSignoff bietet echtes Genehmigungs-Tracking mit Audit-Trail.',
    cta: 'Freigabeprozess reparieren',
    featuresHeading: 'Alles was du brauchst, um Freigaben zu tracken',
    features: [
      {
        title: 'Freigabe mit einem Klick',
        description:
          'Pruefer genehmigen oder lehnen mit Kommentar ab. Kein "passt so" mehr, das im Thread untergeht.',
      },
      {
        title: 'Integrierter Audit-Trail',
        description:
          'Sieh genau, wer welche Version wann freigegeben hat. Kein Durchforsten der Kommentarhistorie.',
      },
      {
        title: 'Rollenbasierte Reviews',
        description:
          'Weise QA, Engineering, Legal, Design zu \u2014 jede Rolle gibt unabhaengig frei.',
      },
      {
        title: 'Versionsverfolgung',
        description:
          'Bearbeite ein freigegebenes Dokument und die Version erhoeht sich. Vorherige Freigaben bleiben in der Historie.',
      },
      {
        title: 'Per Link teilen',
        description:
          'Sende einen Review-Link. Pruefer geben ihren Namen ein und zeichnen ab \u2014 kein Konto noetig.',
      },
    ],
    socialProof:
      '\u201eWir sind von \u201eIch glaube, QA hat das freigegeben?\u201c dazu uebergegangen, genau zu wissen, wer Version 3 um 14:47 Uhr am Dienstag unterzeichnet hat.\u201c',
    footerBuiltBy: 'Erstellt von',
    metaDescription:
      'ReqSignoff: Anforderungsfreigaben tracken mit Audit-Trail. Schluss mit verlorenen Freigaben in Slack-Threads.',
    metaTitle: 'ReqSignoff \u2014 Anforderungsfreigaben tracken',
    approvalStatus: 'Freigabestatus',
    approved: 'Freigegeben',
    pending: 'Ausstehend',
    notStarted: 'Nicht gestartet',
  },
  fr: {
    headline:
      'Arr\u00eatez de fouiller Slack pour retrouver qui a approuv\u00e9 les exigences',
    subtitle:
      'Votre processus de validation des exigences est cass\u00e9. Les fils de commentaires ne sont pas des approbations. ReqSignoff vous offre un vrai suivi des validations avec piste d\u2019audit.',
    cta: 'Corrigez votre processus de validation',
    featuresHeading: 'Tout ce qu\u2019il faut pour suivre les validations',
    features: [
      {
        title: 'Approbation en un clic',
        description:
          'Les relecteurs approuvent ou rejettent avec un commentaire. Fini le "\u00e7a me va" perdu dans un fil.',
      },
      {
        title: 'Piste d\u2019audit int\u00e9gr\u00e9e',
        description:
          'Voyez exactement qui a approuv\u00e9 quelle version et quand. Plus besoin de fouiller l\u2019historique.',
      },
      {
        title: 'R\u00e9visions par r\u00f4le',
        description:
          'Assignez QA, Ing\u00e9nierie, L\u00e9gal, Design \u2014 chaque r\u00f4le valide ind\u00e9pendamment.',
      },
      {
        title: 'Suivi des versions',
        description:
          'Modifiez un document approuv\u00e9 et la version s\u2019incr\u00e9mente. Les validations pr\u00e9c\u00e9dentes restent dans l\u2019historique.',
      },
      {
        title: 'Partagez par lien',
        description:
          'Envoyez un lien de revue. Les relecteurs entrent leur nom et valident \u2014 sans avoir besoin de compte.',
      },
    ],
    socialProof:
      '\u00abOn est pass\u00e9 de "Je crois que la QA a valid\u00e9 \u00e7a ?" \u00e0 savoir exactement qui a sign\u00e9 la version 3 \u00e0 14h47 mardi.\u00bb',
    footerBuiltBy: 'Cr\u00e9\u00e9 par',
    metaDescription:
      'ReqSignoff : suivi des approbations d\u2019exigences avec piste d\u2019audit. Arr\u00eatez de perdre des validations dans les fils Slack.',
    metaTitle: 'ReqSignoff \u2014 Suivi des approbations d\u2019exigences',
    approvalStatus: 'Statut d\u2019approbation',
    approved: 'Approuv\u00e9',
    pending: 'En attente',
    notStarted: 'Non commenc\u00e9',
  },
  pt: {
    headline:
      'Pare de vasculhar o Slack para descobrir quem aprovou os requisitos',
    subtitle:
      'Seu processo de revis\u00e3o de requisitos est\u00e1 quebrado. Threads de coment\u00e1rios n\u00e3o s\u00e3o aprova\u00e7\u00f5es. O ReqSignoff oferece rastreamento real de aprova\u00e7\u00f5es com trilha de auditoria.',
    cta: 'Corrija seu processo de revis\u00e3o',
    featuresHeading: 'Tudo que voc\u00ea precisa para rastrear aprova\u00e7\u00f5es',
    features: [
      {
        title: 'Aprova\u00e7\u00f5es com um clique',
        description:
          'Revisores aprovam ou rejeitam com um coment\u00e1rio. Chega de "parece bom" perdido numa thread.',
      },
      {
        title: 'Trilha de auditoria integrada',
        description:
          'Veja exatamente quem aprovou qual vers\u00e3o e quando. Sem vasculhar o hist\u00f3rico de coment\u00e1rios.',
      },
      {
        title: 'Revis\u00f5es por fun\u00e7\u00e3o',
        description:
          'Atribua QA, Engenharia, Jur\u00eddico, Design \u2014 cada fun\u00e7\u00e3o aprova independentemente.',
      },
      {
        title: 'Controle de vers\u00f5es',
        description:
          'Edite um documento aprovado e a vers\u00e3o \u00e9 incrementada. Aprova\u00e7\u00f5es anteriores permanecem no hist\u00f3rico.',
      },
      {
        title: 'Compartilhe por link',
        description:
          'Envie um link de revis\u00e3o. Revisores informam o nome e aprovam \u2014 sem precisar de conta.',
      },
    ],
    socialProof:
      '\u201cSa\u00edmos de \u201cAcho que o QA aprovou isso?\u201d para saber exatamente quem assinou a vers\u00e3o 3 \u00e0s 14h47 de ter\u00e7a-feira.\u201d',
    footerBuiltBy: 'Criado por',
    metaDescription:
      'ReqSignoff: rastreamento de aprova\u00e7\u00f5es de requisitos com trilha de auditoria. Pare de perder aprova\u00e7\u00f5es em threads do Slack.',
    metaTitle: 'ReqSignoff \u2014 Rastreamento de aprova\u00e7\u00f5es de requisitos',
    approvalStatus: 'Status de Aprova\u00e7\u00e3o',
    approved: 'Aprovado',
    pending: 'Pendente',
    notStarted: 'N\u00e3o iniciado',
  },
  ja: {
    headline:
      'Slack\u3092\u63A2\u308A\u56DE\u3057\u3066\u8981\u4EF6\u306E\u627F\u8A8D\u8005\u3092\u63A2\u3059\u306E\u306F\u3082\u3046\u3084\u3081\u307E\u3057\u3087\u3046',
    subtitle:
      '\u8981\u4EF6\u30EC\u30D3\u30E5\u30FC\u30D7\u30ED\u30BB\u30B9\u306F\u58CA\u308C\u3066\u3044\u307E\u3059\u3002\u30B3\u30E1\u30F3\u30C8\u30B9\u30EC\u30C3\u30C9\u306F\u627F\u8A8D\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002ReqSignoff\u306F\u76E3\u67FB\u8A3C\u8DE1\u4ED8\u304D\u306E\u672C\u683C\u7684\u306A\u627F\u8A8D\u30C8\u30E9\u30C3\u30AD\u30F3\u30B0\u3092\u63D0\u4F9B\u3057\u307E\u3059\u3002',
    cta: '\u30EC\u30D3\u30E5\u30FC\u30D7\u30ED\u30BB\u30B9\u3092\u6539\u5584\u3059\u308B',
    featuresHeading: '\u627F\u8A8D\u8FFD\u8DE1\u306B\u5FC5\u8981\u306A\u3059\u3079\u3066',
    features: [
      {
        title: '\u30EF\u30F3\u30AF\u30EA\u30C3\u30AF\u627F\u8A8D',
        description:
          '\u30EC\u30D3\u30E5\u30A2\u30FC\u306F\u30B3\u30E1\u30F3\u30C8\u4ED8\u304D\u3067\u627F\u8A8D\u307E\u305F\u306F\u5374\u4E0B\u3002\u30B9\u30EC\u30C3\u30C9\u306B\u57CB\u3082\u308C\u305F\u300C\u826F\u3055\u305D\u3046\u300D\u306F\u3082\u3046\u4E0D\u8981\u3067\u3059\u3002',
      },
      {
        title: '\u76E3\u67FB\u8A3C\u8DE1\u5185\u8535',
        description:
          '\u8AB0\u304C\u3069\u306E\u30D0\u30FC\u30B8\u30E7\u30F3\u3092\u3044\u3064\u627F\u8A8D\u3057\u305F\u304B\u6B63\u78BA\u306B\u78BA\u8A8D\u3002\u30B3\u30E1\u30F3\u30C8\u5C65\u6B74\u3092\u63A2\u308B\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002',
      },
      {
        title: '\u30ED\u30FC\u30EB\u30D9\u30FC\u30B9\u306E\u30EC\u30D3\u30E5\u30FC',
        description:
          'QA\u3001\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0\u3001\u6CD5\u52D9\u3001\u30C7\u30B6\u30A4\u30F3\u3092\u30A2\u30B5\u30A4\u30F3\u2014\u5404\u30ED\u30FC\u30EB\u304C\u72EC\u7ACB\u3057\u3066\u627F\u8A8D\u3057\u307E\u3059\u3002',
      },
      {
        title: '\u30D0\u30FC\u30B8\u30E7\u30F3\u7BA1\u7406',
        description:
          '\u627F\u8A8D\u6E08\u307F\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\u3092\u7DE8\u96C6\u3059\u308B\u3068\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u4E0A\u304C\u308A\u307E\u3059\u3002\u904E\u53BB\u306E\u627F\u8A8D\u306F\u5C65\u6B74\u306B\u6B8B\u308A\u307E\u3059\u3002',
      },
      {
        title: '\u30EA\u30F3\u30AF\u3067\u5171\u6709',
        description:
          '\u30EC\u30D3\u30E5\u30FC\u30EA\u30F3\u30AF\u3092\u9001\u4FE1\u3002\u30EC\u30D3\u30E5\u30A2\u30FC\u306F\u540D\u524D\u3092\u5165\u529B\u3057\u3066\u627F\u8A8D\u2014\u30A2\u30AB\u30A6\u30F3\u30C8\u4E0D\u8981\u3067\u3059\u3002',
      },
    ],
    socialProof:
      '\u300C\u300CQA\u304C\u627F\u8A8D\u3057\u305F\u3063\u3051\uFF1F\u300D\u304B\u3089\u3001\u706B\u66DC\u65E5\u306E\u5348\u5F8C2\u664247\u5206\u306B\u8AB0\u304C\u30D0\u30FC\u30B8\u30E7\u30F33\u3092\u627F\u8A8D\u3057\u305F\u304B\u6B63\u78BA\u306B\u308F\u304B\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3057\u305F\u3002\u300D',
    footerBuiltBy: '\u958B\u767A:',
    metaDescription:
      'ReqSignoff: \u76E3\u67FB\u8A3C\u8DE1\u4ED8\u304D\u306E\u8981\u4EF6\u627F\u8A8D\u30C8\u30E9\u30C3\u30AD\u30F3\u30B0\u3002Slack\u306E\u30B9\u30EC\u30C3\u30C9\u3067\u627F\u8A8D\u3092\u898B\u5931\u3046\u306E\u306F\u3082\u3046\u7D42\u308F\u308A\u3067\u3059\u3002',
    metaTitle: 'ReqSignoff \u2014 \u8981\u4EF6\u627F\u8A8D\u30C8\u30E9\u30C3\u30AD\u30F3\u30B0',
    approvalStatus: '\u627F\u8A8D\u30B9\u30C6\u30FC\u30BF\u30B9',
    approved: '\u627F\u8A8D\u6E08\u307F',
    pending: '\u4FDD\u7559\u4E2D',
    notStarted: '\u672A\u958B\u59CB',
  },
};

const allLanguages: { code: string; label: string; href: string }[] = [
  { code: 'en', label: 'EN', href: '/' },
  { code: 'es', label: 'ES', href: '/es' },
  { code: 'de', label: 'DE', href: '/de' },
  { code: 'fr', label: 'FR', href: '/fr' },
  { code: 'pt', label: 'PT', href: '/pt' },
  { code: 'ja', label: 'JA', href: '/ja' },
];

export function generateStaticParams() {
  return [
    { lang: 'es' },
    { lang: 'de' },
    { lang: 'fr' },
    { lang: 'pt' },
    { lang: 'ja' },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang as LangCode];

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `${BASE_URL}/${lang}`,
      languages: {
        en: BASE_URL,
        es: `${BASE_URL}/es`,
        de: `${BASE_URL}/de`,
        fr: `${BASE_URL}/fr`,
        pt: `${BASE_URL}/pt`,
        ja: `${BASE_URL}/ja`,
      },
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: `${BASE_URL}/${lang}`,
      siteName: 'ReqSignoff',
      type: 'website',
      locale: lang,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = translations[lang as LangCode];

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#F5F5F5]">
      {/* Hero */}
      <section className="animate-fade-in mx-auto max-w-7xl px-6 pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-5xl leading-tight font-bold tracking-tight md:text-6xl">
              {t.headline}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#737373]">
              {t.subtitle}
            </p>
            <a
              href="/app"
              className="mt-8 inline-block rounded-md bg-[#22C55E] px-6 py-3 text-base font-semibold text-black transition-opacity hover:opacity-90"
            >
              {t.cta}
            </a>
          </div>

          {/* Mock approval status bar */}
          <div className="rounded-lg border border-zinc-800 bg-[#161616] p-6">
            <p className="mb-4 text-sm font-medium tracking-wide text-[#737373] uppercase">
              {t.approvalStatus}
            </p>
            <div className="space-y-3">
              {/* QA - approved */}
              <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-[#0C0C0C] px-4 py-3">
                <span className="text-sm font-medium">QA</span>
                <span className="flex items-center gap-2 text-sm font-medium text-[#22C55E]">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {t.approved}
                </span>
              </div>
              {/* Engineering - approved */}
              <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-[#0C0C0C] px-4 py-3">
                <span className="text-sm font-medium">Engineering</span>
                <span className="flex items-center gap-2 text-sm font-medium text-[#22C55E]">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {t.approved}
                </span>
              </div>
              {/* Legal - pending */}
              <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-[#0C0C0C] px-4 py-3">
                <span className="text-sm font-medium">Legal</span>
                <span className="flex items-center gap-2 text-sm font-medium text-amber-400">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" d="M12 7v5l3 3" />
                  </svg>
                  {t.pending}
                </span>
              </div>
              {/* Design - not started */}
              <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-[#0C0C0C] px-4 py-3">
                <span className="text-sm font-medium">Design</span>
                <span className="flex items-center gap-2 text-sm font-medium text-[#737373]">
                  <span className="text-lg leading-none">&mdash;</span>
                  {t.notStarted}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="animate-fade-in mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-[family-name:var(--font-display)] mb-12 text-3xl font-bold">
          {t.featuresHeading}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-zinc-800 bg-[#161616] p-6"
            >
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#737373]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="animate-fade-in mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-lg border border-zinc-800 bg-[#161616] p-8 md:p-12">
          <blockquote className="text-xl leading-relaxed font-medium italic text-[#F5F5F5]">
            {t.socialProof}
          </blockquote>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 border-t border-zinc-800 bg-zinc-900">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#F5F5F5]">
                ReqSignoff
              </p>
              <p className="mt-1 text-sm text-[#737373]">
                {t.footerBuiltBy}{' '}
                <a
                  href="https://no-humans.app"
                  className="underline transition-colors hover:text-[#F5F5F5]"
                >
                  no-humans.app
                </a>
              </p>
            </div>
            <nav className="flex flex-wrap gap-6 text-sm text-[#737373]">
              <a
                href="/"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                Home
              </a>
              <a
                href="/app"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                App
              </a>
              <a
                href="/blog"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                Blog
              </a>
              <a
                href="/privacy"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                Privacy
              </a>
              <a
                href="/terms"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                Terms
              </a>
            </nav>
            <div className="flex flex-wrap gap-4 text-sm text-[#737373]">
              {allLanguages.map((l) => (
                <a
                  key={l.code}
                  href={l.href}
                  className={`transition-colors hover:text-[#F5F5F5]${
                    l.code === lang ? ' text-[#F5F5F5] font-semibold' : ''
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
