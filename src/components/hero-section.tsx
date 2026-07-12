interface Props {
  config: {
    title: string; titleEn?: string; subtitle: string; subtitleEn?: string;
    heroImageUrl: string; gradientFrom: string; gradientTo: string; eventType: string;
    eventDateLabel?: string;
    hosts?: { name: string }[];
  };
}

const EVENT_EMOJI: Record<string, string> = {
  gathering: '\u{1F389}',
  birthday: '\u{1F382}',
  wedding: '\u{1F48D}',
  baby: '\u{1F476}',
  celebration: '\u{1F389}',
  corporate: '\u{1F3E2}',
  custom: '\u{2728}',
};

const EVENT_EYEBROW: Record<string, string> = {
  gathering: 'GATHERING',
  birthday: 'BIRTHDAY',
  wedding: 'WEDDING',
  baby: 'FIRST BIRTHDAY',
  celebration: 'CELEBRATION',
  corporate: 'COMPANY EVENT',
  custom: 'INVITATION',
};

// 신규 필드 없이 기존 필드(호스트 이름 → 타이틀)에서 모노그램 이니셜을 파생
function getInitials(hosts: { name?: string }[] | undefined, title: string): string {
  const names = (hosts || []).map((h) => (h.name || '').trim()).filter(Boolean).slice(0, 2);
  if (names.length > 0) return names.map((n) => n.charAt(0)).join(' & ');
  return (title || '').trim().charAt(0) || '\u2726';
}

export function HeroSection({ config }: Props) {
  const emoji = EVENT_EMOJI[config.eventType] || EVENT_EMOJI.custom;
  const eyebrow = EVENT_EYEBROW[config.eventType] || EVENT_EYEBROW.custom;
  const initials = getInitials(config.hosts, config.title);
  const framed = Boolean(config.heroImageUrl);

  return (
    <section
      className={`inv-hero ${framed ? 'inv-hero--framed' : ''}`}
      style={framed ? undefined : { background: `radial-gradient(ellipse at 50% 20%, ${config.gradientTo} 0%, ${config.gradientFrom} 60%)` }}
    >
      {!framed && (
        <>
          <div className="inv-hero-noise" aria-hidden="true" />
          <div className="inv-hero-vignette" aria-hidden="true" />
          <div className="inv-hero-orb" aria-hidden="true" style={{ top: '14%', left: '8%', width: '180px', height: '180px', background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)' }} />
          <div className="inv-hero-orb" aria-hidden="true" style={{ bottom: '18%', right: '6%', width: '140px', height: '140px', background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)', animationDelay: '-6s' }} />
        </>
      )}

      <div className="inv-hero-content animate-fade-up">
        <p className={`inv-eyebrow ${framed ? '' : 'inv-eyebrow--onphoto'}`}>
          <span aria-hidden="true">{emoji}</span> {eyebrow}
        </p>

        {framed ? (
          <div className="inv-hero-arch animate-fade-up-d1">
            <img src={config.heroImageUrl} alt="" loading="eager" />
          </div>
        ) : (
          <div className="inv-hero-emoji-ring animate-fade-up-d1" aria-hidden="true">{initials}</div>
        )}

        <h1 className={`inv-hero-title animate-fade-up-d1 ${framed ? 'inv-hero-title--onbg' : 'inv-hero-title--onphoto'}`}>
          {config.title}
        </h1>

        {config.subtitle && (
          <p className={`inv-hero-subtitle animate-fade-up-d1 ${framed ? 'inv-hero-subtitle--onbg' : 'inv-hero-subtitle--onphoto'}`}>
            {config.subtitle}
          </p>
        )}

        {config.eventDateLabel && (
          <p className={`inv-hero-date animate-fade-up-d1 ${framed ? 'inv-hero-date--onbg' : 'inv-hero-date--onphoto'}`}>
            {config.eventDateLabel}
          </p>
        )}

        <div className={`inv-headline-divider animate-fade-up-d1 ${framed ? '' : 'inv-headline-divider--onphoto'}`}>
          <span className="inv-headline-divider-mark" aria-hidden="true">&#10022;</span>
        </div>
      </div>

      {!framed && (
        <div className="inv-hero-scroll-cue" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      )}
    </section>
  );
}
