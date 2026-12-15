import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface EuclidVisionaryOpticsCaseStudyProps {
  theme: 'dark' | 'light';
}

const IMG = {
  btnCurrent: '/assets/aistudio/btn-current_ebf47a4e.webp',
  btnSuggested: '/assets/aistudio/btn-suggested_4f4068b4.webp',
  dlgDrilldot: '/assets/aistudio/dlg-drilldot_dc9ffe0b.webp',
  dlgEccentricityOff: '/assets/aistudio/dlg-eccentricity-off_71ae6e35.webp',
  dlgEccentricityOn: '/assets/aistudio/dlg-eccentricity-on_a9e57a3c.webp',
  dlgFenestration: '/assets/aistudio/dlg-fenestration_4546dfe5.webp',
  dlgHoa: '/assets/aistudio/dlg-hoa_39575e3b.webp',
  dlgLensNotes: '/assets/aistudio/dlg-lens-notes_9a4a76de.webp',
  dlgMultiMeridian: '/assets/aistudio/dlg-multi-meridian_751b7074.webp',
  dlgNotch: '/assets/aistudio/dlg-notch_ad69f373.webp',
  dlgPrecisionLift: '/assets/aistudio/dlg-precision-lift_017dad7e.webp',
  dlgPresbyopia: '/assets/aistudio/dlg-presbyopia_3153f32b.webp',
  dlgPrism: '/assets/aistudio/dlg-prism_788bfc50.webp',
  dlgTpc: '/assets/aistudio/dlg-tpc_3e9d144d.webp',
  earlyBothTables: '/assets/aistudio/early-both-tables_bdd860f0.webp',
  earlyPlaceOrders: '/assets/aistudio/early-place-orders_eb719e5a.webp',
  finalBrandACalculated: '/assets/aistudio/final-brand-a-calculated_56593127.webp',
  finalBrandALensCollapsed: '/assets/aistudio/final-brand-a-lens-collapsed_253ac81e.webp',
  finalBrandALensExpanded: '/assets/aistudio/final-brand-a-lens-expanded_5c8bfbb7.webp',
  finalBrandAOrder: '/assets/aistudio/final-brand-a-order_884930ac.webp',
  finalBrandAOrderEmpty: '/assets/aistudio/final-brand-a-order-empty_2574b5a5.webp',
  finalBrandBAx: '/assets/aistudio/final-brand-b-ax_cbfb2ef4.webp',
  finalBrandBBilling: '/assets/aistudio/final-brand-b-billing_5726b3c4.webp',
  finalBrandBDx: '/assets/aistudio/final-brand-b-dx_a9661cea.webp',
  finalBrandBRx: '/assets/aistudio/final-brand-b-rx_04071886.webp',
  legacyBrandAExam: '/assets/aistudio/legacy-brand-a-exam_31a852f7.webp',
  legacyBrandAOrder: '/assets/aistudio/legacy-brand-a-order_51b2c157.webp',
  legacyBrandAOrderlineModal: '/assets/aistudio/legacy-brand-a-orderline-modal_52f40d24.webp',
  legacyBrandBAccessories: '/assets/aistudio/legacy-brand-b-accessories_2559adc8.webp',
  legacyBrandBAx: '/assets/aistudio/legacy-brand-b-ax_f67c3056.webp',
  legacyBrandBBilling: '/assets/aistudio/legacy-brand-b-billing_0739cd08.webp',
  legacyBrandBDx: '/assets/aistudio/legacy-brand-b-dx_4a15fcd0.webp',
  legacyBrandBLensParams: '/assets/aistudio/legacy-brand-b-lens-params_7610314d.webp',
  legacyBrandBOrders: '/assets/aistudio/legacy-brand-b-orders_bd536d83.webp',
  legacyBrandBShipping: '/assets/aistudio/legacy-brand-b-shipping_a6664775.webp',
  legacyBrandBTpc: '/assets/aistudio/legacy-brand-b-tpc_87db798d.webp',
  point1: '/assets/aistudio/point-1_791c1f7c.webp',
  point2: '/assets/aistudio/point-2_77649fef.webp',
  point3: '/assets/aistudio/point-3_47a6e609.webp',
  preSldsBrandAOrder: '/assets/aistudio/pre-slds-brand-a-order_7717b341.webp',
  preSldsBrandBRx: '/assets/aistudio/pre-slds-brand-b-rx_1a070fc2.webp',
  tangentCalculator: '/assets/aistudio/tangent-calculator_2566d976.webp',
  v1BrandAOrder: '/assets/aistudio/v1-brand-a-order_1549dfe2.webp',
  v1BrandASteps: '/assets/aistudio/v1-brand-a-steps_a29a087a.webp',
  v1BrandBBilling: '/assets/aistudio/v1-brand-b-billing_580f1bcf.webp',
  v1BrandBDx: '/assets/aistudio/v1-brand-b-dx_12c79fb5.webp',
  v1BrandBRx: '/assets/aistudio/v1-brand-b-rx_26a8aa65.webp',
  v2BrandAExam: '/assets/aistudio/v2-brand-a-exam_b5ecd3ae.webp',
  v2BrandAOrder: '/assets/aistudio/v2-brand-a-order_aaae8ce7.webp',
  v2BrandAOrderline: '/assets/aistudio/v2-brand-a-orderline_42c2eea1.webp',
  v2BrandBRx: '/assets/aistudio/v2-brand-b-rx_eba7c2a5.webp',
  v2BrandBShipping: '/assets/aistudio/v2-brand-b-shipping_e782de2c.webp',
} as const;

type ArStyle = React.CSSProperties & { '--ar'?: number | string };

