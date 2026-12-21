import { useMemo } from 'react';
import {
  BENEFITS,
  BONUSES,
  GALLERY_ITEMS,
  METHOD_STEPS,
  TESTIMONIALS,
} from './data/salesContent';
import { formatSpanishDate } from './utils/salesHelpers';
import {
  ArrowRightIcon,
  BenefitIcon,
  FiveStarsIcon,
  HeartBadgeIcon,
  SpanishApprovedSealOverlay,
} from './components/Icons';
import { MediaFrame } from './components/MediaFrame';
import { PrinterScene } from './components/PrinterScene';
import { TrustRow } from './components/TrustRow';
import { OfferSection } from './components/OfferSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  const todayFormatted = useMemo(() => formatSpanishDate(new Date()), []);

  return (
    <div id="topo" className="min-h-screen bg-[#0A0A0C] text-[#F5F5F7]">
      {/* ============ BARRA SUPERIOR DE PROMOCIÓN ============ */}
      <div className="bg-[#D94E00] text-white py-3 px-4 text-center">
        <p className="m-0 font-display font-bold text-[14px] sm:text-[15px] leading-[1.35] tracking-[0.005em] text-balance">
          Promoción especial para familias disponible hoy en esta página:{' '}
          <span className="tabular-nums">{todayFormatted}</span>
        </p>
      </div>

      <main>
        {/* ============ HERO ============ */}
        <section className="bg-[linear-gradient(180deg,#1A120C_0%,#100F13_52%,#0A0A0C_100%)] px-4 sm:px-6 pt-[clamp(30px,4.4vw,48px)] pb-[clamp(30px,4.2vw,48px)] text-center">
          <div className="max-w-[1120px] mx-auto">
            <h1 className="m-0 font-display font-extrabold uppercase text-[clamp(1.42rem,3.6vw,2.28rem)] leading-[1.18] tracking-[-0.015em] text-balance text-white">
              Aleja a tus hijos de las pantallas y crea{' '}
              <span className="text-[#FF7A1A]">
                esculturas 3D
                <br className="hidden min-[820px]:inline" /> en familia
              </span>{' '}
              usando solo tijeras y pegamento
            </h1>

            <PrinterScene />

            <p className="mt-[clamp(14px,2vw,20px)] mx-auto max-w-[64ch] text-[#B6BAC6] text-[clamp(0.9rem,1.9vw,1.02rem)] leading-[1.6]">
              “El método japonés de armado guiado por números que reemplaza el exceso de celular y
              tablet por horas de concentración, creatividad y conexión real entre padres e hijos,
              incluso si nunca hicieron manualidades.”
            </p>

            <div className="mt-[clamp(18px,2.6vw,26px)]">
              <a
                href="#oferta"
                className="btn-cta-orange inline-flex items-center justify-center gap-2.5 no-underline text-center font-display font-bold uppercase tracking-[0.015em] rounded-full py-4 px-8 sm:px-[34px] text-[clamp(0.8rem,1.9vw,0.95rem)] max-[480px]:w-full max-[480px]:max-w-[340px] focus-visible:outline-3 focus-visible:outline-white focus-visible:outline-offset-3"
              >
                <span>Quiero acceder a los moldes</span>
                <ArrowRightIcon />
              </a>
            </div>

            <TrustRow />
          </div>
        </section>

        {/* ============ NO ES SOLO UN PASATIEMPO ============ */}
        <section className="bg-[#111216] border-y border-white/[0.06] px-4 sm:px-6 py-[clamp(40px,5.4vw,62px)]">
          <div className="max-w-[1120px] mx-auto">
            <h2 className="m-0 font-display font-extrabold uppercase text-[clamp(1.3rem,3.1vw,1.95rem)] leading-[1.24] tracking-[-0.01em] text-center text-balance text-white">
              No es solo un pasatiempo
              <br />
              <span className="text-[#FF7A1A]">Menos pantallas,</span> más conexión en familia
            </h2>

            <ul className="list-none mt-[clamp(22px,3vw,32px)] p-0 grid grid-cols-2 sm:grid-cols-4 gap-[18px]">
              {BENEFITS.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col items-center text-center gap-2.5"
                >
                  <BenefitIcon id={item.id} />
                  <span className="text-[0.82rem] font-bold text-[#F0F1F5] leading-[1.3] max-w-[16ch]">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ CONOCE EL MÉTODO JAPONÉS ============ */}
        <section className="bg-[#0A0A0C] px-4 sm:px-6 py-[clamp(40px,5.4vw,62px)]">
          <div className="max-w-[1120px] mx-auto">
            <h2 className="m-0 font-display font-extrabold uppercase text-[clamp(1.3rem,3.1vw,1.95rem)] leading-[1.24] tracking-[-0.01em] text-center text-balance text-white">
              Conoce el <span className="text-[#FF7A1A]">método japonés</span>
            </h2>
            <p className="mt-2.5 mx-auto max-w-[60ch] text-center text-[#A4A8B4] text-[0.95rem]">
              Moldes paso a paso pensados para que padres e hijos armen juntos sin frustración,
              dejen atrás el aburrimiento frente a las pantallas y creen figuras 3D inolvidables en
              casa
            </p>

            <div className="mt-[clamp(22px,3vw,32px)] grid grid-cols-1 md:grid-cols-3 gap-[22px]">
              {METHOD_STEPS.map((step) => (
                <article key={step.id}>
                  <MediaFrame
                    src={step.image}
                    alt={step.alt}
                    aspectClass="aspect-square"
                    className="border border-white/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
                  >
                    {step.hasApprovedSeal && <SpanishApprovedSealOverlay />}
                  </MediaFrame>
                  <h3 className="mt-[13px] mb-[5px] font-display text-[0.95rem] font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="m-0 text-[0.82rem] leading-[1.55] text-[#A4A8B4]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ GALERÍA DE EJEMPLOS ============ */}
        <section className="bg-[#111216] border-y border-white/[0.06] px-4 sm:px-6 py-[clamp(40px,5.4vw,62px)]">
          <div className="max-w-[1120px] mx-auto">
            <h2 className="m-0 font-display font-extrabold uppercase text-[clamp(1.3rem,3.1vw,1.95rem)] leading-[1.24] tracking-[-0.01em] text-center text-balance text-white">
              Mira lo que podrán <span className="text-[#FF7A1A]">armar juntos en casa</span>
            </h2>
            <p className="mt-2.5 mx-auto max-w-[60ch] text-center text-[#A4A8B4] text-[0.95rem]">
              Descubre una pequeña muestra real de los personajes y esculturas que tus hijos querrán
              imprimir, armar y coleccionar
            </p>

            <div className="mt-[clamp(22px,3vw,30px)] grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
              {GALLERY_ITEMS.map((item) => (
                <MediaFrame
                  key={item.id}
                  src={item.image}
                  alt={item.alt}
                  aspectClass="aspect-square"
                  className="border border-white/[0.08] shadow-[0_6px_18px_rgba(0,0,0,0.38)]"
                />
              ))}
            </div>

            <div className="mt-[26px] text-center">
              <a
                href="#oferta"
                className="btn-cta-orange inline-flex items-center justify-center gap-2.5 no-underline text-center font-display font-bold uppercase tracking-[0.015em] rounded-full py-4 px-8 sm:px-[34px] text-[clamp(0.8rem,1.9vw,0.95rem)] max-[480px]:w-full max-[480px]:max-w-[340px] focus-visible:outline-3 focus-visible:outline-white focus-visible:outline-offset-3"
              >
                <span>Quiero los moldes para mi familia</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </section>

        {/* ============ BONOS EXCLUSIVOS ============ */}
        <section className="bg-[#0D0E12] px-4 sm:px-6 py-[clamp(40px,5.4vw,62px)]">
          <div className="max-w-[1120px] mx-auto">
            <h2 className="m-0 font-display font-extrabold uppercase text-[clamp(1.3rem,3.1vw,1.95rem)] leading-[1.24] tracking-[-0.01em] text-center text-balance text-white">
              ¡Bonos exclusivos <span className="text-[#FF7A1A]">gratis hoy!</span>
            </h2>
            <p className="mt-2.5 mx-auto max-w-[60ch] text-center text-[#A4A8B4] text-[0.95rem]">
              Todos incluidos gratis en el Plan Completo de ArtePapel 3D para que nunca falten
              tardes creativas en casa:
            </p>

            <div className="mt-[clamp(22px,3vw,32px)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
              {BONUSES.map((bonus) => (
                <article
                  key={bonus.id}
                  className="bg-[#15161D] border border-white/[0.08] rounded-[12px] p-3 shadow-[0_8px_22px_rgba(0,0,0,0.35)] flex flex-col text-center"
                >
                  <MediaFrame src={bonus.image} alt={bonus.alt} aspectClass="aspect-square" />
                  <span className="self-center mt-[11px] bg-[#FF6B00] text-white rounded-full px-[11px] py-[3px] font-display text-[0.62rem] font-bold tracking-[0.09em] uppercase">
                    {bonus.tag}
                  </span>
                  <h3 className="mt-2 mb-[5px] font-display text-[0.88rem] font-bold text-white">
                    {bonus.title}
                  </h3>
                  <p className="mt-0 mb-3 text-[0.76rem] leading-[1.48] text-[#A4A8B4]">
                    {bonus.description}
                  </p>
                  <div className="mt-auto pt-1 flex items-center justify-center">
                    <span className="bg-[#FF6B00]/15 text-[#FFA454] border border-[#FF6B00]/40 rounded-full px-3 py-[3px] font-display text-[0.7rem] font-extrabold uppercase tracking-[0.04em]">
                      {bonus.badgeText}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ TESTIMONIOS (BANDA NARANJA DE ALTO IMPACTO) ============ */}
        <section className="bg-[linear-gradient(160deg,#E8590C_0%,#C84600_55%,#963000_100%)] px-4 sm:px-6 py-[clamp(40px,5.4vw,62px)]">
          <div className="max-w-[1120px] mx-auto">
            <h2 className="m-0 font-display font-extrabold uppercase text-[clamp(1.3rem,3.1vw,1.95rem)] leading-[1.24] tracking-[-0.01em] text-center text-balance text-white">
              Padres y madres reales
              <br />
              Momentos reales en familia
            </h2>
            <p className="mt-2.5 mx-auto max-w-[60ch] text-center text-white/90 text-[0.95rem]">
              Mira lo que mamás y papás de nuestra comunidad ya están creando junto a sus hijos.
            </p>

            <div className="mt-[clamp(20px,3vw,28px)] grid grid-cols-1 min-[820px]:grid-cols-3 gap-5 max-[819px]:max-w-[460px] max-[819px]:mx-auto">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.id}
                  className="flex flex-col bg-[#121318] border border-white/10 rounded-[13px] p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.42)]"
                >
                  <div className="flex items-center gap-[9px]">
                    <div className="w-[34px] h-[34px] flex-none rounded-full overflow-hidden border border-[#FF7A1A]/50 bg-[#1F2028]">
                      <img
                        src={t.avatar}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[50%_28%]"
                      />
                    </div>
                    <div>
                      <div className="text-[0.82rem] font-bold leading-[1.2] text-white">
                        {t.name}
                      </div>
                      <div className="text-[0.68rem] text-[#9EA2AE]">{t.city}</div>
                      <FiveStarsIcon />
                    </div>
                  </div>

                  <p className="mt-2.5 mb-0 text-[0.8rem] leading-[1.52] text-[#D8DBE4]">
                    {t.quote}
                  </p>

                  <div className="relative mt-auto pt-[13px]">
                    <MediaFrame
                      src={t.photo}
                      alt={t.photoAlt}
                      aspectClass="aspect-square"
                      className="rounded-[9px]"
                    />
                    <span
                      className="absolute right-2 bottom-2 z-[2] w-6 h-6 rounded-full bg-[#121318]/92 border border-white/15 grid place-items-center shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                      aria-hidden="true"
                    >
                      <HeartBadgeIcon />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ OFERTA ÚNICA: PLAN COMPLETO US$ 9,99 ============ */}
        <OfferSection />

        {/* ============ GARANTÍA DE 15 DÍAS ============ */}
        <section className="bg-[#0A0A0C] px-4 sm:px-6 py-[clamp(30px,4vw,44px)]">
          <div className="max-w-[1120px] mx-auto">
            <div className="bg-[linear-gradient(135deg,#E05200_0%,#A83800_100%)] rounded-[16px] p-[clamp(20px,3.2vw,30px)] flex flex-col md:flex-row items-center gap-[clamp(16px,3vw,28px)] text-white shadow-[0_14px_34px_rgba(224,82,0,0.28)] max-md:text-center">
              <div
                className="flex-none w-[clamp(88px,12vw,118px)] h-[clamp(88px,12vw,118px)] rounded-full border-[3px] border-white/90 bg-black/20 grid place-items-center text-center leading-[1.05]"
                aria-label="Garantía de 15 días"
              >
                <div>
                  <span className="block font-display text-[0.56rem] font-bold tracking-[0.12em] mb-0.5">
                    GARANTÍA
                  </span>
                  <b className="block font-display text-[1.95rem] font-extrabold tabular-nums">15</b>
                  <span className="block font-display text-[0.6rem] font-bold tracking-[0.16em]">
                    DÍAS
                  </span>
                </div>
              </div>

              <div>
                <h2 className="m-0 mb-[7px] font-display font-extrabold uppercase text-[clamp(1.1rem,2.6vw,1.6rem)] leading-[1.24] text-white md:text-left text-center">
                  Riesgo cero: pruébalo en familia por 15 días
                </h2>
                <p className="m-0 text-[0.86rem] leading-[1.55] text-white/95 max-w-[62ch]">
                  Estamos tan seguros de que tú y tus hijos amarán estos moldes que te ofrecemos una
                  garantía incondicional de 15 días.
                </p>
                <p className="mt-2.5 mb-0 text-[0.86rem] leading-[1.55] text-white/95 max-w-[62ch]">
                  Si los revisas en casa y sientes que no son para tu familia o simplemente cambias
                  de opinión, te devolvemos el 100 % de tu dinero. Sin preguntas y sin letra
                  pequeña. Solo basta un correo electrónico.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PREGUNTAS FRECUENTES ============ */}
        <FaqSection />

        {/* ============ CTA FINAL ============ */}
        <section className="bg-[linear-gradient(135deg,#1A0C04_0%,#3D1804_55%,#0C0C0F_100%)] border-t border-[#FF6B00]/30 px-4 sm:px-6 py-[clamp(36px,5vw,54px)] text-center">
          <div className="max-w-[1120px] mx-auto">
            <h2 className="m-0 font-display font-extrabold uppercase text-[clamp(1.3rem,3.1vw,1.95rem)] leading-[1.24] tracking-[-0.01em] text-center text-balance text-white">
              ¿Listo para cambiar las pantallas por tiempo en familia?
            </h2>
            <p className="mt-2.5 mx-auto max-w-[54ch] text-white/85 text-[0.9rem]">
              Únete a miles de padres y madres que ya convirtieron tardes de aburrimiento en
              momentos creativos inolvidables con sus hijos.
            </p>

            <div className="mt-[clamp(18px,2.6vw,26px)]">
              <a
                href="#oferta"
                className="btn-cta-orange inline-flex items-center justify-center gap-2.5 no-underline text-center font-display font-bold uppercase tracking-[0.015em] rounded-full py-4 px-8 sm:px-[34px] text-[clamp(0.8rem,1.9vw,0.95rem)] max-[480px]:w-full max-[480px]:max-w-[340px] focus-visible:outline-3 focus-visible:outline-white focus-visible:outline-offset-3"
              >
                <span>Quiero acceder a los +3.500 moldes</span>
                <ArrowRightIcon />
              </a>
            </div>

            <TrustRow variant="light" />
          </div>
        </section>
      </main>

      {/* ============ PIE DE PÁGINA ============ */}
      <Footer />
    </div>
  );
}
