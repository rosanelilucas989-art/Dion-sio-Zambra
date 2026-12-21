import { SALES_CONFIG } from '../config/salesConfig';
import { COMPLETE_PLAN_BUNDLE_IMAGE, COMPLETE_PLAN_FEATURES } from '../data/salesContent';
import { isExternalCheckoutConfigured } from '../utils/salesHelpers';
import { FeatureKindIcon } from './Icons';
import { MediaFrame } from './MediaFrame';
import { TrustRow } from './TrustRow';

export function OfferSection() {
  const isLiveExternal = isExternalCheckoutConfigured(SALES_CONFIG.checkoutUrl);

  return (
    <section
      id="oferta"
      className="bg-[#111216] border-y border-white/[0.06] px-4 sm:px-6 py-[clamp(44px,5.6vw,68px)]"
    >
      <div className="max-w-[1120px] mx-auto">
        <h2 className="m-0 font-display font-extrabold uppercase text-[clamp(1.3rem,3.1vw,1.95rem)] leading-[1.24] tracking-[-0.01em] text-center text-balance text-white">
          GARANTIZA TU <span className="text-[#FF7A1A]">PLAN COMPLETO</span>
        </h2>
        <p className="mt-2.5 mx-auto max-w-[58ch] text-center text-[#A4A8B4] text-[0.95rem]">
          Accede hoy mismo a más de 3.500 moldes para disfrutar tardes creativas sin pantallas con
          tus hijos, con todos los bonos incluidos y acceso vitalicio.
        </p>

        {/* Single Centered Plan Completo Card — Zero alternative plans, zero strikethrough prices, zero checkout form */}
        <div className="mt-[clamp(30px,3.8vw,42px)] max-w-[460px] mx-auto">
          <div
            data-testid="single-offer-card"
            className="relative flex flex-col bg-[#16181F] border-2 border-[#FF6B00] rounded-[16px] px-5 sm:px-6 pt-8 pb-6 text-center shadow-[0_20px_50px_rgba(255,107,0,0.16)]"
          >
            <span className="absolute -top-[14px] left-1/2 -translate-x-1/2 bg-[#FF6B00] text-white rounded-full px-4 py-[5px] font-display text-[0.65rem] font-extrabold tracking-[0.1em] uppercase whitespace-nowrap shadow-[0_4px_14px_rgba(255,107,0,0.45)]">
              OFERTA ÚNICA COMPLETA
            </span>

            <h3 className="m-0 font-display text-[1.15rem] font-extrabold uppercase leading-[1.3] tracking-[0.01em] text-white">
              {SALES_CONFIG.planName}
            </h3>

            <div className="mt-4">
              <MediaFrame
                src={COMPLETE_PLAN_BUNDLE_IMAGE}
                alt="Todo lo que está incluido en el Plan Completo de ArtePapel 3D para padres e hijos"
                aspectClass="aspect-[4/3]"
                className="border border-white/10"
              />
            </div>

            <hr className="border-0 border-t border-white/10 my-[18px]" />

            <ul className="list-none m-0 p-0 flex flex-col gap-[11px] text-left">
              {COMPLETE_PLAN_FEATURES.map((feat) => (
                <li
                  key={feat.label}
                  className={`flex items-start gap-2.5 text-[0.84rem] leading-[1.4] ${
                    feat.kind === 'star'
                      ? 'font-bold text-white'
                      : feat.kind === 'gift'
                        ? 'font-semibold text-[#FFB067]'
                        : 'text-[#D6D8E0]'
                  }`}
                >
                  <FeatureKindIcon kind={feat.kind} />
                  <span>{feat.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-[18px]">
              <hr className="border-0 border-t border-white/10 mb-[18px]" />

              <div className="text-center">
                <p
                  data-testid="offer-price"
                  className="m-0 font-display font-extrabold text-[clamp(2.8rem,8vw,3.75rem)] leading-[1.08] tracking-[-0.02em] text-[#FF7A1A] tabular-nums"
                >
                  <span className="text-[1.15rem] font-bold align-baseline text-[#FFB067]">
                    {SALES_CONFIG.priceCurrency}
                  </span>{' '}
                  {SALES_CONFIG.priceAmount}
                </p>
                <p className="mt-1 mb-0 text-[0.76rem] font-semibold uppercase tracking-[0.06em] text-[#9EA2AE]">
                  {SALES_CONFIG.paymentNote}
                </p>
              </div>

              {/* BOTÓN PREPARADO PARA INSERTAR TU PROPIO ENLACE DE CHECKOUT EN src/config/salesConfig.ts */}
              <a
                data-checkout-link="true"
                href={SALES_CONFIG.checkoutUrl}
                target={isLiveExternal ? '_blank' : undefined}
                rel={isLiveExternal ? 'noopener noreferrer' : undefined}
                className="btn-cta-orange mt-5 w-full inline-flex items-center justify-center gap-2.5 no-underline text-center font-display font-extrabold uppercase tracking-[0.02em] rounded-[10px] py-4 px-5 text-[0.86rem] focus-visible:outline-3 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                QUIERO EL PLAN COMPLETO
              </a>
            </div>
          </div>
        </div>

        <TrustRow className="mt-[26px]" />
      </div>
    </section>
  );
}