export const EuclidVisionaryOpticsCaseStudy: React.FC<EuclidVisionaryOpticsCaseStudyProps> = ({
  theme,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [zoomed, setZoomed] = useState<{ src: string; alt: string } | null>(null);

  // Scroll-reveal animation observer
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const elements = Array.from(container.querySelectorAll<HTMLElement>('.rv'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    elements.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        observer.observe(el);
      } else {
        el.classList.add('in');
      }
    });

    return () => observer.disconnect();
  }, []);

  // Close lightbox on Escape key
  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomed(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomed]);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const img = target?.closest('img[data-zoom]') as HTMLImageElement | null;
    if (img) {
      setZoomed({
        src: img.dataset.full || img.currentSrc || img.src,
        alt: img.alt || '',
      });
    }
  };

  const arStyle = (value: number): ArStyle => ({ '--ar': value });

  return (
    <div
      ref={rootRef}
      className="euclid-cs"
      data-euclid-theme={theme}
      onClick={handleContainerClick}
    >
      {/* HERO */}
      <header className="hero band" id="top">
        <div className="wrap">
          <div className="titlerow">
            <h1>One order window for two lens brands</h1>
          </div>
          <p>
            After one lens company acquired another, placing an order meant first working out which
            brand&apos;s tool the lens belonged to. I redesigned order creation in Salesforce so
            anyone can order either brand&apos;s lenses from one place, in the same way.
          </p>
          <dl className="meta">
            <div>
              <dt>My role</dt>
              <dd>UI/UX designer, the only designer</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>1 designer, 1 PM, 3 developers</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>About 6 weeks of design, 3 months with iterations</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>Salesforce (Lightning)</dd>
            </div>
            <div>
              <dt>Customers</dt>
              <dd>Doctors and clinics</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Live in production</dd>
            </div>
          </dl>
          <figure>
            <div className="art" aria-label="Two old ordering tools merging into one new order window">
              <div className="art-in">
                <div className="win old e">
                  <div className="wbar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <img
                    decoding="async"
                    src={IMG.legacyBrandAOrder}
                    width={1600}
                    height={720}
                    alt=""
                  />
                </div>
                <div className="win old v">
                  <div className="wbar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <img
                    decoding="async"
                    src={IMG.legacyBrandBLensParams}
                    width={1570}
                    height={717}
                    alt=""
                  />
                </div>
                <div className="win new">
                  <div className="wbar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <img
                    decoding="async"
                    src={IMG.finalBrandAOrder}
                    width={1512}
                    height={1568}
                    alt="The final Order Creation page in Salesforce Lightning, with a tab for each brand"
                  />
                </div>
              </div>
            </div>
            <figcaption className="cap">Two old tools in the back, one window in front.</figcaption>
          </figure>
        </div>
      </header>

      {/* OVERVIEW */}
      <section className="band scroll-mt-16" id="topic-overview">
        <div className="wrap">
          <span className="label">Overview</span>
          <h2>The short version</h2>
          <div className="tldr rv">
            <div>
              <b>The problem</b>
              <p>
                Two brands, two ordering tools. Brand A orders lived on a dense page inside
                Salesforce. Brand B had its own portal with a different layout, different words and
                a different number of steps. New employees had to learn both.
              </p>
            </div>
            <div>
              <b>What I did</b>
              <p>
                I mapped both flows field by field, found the parts that were really the same job,
                and designed one order window with a brand switch at the top. The shared parts look
                and work the same. Only the lens details change by brand. As the last step, I
                rebuilt the final UI on Salesforce&apos;s Lightning Design System and checked it
                against WCAG 2.1 AA.
              </p>
            </div>
            <div>
              <b>The result</b>
              <p>
                One window and one flow for every lens type: order information, then two steps. The
                keyboard shortcuts people already knew still work. It&apos;s live in production, and
                training new staff is now mostly a walkthrough of the page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTEXT */}
      <section className="band alt scroll-mt-16" id="topic-context">
        <div className="wrap">
          <span className="label">Context</span>
          <h2>Two companies, one sales team</h2>
          <p className="intro">
            In 2022, a company that makes ortho-k lenses for children (Brand A) acquired a company
            that makes custom scleral lenses (Brand B). Both kept their own brands, but their sales
            and order teams came together. Orders come only from doctors and clinics, and they are
            placed through Salesforce. Company names are hidden for confidentiality.
          </p>
          <div className="brands">
            <article className="card brand rv">
              <h3>
                <span className="sw" style={{ background: '#0097d7' }} />
                Brand A
              </h3>
              <ul className="facts">
                <li>
                  <span>Makes</span>Ortho-K (orthokeratology) lenses for myopia control
                </li>
                <li>
                  <span>Mainly for</span>Children, roughly 8 to 12 years old
                </li>
                <li>
                  <span>Ordered in</span>A custom page inside Salesforce
                </li>
                <li>
                  <span>How it worked</span>One long page, a pop-up for each order line, then a
                  separate exam screen for both eyes
                </li>
              </ul>
            </article>
            <article className="card brand rv">
              <h3>
                <span className="sw" style={{ background: '#e8743b' }} />
                Brand B
              </h3>
              <ul className="facts">
                <li>
                  <span>Makes</span>Custom scleral and specialty lenses, with very fine control over
                  every parameter
                </li>
                <li>
                  <span>Mainly for</span>People of every age
                </li>
                <li>
                  <span>Ordered in</span>Its own separate web portal
                </li>
                <li>
                  <span>How it worked</span>Three order types, each a row of tabs: Rx (custom
                  prescription lenses), Dx (diagnostic fitting sets for trying lenses on) and Ax
                  (accessories)
                </li>
              </ul>
            </article>
          </div>
          <p className="callout rv">
            <b>The ask</b>Put both brands&apos; ordering into a single window, keep it consistent,
            and make it easy for new employees to order any lens.
          </p>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="band scroll-mt-16" id="topic-problem">
        <div className="wrap">
          <span className="label">The problem</span>
          <h2>Same job, two very different tools</h2>
          <p className="intro">
            Ordering a lens is the same job for both brands: say who it&apos;s for, where it ships,
            what lens it is and what it costs. But the two tools asked for it in completely
            different ways. Here&apos;s what someone had to deal with before.
          </p>
          <div className="gallery" style={arStyle(2.205)}>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandAOrder}
                  width={1600}
                  height={720}
                  alt="Brand A's old order page inside Salesforce"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-e">Brand A</span>
                <b>The order page.</b> Dark teal, small white labels, two empty tables, and a red
                Reset Order button right next to everyday actions.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandAOrderlineModal}
                  width={1511}
                  height={687}
                  alt="Brand A's order line pop-up"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-e">Brand A</span>
                <b>Add a lens, get a pop-up.</b> Patient, lens design, material and warranty go into
                a modal on top of the page.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandAExam}
                  width={1512}
                  height={687}
                  alt="Brand A's exam data screen"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-e">Brand A</span>
                <b>Then a separate exam screen.</b> Exam data and adjustments for each eye, plus
                Calculate Exam (F11) and Add Product (F8).
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandBOrders}
                  width={935}
                  height={425}
                  alt="Brand B order list in its own portal"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Brand B</span>
                <b>A different app altogether.</b> Its own sidebar, its own order list, and Rx, Dx
                and Ax buttons to start an order.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandBLensParams}
                  width={1570}
                  height={717}
                  alt="Brand B lens parameters tab"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Brand B</span>
                <b>Lens parameters.</b> More than 40 small fields and eleven feature buttons on one
                tab.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandBDx}
                  width={1560}
                  height={707}
                  alt="Brand B fitting-set order screen"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Brand B</span>
                <b>Fitting-set orders (Dx).</b> Diagnostic fitting sets with a 12-lens table, behind
                the same four tabs.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandBAccessories}
                  width={1560}
                  height={707}
                  alt="Brand B accessories tab"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Brand B</span>
                <b>Hidden rules.</b> &ldquo;Please double click on &apos;Quantity&apos; field to
                change the quantity.&rdquo;
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandBShipping}
                  width={1561}
                  height={709}
                  alt="Brand B shipping tab"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Brand B</span>
                <b>Shipping, tab three.</b> Address, method and UPS options live on their own tab.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandBBilling}
                  width={1560}
                  height={702}
                  alt="Brand B billing tab with an error banner"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Brand B</span>
                <b>Errors far from the problem.</b> &ldquo;Please select shipping address&rdquo;
                appears as a banner at the top of the billing tab.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  src={IMG.legacyBrandBAx}
                  width={1560}
                  height={709}
                  alt="Brand B accessories order screen"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Brand B</span>
                <b>Accessory orders (Ax).</b> Accessories only, so three tabs instead of four. The
                flow changed shape by order type.
              </figcaption>
            </figure>
          </div>
          <p className="small mute" style={{ marginTop: '8px' }}>
            Brand, customer, patient and staff names are hidden in all screens.
          </p>

          <div className="sub">
            <h3>How I found the problems</h3>
            <div className="grid3">
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect className="d" pathLength={1} x="6" y="9" width="17" height="13" rx="1" />
                    <rect
                      className="m"
                      x="17"
                      y="18"
                      width="17"
                      height="13"
                      rx="1"
                      strokeDasharray="2 2.5"
                    />
                    <path className="d" pathLength={1} d="M9 13h8M9 16h6" />
                    <rect
                      className="n"
                      x="21.4"
                      y="7.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="15.4"
                      y="29.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <b>An audit of both tools</b>
                <p className="mute small">
                  Every screen, step and field of both tools, laid side by side.
                </p>
              </div>
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle className="d" pathLength={1} cx="12" cy="15" r="5" />
                    <circle className="m" cx="28" cy="25" r="5" strokeDasharray="2 2.5" />
                    <path className="m" d="M16 18l8 4" strokeDasharray="2 2.5" />
                    <rect
                      className="n"
                      x="10.4"
                      y="28.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="26.4"
                      y="8.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <path className="d" pathLength={1} d="M12 20v8M28 12v8" />
                  </svg>
                </span>
                <b>Talking to clients</b>
                <p className="mute small">
                  Conversations with a couple of the doctors and clinics who order lenses.
                </p>
              </div>
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect className="d" pathLength={1} x="8" y="7" width="20" height="26" rx="1" />
                    <path className="d" pathLength={1} d="M12 13h12M12 17h12M12 21h7" />
                    <circle className="m" cx="29" cy="28" r="6" strokeDasharray="2 2.5" />
                    <rect
                      className="n"
                      x="27.4"
                      y="26.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <b>Support tickets</b>
                <p className="mute small">
                  I asked the PM for the order-related support tickets and read through them.
                </p>
              </div>
            </div>
          </div>

          <div className="sub">
            <h3>What made ordering hard</h3>
            <div className="pains">
              <div className="card pain rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect className="d" pathLength={1} x="4" y="14" width="10" height="12" rx="1" />
                    <rect className="d" pathLength={1} x="26" y="14" width="10" height="12" rx="1" />
                    <path className="m" d="M14 20h12" strokeDasharray="2 2.5" />
                    <rect
                      className="n"
                      x="12.4"
                      y="18.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="24.4"
                      y="18.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <circle className="d" pathLength={1} cx="20" cy="20" r="3.5" />
                  </svg>
                </span>
                <h3>Two places to go</h3>
                <p>
                  Before typing anything, you had to know which company made the lens and open the
                  right tool.
                </p>
              </div>
              <div className="card pain rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path className="d" pathLength={1} d="M6 20h10" />
                    <path
                      className="m"
                      d="M16 20c5 0 6-9 13-9M16 20c5 0 6 9 13 9"
                      strokeDasharray="2 2.5"
                    />
                    <rect
                      className="n"
                      x="4.4"
                      y="18.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <circle className="n" cx="16" cy="20" r="1.8" fill="currentColor" stroke="none" />
                    <rect
                      className="n"
                      x="29.4"
                      y="9.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="29.4"
                      y="27.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <h3>Two ways to do one job</h3>
                <p>
                  Brand A: one page, a pop-up, then an exam screen. Brand B: four tabs in a row, or
                  three for accessories.
                </p>
              </div>
              <div className="card pain rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect className="d" pathLength={1} x="5" y="8" width="18" height="11" rx="1" />
                    <rect
                      className="m"
                      x="17"
                      y="21"
                      width="18"
                      height="11"
                      rx="1"
                      strokeDasharray="2 2.5"
                    />
                    <path className="d" pathLength={1} d="M9 13.5h10M21 26.5h10" />
                    <rect
                      className="n"
                      x="18.4"
                      y="18.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <h3>Different words, same thing</h3>
                <p>
                  &ldquo;Product Type&rdquo; in one tool was &ldquo;Product Code&rdquo; in the
                  other. Shipping was &ldquo;One Time Ship To&rdquo; here and &ldquo;Ship To
                  Lookup&rdquo; there.
                </p>
              </div>
              <div className="card pain rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle className="m" cx="20" cy="20" r="13" strokeDasharray="2 2.5" />
                    <circle className="d" pathLength={1} cx="20" cy="20" r="7" />
                    <path
                      className="n"
                      d="M20 13a7 7 0 010 14z"
                      fill="currentColor"
                      stroke="none"
                      opacity="0.25"
                    />
                    <rect
                      className="n"
                      x="31.4"
                      y="18.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="5.4"
                      y="18.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <h3>Hard to read</h3>
                <p>
                  Small white labels on dark teal, all-caps table headers, and a destructive red
                  button sitting with the everyday ones.
                </p>
              </div>
              <div className="card pain rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      className="m"
                      x="7"
                      y="7"
                      width="26"
                      height="26"
                      rx="1"
                      strokeDasharray="2 2.5"
                    />
                    <path className="d" pathLength={1} d="M12 20c3-5 13-5 16 0-3 5-13 5-16 0z" />
                    <circle className="d" pathLength={1} cx="20" cy="20" r="2.2" />
                    <rect
                      className="n"
                      x="5.4"
                      y="5.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="31.4"
                      y="31.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <h3>Hidden rules</h3>
                <p>
                  Double-click to edit a quantity. Errors shown in a banner at the top, far from the
                  field that caused them.
                </p>
              </div>
              <div className="card pain rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path className="m" d="M7 33h27M7 33V6" strokeDasharray="2 2.5" />
                    <path className="d" pathLength={1} d="M8 31c9 0 11-3 15-10s5-13 10-14" />
                    <rect
                      className="n"
                      x="21.4"
                      y="19.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <circle className="n" cx="33" cy="7" r="1.8" fill="currentColor" stroke="none" />
                    <rect
                      className="n"
                      x="6.4"
                      y="29.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <h3>A steep learning curve</h3>
                <p>
                  Every new employee had to learn two tools, two layouts and two vocabularies before
                  placing a first order.
                </p>
              </div>
            </div>
          </div>

          <div className="sub">
            <h3>One thing, many names</h3>
            <p className="mute">
              Lining the two tools up showed how much of the confusion came from words, not
              features. Each concept now has one name everywhere.
            </p>
            <div className="tw rv">
              <table className="stack">
                <thead>
                  <tr>
                    <th>What it is</th>
                    <th>Brand A said</th>
                    <th>Brand B said</th>
                    <th>Now, for both</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-l="What it is">The kind of lens</td>
                    <td data-l="Brand A said">Product Type: Ortho-K Lens</td>
                    <td data-l="Brand B said">Product Code: GP Lens</td>
                    <td data-l="Now, for both">Select Lens, then Product Type</td>
                  </tr>
                  <tr>
                    <td data-l="What it is">Where it ships</td>
                    <td data-l="Brand A said">One Time Ship To (OTS)</td>
                    <td data-l="Brand B said">Ship To Lookup, on a Shipping tab</td>
                    <td data-l="Now, for both">Ship to Patient or Ship to Account, Lookup, Add</td>
                  </tr>
                  <tr>
                    <td data-l="What it is">The account</td>
                    <td data-l="Brand A said">Account #</td>
                    <td data-l="Brand B said">Account #</td>
                    <td data-l="Now, for both">Account Number</td>
                  </tr>
                  <tr>
                    <td data-l="What it is">Price and invoice</td>
                    <td data-l="Brand A said">Not part of the page</td>
                    <td data-l="Brand B said">Billing Details tab</td>
                    <td data-l="Now, for both">Billing Details step</td>
                  </tr>
                  <tr>
                    <td data-l="What it is">Lens details</td>
                    <td data-l="Brand A said">Exam data for each eye, then Calculate Exam</td>
                    <td data-l="Brand B said">Power, lens details and eleven features</td>
                    <td data-l="Now, for both">Lens Parameter step, brand-specific inside</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* GOALS */}
      <section className="band alt scroll-mt-16" id="topic-goals">
        <div className="wrap">
          <span className="label">Goals</span>
          <h2>What we set out to do</h2>
          <div className="stackcards">
            <div className="card rv">
              <h3>Goals</h3>
              <ul className="ticks">
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="#0097d7"
                    strokeWidth="2.4"
                  >
                    <circle cx="12" cy="12" r="10" strokeWidth="1.6" />
                    <path className="d" pathLength={1} d="M7.5 12.5l3 3 6-6.5" />
                  </svg>
                  <div>
                    <b>One window for both brands</b>
                    <span>No switching between tools to place an order.</span>
                  </div>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="#0097d7"
                    strokeWidth="2.4"
                  >
                    <circle cx="12" cy="12" r="10" strokeWidth="1.6" />
                    <path className="d" pathLength={1} d="M7.5 12.5l3 3 6-6.5" />
                  </svg>
                  <div>
                    <b>One shape for every order</b>
                    <span>Learn it once and use it for Ortho-K, Rx, Dx and Ax.</span>
                  </div>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="#0097d7"
                    strokeWidth="2.4"
                  >
                    <circle cx="12" cy="12" r="10" strokeWidth="1.6" />
                    <path className="d" pathLength={1} d="M7.5 12.5l3 3 6-6.5" />
                  </svg>
                  <div>
                    <b>Keep experienced people fast</b>
                    <span>Keep the function-key shortcuts the old page already used.</span>
                  </div>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="#0097d7"
                    strokeWidth="2.4"
                  >
                    <circle cx="12" cy="12" r="10" strokeWidth="1.6" />
                    <path className="d" pathLength={1} d="M7.5 12.5l3 3 6-6.5" />
                  </svg>
                  <div>
                    <b>Respect both brands</b>
                    <span>Two brands stay two brands. Each keeps its clinical detail.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="card rv">
              <h3>Constraints</h3>
              <ul className="ticks">
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="#e8743b"
                    strokeWidth="2"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <path className="d" pathLength={1} d="M9 12h6" />
                  </svg>
                  <div>
                    <b>It lives inside Salesforce</b>
                    <span>
                      It had to feel at home in Lightning, so it uses Salesforce&apos;s own utility
                      and standard icons.
                    </span>
                  </div>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="#e8743b"
                    strokeWidth="2"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <path className="d" pathLength={1} d="M9 12h6" />
                  </svg>
                  <div>
                    <b>Clinical fields can&apos;t be dropped</b>
                    <span>
                      Ortho-K needs exam data for both eyes. Scleral lenses need dozens of
                      parameters. Simpler had to mean better organised, not fewer fields.
                    </span>
                  </div>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="#e8743b"
                    strokeWidth="2"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <path className="d" pathLength={1} d="M9 12h6" />
                  </svg>
                  <div>
                    <b>Every change has a build cost</b>
                    <span>
                      Each UI change had to be built and tested, so changes were reviewed with PMs
                      and developers before being locked.
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="band scroll-mt-16" id="topic-process">
        <div className="wrap">
          <span className="label">Process</span>
          <h2>How I got there</h2>
          <p className="intro">
            I started by laying both tools side by side, screen by screen, and writing down every
            step and field. Here are both old flows side by side, and the single flow that replaced
            them.
          </p>

          <div className="fmap rv">
            <div className="ftop">
              <div className="ftab">
                <div className="fth">
                  <b>Before · Brand A</b>
                  <span>7 steps, one page plus a pop-up and an exam screen</span>
                </div>
                <ol>
                  <li>
                    <i>1</i>
                    <span>Open the old order page in Salesforce</span>
                  </li>
                  <li>
                    <i>2</i>
                    <span>Order information</span>
                  </li>
                  <li>
                    <i>3</i>
                    <span>One Time Ship To, if needed</span>
                  </li>
                  <li>
                    <i>4</i>
                    <span>Add Product: pick a type, Add Order Line (F5)</span>
                  </li>
                  <li>
                    <i>5</i>
                    <span>Order Line Information pop-up</span>
                  </li>
                  <li>
                    <i>6</i>
                    <span>Exam Data screen, Calculate Exam (F11)</span>
                  </li>
                  <li>
                    <i>7</i>
                    <span>Back on the page, Save (F8)</span>
                  </li>
                </ol>
              </div>
              <div className="ftab">
                <div className="fth">
                  <b>Before · Brand B</b>
                  <span>7 steps, a separate portal with four tabs</span>
                </div>
                <ol>
                  <li>
                    <i>1</i>
                    <span>Open Brand B&apos;s own portal</span>
                  </li>
                  <li>
                    <i>2</i>
                    <span>Order list: choose Rx, Dx or Ax</span>
                  </li>
                  <li>
                    <i>3</i>
                    <span>Order header: account, practice, doctor, patient</span>
                  </li>
                  <li>
                    <i>4</i>
                    <span>Tab 1: Lens Parameters (or the Dx lens set)</span>
                  </li>
                  <li>
                    <i>5</i>
                    <span>Tab 2: Accessories</span>
                  </li>
                  <li>
                    <i>6</i>
                    <span>Tab 3: Shipping Details</span>
                  </li>
                  <li>
                    <i>7</i>
                    <span>Tab 4: Billing Details, Save or Submit</span>
                  </li>
                </ol>
              </div>
            </div>
            <svg className="farr" viewBox="0 0 640 116" aria-hidden="true">
              <path d="M160 6c-1.2 14 1.6 27 10.5 38.5 12 15.6 33.8 26.4 60.4 35.2 25.9 8.6 50.2 15.1 71.9 24.6" />
              <path d="M287.3 106.9l15.6-2.4-8.6-13.6" />
              <path d="M480 6c1.4 13.4-1.1 26.2-9.8 37.7-12.4 16.2-34.6 27-61.2 35.8-25.6 8.4-49.6 15-71.3 24.4" />
              <path d="M352.6 106.2l-15.2-2.6 9.4-13.3" />
            </svg>
            <div className="ftab now">
              <div className="fth">
                <b>Now · both brands</b>
                <span>6 steps, one page, the same for every lens</span>
              </div>
              <ol>
                <li>
                  <i>1</i>
                  <span>
                    <b>Pick the brand</b> <em>Brand A or Brand B tab, same page</em>
                  </span>
                </li>
                <li>
                  <i>2</i>
                  <span>
                    <b>Order information</b>{' '}
                    <em>Company, account, priority, carrier, need-by date</em>
                  </span>
                </li>
                <li>
                  <i>3</i>
                  <span>
                    <b>Shipping</b> <em>Ship to patient or account, look up or add</em>
                  </span>
                </li>
                <li>
                  <i>4</i>
                  <span>
                    <b>Select lens, Add Order Line (F5)</b>{' '}
                    <em>Ortho K, Rx, Dx or Ax. Accessories are their own type.</em>
                  </span>
                </li>
                <li>
                  <i>5</i>
                  <span>
                    <b>1. Lens Parameter</b> <em>The only step that differs by brand</em>
                  </span>
                </li>
                <li>
                  <i>6</i>
                  <span>
                    <b>2. Billing Details</b> <em>Check the price, then Save or Submit</em>
                  </span>
                </li>
              </ol>
            </div>
          </div>

          <div className="insight rv">
            <div>
              <blockquote>
                Most of an order was the same job in both tools. Only the lens details were really
                different.
              </blockquote>
              <p style={{ marginTop: '14px' }}>
                So the design became a shared shell with a brand-specific core: everything around
                the lens works the same for both brands, and only the lens step changes.
              </p>
            </div>
            <div className="shell" aria-label="Diagram of the shared shell and brand-specific core">
              <div className="s">Brand tab</div>
              <div className="s">Order information and shipping</div>
              <div className="s">Select lens, Add Order Line</div>
              <div className="c">
                <span>1. Lens Parameter: Brand A</span>
                <span>1. Lens Parameter: Brand B</span>
              </div>
              <div className="s">2. Billing Details, Submit</div>
            </div>
          </div>

          <div className="sub">
            <h3>Three rounds of design, then Lightning</h3>
            <p className="mute">
              The idea of one page with brand tabs was there from the first version. What changed
              between rounds was how the page reads and how much it asks of you at once. Each row
              shows the full Brand A order screen and the full Brand B custom-lens order screen at
              that stage.
            </p>
            <div className="vrow">
              <div className="vhead">
                <span className="vtag">Before</span>
                <h3>The old tools</h3>
              </div>
              <div className="vnote">
                <ul>
                  <li>
                    Brand A: one dark teal page with a pop-up for each lens and a separate exam
                    screen.
                  </li>
                  <li>
                    Brand B: its own portal with a sidebar, four wizard tabs and more than 40 small
                    fields on the lens tab.
                  </li>
                  <li>Different words for the same ideas in each tool.</li>
                </ul>
              </div>
              <div className="pair" style={arStyle(2.206)}>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      src={IMG.legacyBrandAOrder}
                      width={1600}
                      height={720}
                      alt="Before: Brand A order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand A</b> order screen
                  </figcaption>
                </figure>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      src={IMG.legacyBrandBLensParams}
                      width={1570}
                      height={717}
                      alt="Before: Brand B custom-lens order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand B</b> custom-lens order screen
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="vrow">
              <div className="vhead">
                <span className="vtag">Version 1</span>
                <h3>Brand tabs and a light page</h3>
              </div>
              <div className="vnote">
                <ul>
                  <li>Brand A and Brand B became tabs on the same page. This idea stayed to the end.</li>
                  <li>A clean, Salesforce-style white page, with four numbered steps for Brand B.</li>
                  <li>
                    But each label sat far left and its field far right, so your eyes crossed the
                    screen for every field.
                  </li>
                </ul>
              </div>
              <div className="pair pan" style={arStyle(1.3)}>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      className="tall"
                      src={IMG.v1BrandAOrder}
                      width={1512}
                      height={1287}
                      alt="Version 1: Brand A order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand A</b> order screen
                  </figcaption>
                </figure>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      className="tall"
                      src={IMG.v1BrandBRx}
                      width={1512}
                      height={2041}
                      alt="Version 1: Brand B custom-lens order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand B</b> custom-lens order screen
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="vrow">
              <div className="vhead">
                <span className="vtag">Version 2</span>
                <h3>Labels on top, a shared order block</h3>
              </div>
              <div className="vnote">
                <ul>
                  <li>Labels moved above their fields in two columns, so the eye path got shorter.</li>
                  <li>
                    Both brands used exactly the same order information block, which collapses into a
                    summary once a lens is started.
                  </li>
                  <li>
                    Brand B&apos;s lens step still had its own four steps underneath, so the page
                    was long.
                  </li>
                </ul>
              </div>
              <div className="pair pan" style={arStyle(1.3)}>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      className="wide"
                      src={IMG.v2BrandAOrder}
                      width={1512}
                      height={983}
                      alt="Version 2: Brand A order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand A</b> order screen
                  </figcaption>
                </figure>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      className="tall"
                      src={IMG.v2BrandBRx}
                      width={1512}
                      height={2176}
                      alt="Version 2: Brand B custom-lens order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand B</b> custom-lens order screen
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="vrow">
              <div className="vhead">
                <span className="vtag">Version 3</span>
                <h3>Two steps for every lens</h3>
              </div>
              <div className="vnote">
                <ul>
                  <li>
                    Shipping moved into the order information, and accessories became their own lens
                    type (Ax).
                  </li>
                  <li>Every order became two steps: Lens Parameter, then Billing Details.</li>
                  <li>
                    Power split into fitting set, over-refraction and final power. Locked fields
                    were tinted.
                  </li>
                </ul>
              </div>
              <div className="pair pan" style={arStyle(1.3)}>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      className="tall"
                      src={IMG.preSldsBrandAOrder}
                      width={1512}
                      height={1615}
                      alt="Version 3: Brand A order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand A</b> order screen
                  </figcaption>
                </figure>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      className="tall"
                      src={IMG.preSldsBrandBRx}
                      width={1512}
                      height={1749}
                      alt="Version 3: Brand B custom-lens order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand B</b> custom-lens order screen
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="vrow">
              <div className="vhead">
                <span className="vtag fin">Final</span>
                <h3>Rebuilt on Salesforce Lightning</h3>
              </div>
              <div className="vnote">
                <ul>
                  <li>
                    Same layout and button hierarchy, now built from Salesforce Lightning Design
                    System (SLDS) components and tokens.
                  </li>
                  <li>
                    Lightning tabs for the brands, the Lightning path for the steps, and grey
                    section titles.
                  </li>
                  <li>
                    Lens features became stateful buttons with a check icon, and every colour meets
                    WCAG 2.1 AA.
                  </li>
                </ul>
              </div>
              <div className="pair pan" style={arStyle(1.3)}>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      className="tall"
                      src={IMG.finalBrandAOrder}
                      width={1512}
                      height={1568}
                      alt="Final: Brand A order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand A</b> order screen
                  </figcaption>
                </figure>
                <figure className="rv">
                  <div className="frame">
                    <img
                      decoding="async"
                      className="tall"
                      src={IMG.finalBrandBRx}
                      width={1512}
                      height={1948}
                      alt="Final: Brand B custom-lens order screen"
                      data-zoom=""
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <b>Brand B</b> custom-lens order screen
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          <div className="sub">
            <h3>Screens from in between</h3>
            <div className="thumbs pan" style={arStyle(1.3)}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.v1BrandASteps}
                    width={1512}
                    height={1287}
                    alt="Version 1, Brand A with four numbered steps"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Version 1: Brand A with four numbered steps</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.v1BrandBDx}
                    width={1512}
                    height={1595}
                    alt="Version 1, Brand B fitting-set order screen"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Version 1: fitting-set order screen on the shared page</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.v1BrandBBilling}
                    width={1512}
                    height={1377}
                    alt="Version 1, billing details"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Version 1: billing as a clean summary</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.v2BrandAOrderline}
                    width={1512}
                    height={983}
                    alt="Version 2, order line information with summary bar"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Version 2: the summary bar appears</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.v2BrandAExam}
                    width={1512}
                    height={1360}
                    alt="Version 2, exam details for both eyes"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Version 2: exam details for both eyes</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.v2BrandBShipping}
                    width={1512}
                    height={1544}
                    alt="Version 2, shipping details"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Version 2: shipping still had its own step</figcaption>
              </figure>
            </div>
          </div>

          <div className="sub">
            <h3>Ideas we dropped</h3>
            <div className="pair pan" style={arStyle(1.3)}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.earlyBothTables}
                    width={1512}
                    height={1356}
                    alt="Early exploration with two lens tables on one page"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <b>Both lens tables on one page.</b> An early direction showed Ortho-K and scleral
                  lenses as two tables on one page, with the same columns (Flat K, Steep K, RX, OAD
                  and so on). Those are Ortho-K measurements, so the scleral table didn&apos;t
                  really fit. Separate brand tabs, each with its own lens step, worked better.
                </figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.earlyPlaceOrders}
                    width={1512}
                    height={2036}
                    alt="Early exploration with labels on the left and fields on the right"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <b>Label on the left, field far right.</b> Early forms put every label on the left
                  edge and every field on the right. Tidy, but your eyes had to cross the screen for
                  every field, so labels moved on top of their fields.
                </figcaption>
              </figure>
            </div>
            <p className="mute" style={{ marginTop: '16px' }}>
              <b style={{ color: 'var(--e-ink)' }}>The old dark theme</b> was retired too. Dark mode
              stayed as an option, rebuilt on the new layout.
            </p>
          </div>

          <div className="sub">
            <h3>Working with the PM and developers</h3>
            <div className="grid2">
              <p className="mute">
                It was a small team: me as the only designer, one PM and three developers. They
                rarely pushed back on the design itself. The harder part was requirements that kept
                moving. Features users had wanted for a while came up halfway through, and when I
                asked for details, nobody could be precise yet, because the team was still working
                it out too.
              </p>
              <p className="mute">
                That&apos;s one reason the final design is built from a few repeatable parts. A new
                lens feature is one more toggle and dialog, and a new group of fields is one more
                section, without changing the flow. For smaller UI requests, I kept the current and
                suggested versions side by side in the file, so each decision compared two real
                options. Here are two of them.
              </p>
            </div>
            <h4 className="ex">Where the buttons sit in the lens step</h4>
            <div className="grid2" style={arStyle(1.404)}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.btnCurrent}
                    width={1512}
                    height={1077}
                    alt="Current button placement"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-v">Current</span>Next, Previous, Calculate Exam, Add
                  Product and Cancel all in one row on the left.
                </figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.btnSuggested}
                    width={1512}
                    height={1077}
                    alt="Suggested button placement"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-n">Shipped</span>Tools on the left, Previous and Next on
                  the right. This is the version that went live.
                </figcaption>
              </figure>
            </div>
            <h4 className="ex">Where Sales Consult and Reset Order live</h4>
            <div className="grid3 pan" style={arStyle(1.3)}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.point1}
                    width={1600}
                    height={720}
                    alt="Point 1: the old page"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-v">Point 1</span>The old page: bottom left, below both
                  tables.
                </figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.point2}
                    width={1512}
                    height={1045}
                    alt="Point 2: bottom left in the new layout"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-n">Point 2</span>Bottom left in the new layout. This is
                  what shipped.
                </figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.point3}
                    width={1512}
                    height={1045}
                    alt="Point 3: bottom right"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-e">Point 3</span>Moved to the bottom right, at the end of
                  the page.
                </figcaption>
              </figure>
            </div>
            <p className="mute small" style={{ marginTop: '48px', textAlign: 'center' }}>
              The final design kept them at the bottom left, where people were used to finding them.
            </p>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="band alt scroll-mt-16" id="topic-solution">
        <div className="wrap">
          <span className="label">Solution</span>
          <h2>The final design</h2>
          <p className="intro">
            Same page, same skeleton, two brands. Here are the old screens next to the final ones,
            in full.
          </p>
          <h4 className="ex" style={{ marginTop: 0 }}>
            Brand A
          </h4>
          <div className="pair pan" style={arStyle(1.3)}>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  className="wide"
                  src={IMG.legacyBrandAOrder}
                  width={1600}
                  height={720}
                  alt="Before: the old Brand A order page"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Before</span>The old order page inside Salesforce.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  className="tall"
                  src={IMG.finalBrandAOrder}
                  width={1512}
                  height={1568}
                  alt="After: the final Brand A order page"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-n">After</span>Order information, shipping, add product and
                the lens table on one light page.
              </figcaption>
            </figure>
          </div>
          <h4 className="ex">Brand B</h4>
          <div className="pair pan" style={arStyle(1.3)}>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  className="wide"
                  src={IMG.legacyBrandBLensParams}
                  width={1570}
                  height={717}
                  alt="Before: the old Brand B lens tab"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-v">Before</span>The lens tab of the separate Brand B portal.
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="frame">
                <img
                  decoding="async"
                  className="tall"
                  src={IMG.finalBrandBRx}
                  width={1512}
                  height={1948}
                  alt="After: the final Brand B custom-lens order screen"
                  data-zoom=""
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="chip c-n">After</span>The same page as Brand A, with a
                brand-specific lens step.
              </figcaption>
            </figure>
          </div>

          <div className="sub">
            <h3>The last step: speaking Salesforce&apos;s language</h3>
            <p className="mute">
              The page lives inside Salesforce, so the final version uses Salesforce&apos;s own
              Lightning Design System (SLDS). I rebuilt all 22 final screens from SLDS-style
              components and tokens, kept the same layout and button hierarchy, and checked every
              colour and control against WCAG 2.1 AA. Here is the custom UI next to the Lightning
              version.
            </p>
            <div className="pair" style={arStyle(0.95)}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.preSldsBrandAOrder}
                    width={1512}
                    height={1615}
                    alt="Custom UI version of the Brand A order page"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-v">Custom UI</span>Version 3, before the move to
                  Lightning.
                </figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.finalBrandAOrder}
                    width={1512}
                    height={1568}
                    alt="Salesforce Lightning version of the Brand A order page"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-n">Lightning</span>The final version, built from SLDS
                  components.
                </figcaption>
              </figure>
            </div>
            <div className="grid3">
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      className="n"
                      x="7"
                      y="8"
                      width="26"
                      height="6"
                      rx="1"
                      fill="currentColor"
                      fillOpacity="0.9"
                    />
                    <rect className="d" pathLength={1} x="7" y="18" width="18" height="6" rx="1" />
                    <rect
                      className="m"
                      x="7"
                      y="28"
                      width="11"
                      height="5"
                      rx="1"
                      strokeDasharray="2 2.5"
                    />
                    <rect
                      className="n"
                      x="31.4"
                      y="19.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="23.4"
                      y="28.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <b>Same hierarchy, native parts</b>
                <p className="mute small">
                  One filled Brand button per area, Neutral buttons for secondary actions, a red
                  Destructive button for Remove, and text links for inline actions. Lightning tabs,
                  path, cards and section titles replace the custom ones.
                </p>
              </div>
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path className="d" pathLength={1} d="M7 11h12" />
                    <rect className="d" pathLength={1} x="7" y="16" width="26" height="9" rx="1" />
                    <path className="m" d="M7 31h18" strokeDasharray="2 2.5" />
                    <rect
                      className="n"
                      x="17.4"
                      y="9.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="31.4"
                      y="18.9"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <b>Labels that say what they mean</b>
                <p className="mute small">
                  Every field has a visible label above it. Labels like &ldquo;mm&rdquo; became
                  &ldquo;Width 1 (mm)&rdquo;, and the two &ldquo;ON-D&rdquo; radios became
                  &ldquo;OD - N&rdquo; and &ldquo;OS - N&rdquo;. The 12-lens fitting-set table
                  became one list, so it reads in order.
                </p>
              </div>
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle className="d" pathLength={1} cx="20" cy="20" r="12" />
                    <circle className="m" cx="20" cy="20" r="16" strokeDasharray="2 2.5" />
                    <path className="d" pathLength={1} d="M14.5 20.5l4 4 7-8" />
                    <rect
                      className="n"
                      x="34.4"
                      y="18.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <b>State you can see without colour</b>
                <p className="mute small">
                  Selected lens features show a check icon, completed steps show a check, and Remove
                  has an icon as well as red text. Locked fields get a grey fill, so they don&apos;t
                  look editable.
                </p>
              </div>
            </div>
            <h4 className="ex">WCAG 2.1 AA checks</h4>
            <div className="tw rv">
              <table className="stack">
                <thead>
                  <tr>
                    <th>Check</th>
                    <th>What the design uses</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-l="Check">Text contrast (1.4.3)</td>
                    <td data-l="What the design uses">Body #181818 and labels #444444 on white</td>
                    <td data-l="Result">17.8:1 and 9.7:1</td>
                  </tr>
                  <tr>
                    <td data-l="Check">Placeholder text (1.4.3)</td>
                    <td data-l="What the design uses">#747474 on white</td>
                    <td data-l="Result">4.7:1</td>
                  </tr>
                  <tr>
                    <td data-l="Check">Buttons and links (1.4.3)</td>
                    <td data-l="What the design uses">#0176D3 on white, and white on #0176D3</td>
                    <td data-l="Result">4.6:1</td>
                  </tr>
                  <tr>
                    <td data-l="Check">Current step (1.4.3)</td>
                    <td data-l="What the design uses">White on #014486</td>
                    <td data-l="Result">9.7:1</td>
                  </tr>
                  <tr>
                    <td data-l="Check">Control borders (1.4.11)</td>
                    <td data-l="What the design uses">
                      Fields, checkboxes and radios outlined in #8E8E8E
                    </td>
                    <td data-l="Result">3.3:1</td>
                  </tr>
                  <tr>
                    <td data-l="Check">Use of colour (1.4.1)</td>
                    <td data-l="What the design uses">
                      Check icons on selected features and finished steps
                    </td>
                    <td data-l="Result">Pass</td>
                  </tr>
                  <tr>
                    <td data-l="Check">Labels (3.3.2)</td>
                    <td data-l="What the design uses">A visible label above every field</td>
                    <td data-l="Result">Pass</td>
                  </tr>
                  <tr>
                    <td data-l="Check">Target size (2.5.8)</td>
                    <td data-l="What the design uses">Buttons and fields 32 px high</td>
                    <td data-l="Result">Pass</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="sub">
            <h3>Nine decisions that shaped it</h3>
            <p className="mute">
              Each group of decisions is followed by the screen it shapes. Click any screen to see
              it at full size.
            </p>
            <div className="dec">
              <ol>
                <li>
                  <i>1</i>
                  <div>
                    <b>Pick the brand, not the tool</b>
                    <span>
                      Brand A and Brand B are standard Lightning tabs on the same page. Switching
                      brand changes the catalogue, not the way you work.
                    </span>
                  </div>
                </li>
                <li>
                  <i>2</i>
                  <div>
                    <b>Fill in the order once</b>
                    <span>
                      Company, account, priority, carrier and need-by date sit in two columns with
                      labels on top, so your eyes move down the page, not across it.
                    </span>
                  </div>
                </li>
                <li>
                  <i>3</i>
                  <div>
                    <b>Shipping lives with the order</b>
                    <span>
                      Ship to the patient or the account, look up a saved address or add one. UPS
                      options show their price right next to the checkbox.
                    </span>
                  </div>
                </li>
              </ol>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.finalBrandAOrder}
                    width={1512}
                    height={1568}
                    alt="Final design: The order page, Brand A"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>The order page, Brand A</figcaption>
              </figure>
            </div>
            <div className="dec">
              <ol>
                <li>
                  <i>4</i>
                  <div>
                    <b>Then the header gets out of the way</b>
                    <span>
                      Once you start a lens, the order information shrinks into one summary line.
                      The pencil brings the full form back.
                    </span>
                  </div>
                </li>
                <li>
                  <i>5</i>
                  <div>
                    <b>Two steps for every lens</b>
                    <span>
                      Lens Parameter, then Billing Details. Ortho-K, Rx, Dx and Ax orders all follow
                      the same two steps.
                    </span>
                  </div>
                </li>
                <li>
                  <i>6</i>
                  <div>
                    <b>Locked fields look locked</b>
                    <span>
                      Fields you can&apos;t edit at that point get a grey fill and no outline, so
                      nobody tries to type into them.
                    </span>
                  </div>
                </li>
              </ol>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.finalBrandBRx}
                    width={1512}
                    height={1948}
                    alt="Final design: Brand B custom-lens order, lens step"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Brand B custom-lens order, lens step</figcaption>
              </figure>
            </div>
            <div className="dec">
              <ol>
                <li>
                  <i>7</i>
                  <div>
                    <b>Expert detail in sections</b>
                    <span>
                      Order line and exam details are sections you can open and close. Right eye
                      (OD) and left eye (OS) sit side by side under matching grey section titles.
                    </span>
                  </div>
                </li>
              </ol>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.finalBrandALensExpanded}
                    width={1512}
                    height={1758}
                    alt="Final design: The lens step, Brand A"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>The lens step, Brand A</figcaption>
              </figure>
            </div>
            <div className="dec">
              <ol>
                <li>
                  <i>8</i>
                  <div>
                    <b>Buttons that show what you can do</b>
                    <span>
                      After Calculate Exam (F11), that button turns off and Edit Lens Data turns on.
                      Tools sit on the left, Previous and Next on the right.
                    </span>
                  </div>
                </li>
              </ol>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.finalBrandACalculated}
                    width={1512}
                    height={1994}
                    alt="Final design: After Calculate Exam, Brand A"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>After Calculate Exam, Brand A</figcaption>
              </figure>
            </div>
            <div className="dec">
              <ol>
                <li>
                  <i>9</i>
                  <div>
                    <b>One dialog for eleven features</b>
                    <span>
                      Drill Dot, Notch, Prism and the rest all open the same Lightning modal: a
                      title, reset and close at the top, Close and Save in the footer.
                    </span>
                  </div>
                </li>
              </ol>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgDrilldot}
                    width={1512}
                    height={1948}
                    alt="Final design: A lens feature dialog, Brand B"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>A lens feature dialog, Brand B</figcaption>
              </figure>
            </div>
          </div>

          <div className="sub">
            <h3>One dialog pattern for every lens feature</h3>
            <p className="mute">
              Brand B&apos;s lenses have eleven feature buttons, from Drill Dot to Eccentricity.
              Each one now opens in the same Lightning modal: a title (with an eye badge such as OD
              on some), reset and close in the top corner, and Close and Save in a grey footer. Only
              the middle changes, from a single field for Prism to a full axis dial for
              Multi-Meridian. Here is every one, shown on the full page.
            </p>
            <div className="gallery g3" style={arStyle(0.776)}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgDrilldot}
                    width={1512}
                    height={1948}
                    alt="Drill Dot dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Drill Dot: two choices</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgPrism}
                    width={1512}
                    height={1948}
                    alt="Prism dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Prism: one field</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgFenestration}
                    width={1512}
                    height={1948}
                    alt="Fenestration dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Fenestration: count and location</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgHoa}
                    width={1512}
                    height={1948}
                    alt="HOA dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>HOA: checkboxes, a toggle and two fields</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgNotch}
                    width={1512}
                    height={1948}
                    alt="Notch dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Notch: eye badge, lens preview and Add Notch</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgMultiMeridian}
                    width={1512}
                    height={1948}
                    alt="Multi-Meridian dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Multi-Meridian: values plus an axis dial</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgTpc}
                    width={1512}
                    height={1948}
                    alt="TPC Info dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>TPC Info: Sag and Radius rows</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgPrecisionLift}
                    width={1512}
                    height={1948}
                    alt="Precision Lift dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Precision Lift: values plus an axis dial</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgLensNotes}
                    width={1512}
                    height={1948}
                    alt="Lens Order Notes dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Lens Order Notes: attachment and notes</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgPresbyopia}
                    width={1512}
                    height={1948}
                    alt="Presbyopia dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Presbyopia: vision, add, zone and blend</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgEccentricityOn}
                    width={1512}
                    height={1948}
                    alt="Eccentricity with Front and Back on dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Eccentricity with Front and Back on</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.dlgEccentricityOff}
                    width={1512}
                    height={1948}
                    alt="Eccentricity with nothing selected dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Eccentricity with nothing selected</figcaption>
              </figure>
            </div>
            <h4 className="ex">Before and after: TPC Info</h4>
            <div className="grid2 pan" style={arStyle(1.3)}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.legacyBrandBTpc}
                    width={896}
                    height={198}
                    alt="Old TPC Info pop-up"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-v">Before</span>A plain pop-up with Δ Sag and Δ Radius and
                  a close button.
                </figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.dlgTpc}
                    width={1512}
                    height={1948}
                    alt="New TPC Info dialog"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="chip c-n">After</span>Units in the section titles (Sag in µ,
                  Radius in mm), locked values greyed out, a reset button, and the same frame as
                  every other feature.
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="sub">
            <h3>A calculator inside the form</h3>
            <p className="mute">
              Some fits need a tangent calculator, so it sits right inside the lens step. Pick the
              diameter and base curve, then set the central clearance, landing zone and transition
              curve steeper or flatter. Each change shows the current and new value next to it.
            </p>
            <div style={{ marginTop: '16px' }}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    src={IMG.tangentCalculator}
                    width={1512}
                    height={2558}
                    alt="Tangent Calculator inside the Brand A lens step"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  The full lens step, with the Tangent Calculator between Power and Lens Details.
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="sub">
            <h3>More final screens</h3>
            <div className="gallery pan" style={arStyle(1.3)}>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.finalBrandAOrderEmpty}
                    width={1512}
                    height={1120}
                    alt="Brand A order page before shipping is chosen"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Brand A order page before shipping is chosen</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.finalBrandALensCollapsed}
                    width={1512}
                    height={670}
                    alt="Brand A, step 1 with sections closed"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Brand A, step 1 with sections closed</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.finalBrandACalculated}
                    width={1512}
                    height={1994}
                    alt="Brand A, after Calculate Exam: lens data for both eyes"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Brand A, after Calculate Exam: lens data for both eyes</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="tall"
                    src={IMG.finalBrandBDx}
                    width={1512}
                    height={1648}
                    alt="Brand B, fitting-set order screen (Dx)"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Brand B, fitting-set order screen (Dx)</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.finalBrandBAx}
                    width={1512}
                    height={916}
                    alt="Brand B, accessories order screen (Ax)"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Brand B, accessories order screen (Ax)</figcaption>
              </figure>
              <figure className="rv">
                <div className="frame">
                  <img
                    decoding="async"
                    className="wide"
                    src={IMG.finalBrandBBilling}
                    width={1512}
                    height={1067}
                    alt="Step 2, billing details"
                    data-zoom=""
                    loading="lazy"
                  />
                </div>
                <figcaption>Step 2, billing details</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM */}
      <section className="band scroll-mt-16" id="topic-system">
        <div className="wrap">
          <span className="label">System</span>
          <h2>Built on Salesforce Lightning, extended for lenses</h2>
          <p className="intro">
            The final UI uses Salesforce Lightning Design System (SLDS) tokens and components, plus
            a few lens-specific parts built the same way: feature buttons, eye section titles and
            the order summary. The same parts are used for both brands.
          </p>
          <div className="swatches rv">
            <div className="swatch">
              <div style={{ background: '#0176d3' }} />
              <p>
                <b>Brand</b>#0176D3 · buttons, links, tabs
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#014486' }} />
              <p>
                <b>Brand dark</b>#014486 · current step
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#181818' }} />
              <p>
                <b>Text</b>#181818 · values
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#444444' }} />
              <p>
                <b>Text weak</b>#444444 · labels
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#747474' }} />
              <p>
                <b>Placeholder</b>#747474
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#8e8e8e' }} />
              <p>
                <b>Input border</b>#8E8E8E · 3.3:1
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#e5e5e5' }} />
              <p>
                <b>Divider</b>#E5E5E5
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#f3f3f3' }} />
              <p>
                <b>Page / read-only</b>#F3F3F3
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#ba0517' }} />
              <p>
                <b>Destructive</b>#BA0517 · Remove
              </p>
            </div>
            <div className="swatch">
              <div style={{ background: '#2e844a' }} />
              <p>
                <b>Success</b>#2E844A · finished step
              </p>
            </div>
          </div>
          <div className="sub">
            <h3>Shortcuts that survived the redesign</h3>
            <p className="mute">
              The old Brand A page already used function keys. Keeping them meant people who knew
              the old page didn&apos;t have to relearn their fastest moves, even though everything
              around them changed.
            </p>
            <div className="keys" style={{ marginTop: '16px' }}>
              <div className="key">
                <kbd>F5</kbd>
                <div>
                  <b>Add Order Line</b>
                  <div className="small mute">Start a new lens on the order</div>
                </div>
              </div>
              <div className="key">
                <kbd>F8</kbd>
                <div>
                  <b>Save · Add Product</b>
                  <div className="small mute">Save the order or add the product</div>
                </div>
              </div>
              <div className="key">
                <kbd>F11</kbd>
                <div>
                  <b>Calculate Exam</b>
                  <div className="small mute">Turn exam data into lens data</div>
                </div>
              </div>
              <div className="key">
                <kbd>F12</kbd>
                <div>
                  <b>Re-Order</b>
                  <div className="small mute">Reorder from a past order ID</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="band impact scroll-mt-16" id="topic-impact">
        <div className="wrap">
          <span className="label">Impact</span>
          <h2>What changed</h2>
          <p className="intro">
            The redesign is built and live in production. Here&apos;s what it changed for the people
            placing orders.
          </p>
          <div className="nums rv">
            <div>
              <b>2 → 1</b>
              <span>ordering tools, now one window in Salesforce</span>
            </div>
            <div>
              <b>4 → 2</b>
              <span>steps after the order header for a Brand B order</span>
            </div>
            <div>
              <b>11 → 1</b>
              <span>lens features, all opening one dialog pattern</span>
            </div>
            <div>
              <b>4</b>
              <span>keyboard shortcuts carried over, so experienced staff stay fast</span>
            </div>
            <div>
              <b>1 flow</b>
              <span>for all four lens types: Ortho-K, Rx, Dx and Ax</span>
            </div>
            <div>
              <b>22</b>
              <span>final screens rebuilt from Salesforce Lightning components</span>
            </div>
            <div>
              <b>AA</b>
              <span>WCAG 2.1 contrast, labels and colour use checked on every screen</span>
            </div>
          </div>
          <div className="grid2">
            <div className="qual rv">
              <span className="ico" aria-hidden="true">
                <svg
                  viewBox="0 0 40 40"
                  shapeRendering="geometricPrecision"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    className="m"
                    d="M6 30c6-12 10-14 14-10s8 2 14-12"
                    strokeDasharray="2 2.5"
                  />
                  <rect
                    className="n"
                    x="4.4"
                    y="28.4"
                    width="3.2"
                    height="3.2"
                    fill="currentColor"
                    stroke="none"
                  />
                  <circle className="n" cx="20" cy="20" r="1.8" fill="currentColor" stroke="none" />
                  <rect
                    className="n"
                    x="32.4"
                    y="6.4"
                    width="3.2"
                    height="3.2"
                    fill="currentColor"
                    stroke="none"
                  />
                  <circle className="d" pathLength={1} cx="20" cy="20" r="5" />
                </svg>
              </span>
              <b>Training is now mostly a walkthrough</b>
              <span>
                New employees learn one ordering flow instead of two, and a walk through the page
                covers most of it.
              </span>
            </div>
            <div className="qual rv">
              <span className="ico" aria-hidden="true">
                <svg
                  viewBox="0 0 40 40"
                  shapeRendering="geometricPrecision"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle className="d" pathLength={1} cx="20" cy="20" r="13" />
                  <circle className="n" cx="15.5" cy="17" r="1.2" fill="currentColor" />
                  <circle className="n" cx="24.5" cy="17" r="1.2" fill="currentColor" />
                  <path className="d" pathLength={1} d="M14.5 23c3 3.5 8 3.5 11 0" />
                  <circle className="m" cx="20" cy="20" r="17" strokeDasharray="2 2.5" />
                </svg>
              </span>
              <b>Almost everyone loves it</b>
              <span>
                The people placing orders have everything they need in one place, and the response
                since launch has been very positive.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNINGS */}
      <section className="band scroll-mt-16" id="topic-learnings">
        <div className="wrap">
          <span className="label">Learnings</span>
          <h2>What I learned</h2>
          <div className="lessons">
            <div className="lesson rv">
              <h3>Merge the job, not the screens</h3>
              <p>
                Copying both tools into one page would have doubled the mess. Mapping each step and
                field showed that most of an order was the same work. That made the shared skeleton
                obvious, and it kept the brand differences where they belong: in the lens step.
              </p>
            </div>
            <div className="lesson rv">
              <h3>Change the look, keep the habits</h3>
              <p>
                F5, F8, F11 and F12 were small details, but they mattered. People who knew the old
                page kept their fastest moves, even though everything around them looked new.
              </p>
            </div>
            <div className="lesson rv">
              <h3>Expert forms need structure, not fewer fields</h3>
              <p>
                You can&apos;t remove clinical fields. You can group them, put labels where the eye
                already is, collapse what&apos;s done, and only show what applies to the chosen
                lens.
              </p>
            </div>
            <div className="lesson rv">
              <h3>One word per thing</h3>
              <p>
                A lot of the learning curve was vocabulary. Picking one label for each idea removed
                quiet confusion that no layout change would have fixed.
              </p>
            </div>
            <div className="lesson rv">
              <h3>Plan for requirements nobody knows yet</h3>
              <p>
                Some features only came up halfway through, because nobody had written them down
                before. Next time I&apos;d run a short wish-list session with the PM and a few users
                before the first screen, and I&apos;d keep designing in parts that can take one more
                field or feature without breaking the flow.
              </p>
            </div>
            <div className="lesson rv">
              <h3>Speak the platform&apos;s language</h3>
              <p>
                Moving to Salesforce&apos;s own design system made the page feel native, gave
                developers components they already know, and made accessibility a checklist instead
                of a guess. The layout didn&apos;t have to change for it.
              </p>
            </div>
            <div className="lesson rv">
              <h3>Show options side by side</h3>
              <p>
                Putting the current and the suggested version next to each other kept reviews with
                PMs and developers about what works rather than taste. Small UI requests were easier
                to settle when everyone could see both.
              </p>
            </div>
          </div>
          <div className="sub">
            <h3>What I&apos;d do next</h3>
            <div className="next">
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle className="m" cx="20" cy="20" r="14" strokeDasharray="2 2.5" />
                    <circle className="m" cx="20" cy="20" r="9" strokeDasharray="2 2.5" />
                    <circle className="d" pathLength={1} cx="20" cy="20" r="3.5" />
                    <path className="d" pathLength={1} d="M20 20L30 10M20 20l10 6" />
                    <rect
                      className="n"
                      x="28.4"
                      y="8.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="28.4"
                      y="24.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <b>Measure it</b>
                <p className="mute small">
                  Compare time per order and remake or correction rates before and after the change.
                </p>
              </div>
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle className="d" pathLength={1} cx="15" cy="14" r="5" />
                    <path className="d" pathLength={1} d="M6 31c1-6 5-9 9-9s8 3 9 9" />
                    <circle className="m" cx="29" cy="24" r="6" strokeDasharray="2 2.5" />
                    <path className="d" pathLength={1} d="M29 16v4M29 28v4M21 24h4M33 24h4" />
                    <rect
                      className="n"
                      x="27.4"
                      y="22.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <b>Test with a new hire</b>
                <p className="mute small">
                  Watch someone in their first week place one order of each lens type, and fix where
                  they hesitate.
                </p>
              </div>
              <div className="card rv">
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 40 40"
                    shapeRendering="geometricPrecision"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path className="d" pathLength={1} d="M14 11h20M14 20h20M14 29h13" />
                    <rect
                      className="n"
                      x="6.4"
                      y="9.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect
                      className="n"
                      x="6.4"
                      y="18.4"
                      width="3.2"
                      height="3.2"
                      fill="currentColor"
                      stroke="none"
                    />
                    <rect className="d" pathLength={1} x="6.4" y="27.4" width="3.2" height="3.2" />
                    <path className="m" d="M8 11v18" strokeDasharray="2 2.5" />
                  </svg>
                </span>
                <b>Bring the order list along</b>
                <p className="mute small">
                  Give order history and dashboards the same structure and vocabulary as order
                  creation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="band">
        <div className="wrap">
          <p>
            Screens come from the project&apos;s Figma file. Brand, customer, patient and staff
            names are hidden for confidentiality.
          </p>
        </div>
      </footer>

      {/* LIGHTBOX PORTAL */}
      {zoomed &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={zoomed.alt || 'Zoomed screenshot'}
            onClick={() => setZoomed(null)}
            className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm ${
              theme === 'dark' ? 'bg-[#0a0a0a]/92' : 'bg-[#fafaf9]/92'
            }`}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setZoomed(null)}
              className="fixed top-4 right-4 z-[102] w-9 h-9 rounded-full bg-[#111] text-white border border-white/15 flex items-center justify-center text-lg leading-none cursor-pointer shadow-lg hover:scale-105 transition-transform"
            >
              ×
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-[min(96vw,1600px)] max-h-[94vh] overflow-auto rounded-[10px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_30px_80px_-30px_rgba(0,0,0,0.4)]"
            >
              <img
                decoding="async"
                src={zoomed.src}
                alt={zoomed.alt}
                className="block max-w-full h-auto"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
