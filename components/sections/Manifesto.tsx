/* eslint-disable @next/next/no-img-element */
export function Manifesto() {
  return (
    <div id="manifesto" className="relative z-1 mx-auto flex h-min w-full max-w-[1440px] flex-none flex-col items-start content-start justify-start gap-[32px] overflow-clip p-[96px_32px] max-tablet:p-[96px_16px]">
      <div className="relative flex h-min w-full flex-none flex-col items-center content-center justify-start gap-[16px] max-tablet:gap-[32px]">
        <h2 className="relative flex-none whitespace-pre text-center font-poly text-[40px] leading-[105%] font-light tracking-[-0.02em] text-ink wght-600 max-tablet:text-[32px]">Manifesto</h2>
        <div className="relative h-auto w-auto flex-none whitespace-pre text-center font-poly text-[20px] leading-[150%] font-light tracking-[-0.02em] text-ink wght-450 max-tablet:w-full max-tablet:whitespace-pre-wrap max-tablet:text-[16px] max-tablet:leading-[130%] max-tablet:[overflow-wrap:break-word] max-tablet:[word-break:break-word]">
          <p className="leading-[150%] max-tablet:leading-[130%] max-tablet:not-first:mt-[10px]">What we do at Photon is taking away yet another barrier of usage of Agents.</p>
          <p className="leading-[150%] max-tablet:leading-[130%] max-tablet:not-first:mt-[10px]">We have a chance to change the way people thought about Agents.</p>
          <p className="leading-[150%] max-tablet:leading-[130%] max-tablet:not-first:mt-[10px]">{"We call it Agents for the rest of us because Agents aren't for ordinary people."}</p>
          <p className="leading-[150%] max-tablet:leading-[130%] max-tablet:not-first:mt-[10px]">We think we have a chance to make a difference.</p>
        </div>
      </div>
      <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[8px]">
        <div className="contents max-tablet:hidden">
          <a data-framer-name="Variant 1" className="group/be relative flex flex-row items-center justify-center cursor-pointer no-underline overflow-visible [:where(&)]:w-min [:where(&)]:h-min rounded-[calc(40px*var(--be-radius-k))] supports-[corner-shape:superellipse(2)]:rounded-[40px] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--be-border)] after:[corner-shape:inherit]" style={{ "--be-border": "2px solid var(--ink)", "--be-radius-k": "0.972", background: "var(--surface)", padding: "12px 16px", cornerShape: "superellipse(1.05)", gap: "0px", boxShadow: "inset 0px 0px 5px 2px rgba(255, 255, 255, 0.5)" }} href="/blog">
            <span className="relative flex h-5 w-min flex-none flex-col items-center justify-center gap-2.5 overflow-clip" style={{ padding: "4px" }}>
              <span className="relative flex-none whitespace-pre font-inter font-medium leading-[1.2em] tracking-normal" style={{ fontSize: "16px", color: "var(--ink)", textShadow: "0px 0px 4px rgba(128, 128, 128, 0.25)" }}>Read blogs</span>
            </span>
            <svg aria-hidden="true" role="presentation" viewBox="0 0 24 24" className="relative block aspect-square h-auto flex-none" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1px", opacity: "0" }}>
              <path d="M 0 0 L 5.5 5.25 L 0 10.5" transform="translate(13.75 6.75)" />
              <path d="M 14.25 0 L 0 0" transform="translate(4.75 12)" />
            </svg>
          </a>
        </div>
        <div className="contents tablet:hidden">
          <a data-framer-name="Variant 2" className="group/be relative flex flex-row items-center justify-center cursor-pointer no-underline overflow-visible [:where(&)]:w-min [:where(&)]:h-min rounded-[calc(40px*var(--be-radius-k))] supports-[corner-shape:superellipse(2)]:rounded-[40px] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--be-border)] after:[corner-shape:inherit]" style={{ "--be-border": "2px solid var(--ink)", "--be-radius-k": "0.945", background: "var(--surface)", padding: "8px", cornerShape: "superellipse(1.1)", gap: "0px", boxShadow: "inset 0px 0px 5px 2px rgba(255, 255, 255, 0.5)" }} href="/blog">
            <span className="relative flex h-5 w-min flex-none flex-col items-center justify-center gap-2.5 overflow-clip" style={{ padding: "6px" }}>
              <span className="relative flex-none whitespace-pre font-inter font-medium leading-[1.2em] tracking-normal" style={{ fontSize: "14px", color: "var(--ink)", textShadow: "0px 0px 4px rgba(128, 128, 128, 0.25)" }}>Read blogs</span>
            </span>
            <svg aria-hidden="true" role="presentation" viewBox="0 0 24 24" className="relative block aspect-square h-auto flex-none" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1px", opacity: "0" }}>
              <path d="M 0 0 L 5.5 5.25 L 0 10.5" transform="translate(13.75 6.75)" />
              <path d="M 14.25 0 L 0 0" transform="translate(4.75 12)" />
            </svg>
          </a>
        </div>
      </div>
      <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] overflow-clip">
        <div className="relative aspect-[1.33119] h-auto w-[618px] flex-none max-tablet:w-[428px]">
          <img alt="A human interacting with a human-like agent in the future" loading="lazy" decoding="async" className="object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/7AqosePtvSJBXr8CGC8wfPzXCE.webp" />
        </div>
      </div>
    </div>
  );
}
