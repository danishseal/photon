import Link from "next/link";
import { Svg1 } from "./svgs";

export function Header() {
  return (
    <header data-header-variant="black" className="fixed inset-x-0 top-0 z-[5]">
      <div className="max-[970px]:hidden">
        <div data-framer-name="Variant 7" className="relative flex h-[60px] w-full flex-col items-center justify-center gap-2.5 transition-colors duration-300 after:pointer-events-none after:absolute after:inset-0 after:border-b after:border-solid after:border-ink-5 after:content-[''] bg-black">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 backdrop-blur-[10px]" />
          <div className="relative flex h-min w-full flex-col items-center justify-center gap-4 px-8 py-3 after:pointer-events-none after:absolute after:inset-0 after:border-b-2 after:border-solid after:border-ink-5 after:content-['']">
            <div className="relative flex h-min w-full max-w-[1376px] flex-row items-center justify-start gap-8">
              <Link aria-label="Photon home" className="relative flex flex-none flex-row items-center justify-start gap-[5px] no-underline text-white" href="/">
                <svg viewBox="0 0 100 120" width="1em" height="1.2em" fill="currentColor" className="relative block flex-none text-[24px]" aria-hidden="true">
                  <path d="M77 65.9H86.4C88.1 65.9 89.3 67.5 88.9 69L81.7 97.6C81.5 98.7 80.5 99.5 79.3 99.5H69.8C68.3 99.5 67.1 97.9 67.4 96.4L74.6 67.8C74.9 66.7 75.8 65.9 77 65.9ZM58 21.5H67.4C69.1 21.5 70.3 23.1 69.8 24.6L62.8 53.2C62.4 54.3 61.4 55.1 60.2 55.1H50.9C49.2 55.1 48 53.5 48.5 52L55.6 23.4C55.8 22.3 56.9 21.5 58 21.5ZM20.4 42.1H29.8C31.4 42.1 32.6 43.7 32.2 45.3L25.1 73.8C24.8 74.9 23.8 75.7 22.7 75.7H13.2C11.6 75.7 10.3 74.2 10.8 72.6L17.9 44.1C18.2 42.9 19.2 42.1 20.4 42.1Z" />
                </svg>
                <span className="relative flex-none whitespace-pre font-poly text-[22px] leading-[1.2em] font-light wght-550 select-none">Photon</span>
              </Link>
              <nav aria-label="Main" className="relative h-min w-px flex-[1_0_0]">
                <ul className="relative m-0 flex h-min list-none flex-row items-center justify-start gap-6 p-0">
                  <li className="relative flex flex-none flex-row items-center justify-start gap-1">
                    <a className="relative flex-none whitespace-pre font-poly text-[15px] leading-[1.2em] font-light wght-450 no-underline select-none text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/platform/imessage">iMessage</a>
                  </li>
                  <li className="relative flex flex-none flex-row items-center justify-start gap-1">
                    <a className="relative flex-none whitespace-pre font-poly text-[15px] leading-[1.2em] font-light wght-450 no-underline select-none text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/platform/whatsapp">WhatsApp</a>
                  </li>
                  <li className="relative flex flex-none flex-row items-center justify-start gap-1">
                    <a className="relative flex-none whitespace-pre font-poly text-[15px] leading-[1.2em] font-light wght-450 no-underline select-none text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/pricing">Pricing</a>
                  </li>
                  <li className="relative flex flex-none flex-row items-center justify-start gap-1">
                    <a href="https://photon.codes/docs" className="relative flex-none whitespace-pre font-poly text-[15px] leading-[1.2em] font-light wght-450 no-underline select-none text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]">Docs</a>
                  </li>
                  <li className="relative flex flex-none flex-row items-center justify-start gap-1">
                    <a className="relative flex-none whitespace-pre font-poly text-[15px] leading-[1.2em] font-light wght-450 no-underline select-none text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/blog">Blog</a>
                  </li>
                  <li className="relative flex flex-none">
                    <button type="button" aria-disabled="false" tabIndex={0} aria-expanded="false" data-base-ui-navigation-menu-trigger="" data-nav-resources="" className="group/res relative m-0 flex w-[86px] flex-none cursor-pointer flex-row items-center justify-start gap-0 border-0 bg-transparent p-0 outline-offset-2 text-white">
                      <span className="relative flex-none whitespace-pre font-poly text-[15px] leading-[1.2em] font-light wght-450 opacity-25 transition-opacity duration-300 select-none group-data-[popup-open]/res:opacity-100">Resources</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="relative block aspect-square w-5 flex-none transition-colors duration-300 text-white/25 group-data-[popup-open]/res:text-white" fill="none">
                        <path d="M 0 0 L 4 4 L 8 0" transform="translate(8 10)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </li>
                </ul>
              </nav>
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-8">
                <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-4">
                  <a href="https://discord.com/invite/4yXmmFPadR" target="_blank" rel="noopener" aria-label="Discord" className="relative flex flex-none flex-row items-center justify-center gap-2 py-0.5 text-white">
                    <Svg1 aria-hidden="true" className="relative block h-4 w-5" />
                  </a>
                  <div className="relative flex flex-none flex-row items-start justify-center gap-4 mix-blend-difference">
                    <a href="https://x.com/PhotonHQ" target="_blank" rel="noopener" aria-label="X" className="relative h-5 w-5 flex-none overflow-clip">
                      <span className="absolute inset-x-px inset-y-[2px]">
                        <svg viewBox="0 0 19 17" aria-hidden="true" className="block h-full w-full" fill="none">
                          <path d="M14.4386 0H17.2498L11.1081 7.01958L18.3333 16.5716H12.676L8.24503 10.7784L3.17496 16.5716H0.362027L6.93119 9.06341L0 0H5.80092L9.80616 5.29528L14.4386 0ZM13.4519 14.889H15.0097L4.95449 1.59428H3.28288L13.4519 14.889Z" fill="white" />
                        </svg>
                      </span>
                    </a>
                  </div>
                  <a href="https://github.com/photon-hq" target="_blank" rel="noopener" aria-label="GitHub, 5.3k stars" className="relative flex flex-none flex-row items-center justify-center gap-2 py-0.5 text-white">
                    <span className="relative block h-[18px] w-[18px] flex-none">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" focusable="false" aria-hidden="true" style={{ userSelect: "none", width: "100%", height: "100%", display: "block", fill: "currentColor", flexShrink: "0" }}>
                        <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
                      </svg>
                    </span>
                    <span className="relative flex-none whitespace-pre font-poly-trial text-[15px] leading-[1.2em] tracking-[0.02em]">5.3k</span>
                  </a>
                </div>
                <div className="relative flex h-9 w-min flex-none flex-row items-center justify-center gap-2">
                  <a data-framer-name="Variant 2" className="group/be relative flex flex-row items-center justify-center cursor-pointer no-underline overflow-visible [:where(&)]:w-min [:where(&)]:h-min rounded-[calc(40px*var(--be-radius-k))] supports-[corner-shape:superellipse(2)]:rounded-[40px] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--be-border)] after:[corner-shape:inherit]" style={{ "--be-border": "1.5px solid rgb(255, 255, 255)", "--be-radius-k": "0.945", background: "rgb(0, 0, 0)", padding: "8px", cornerShape: "superellipse(1.1)", gap: "0px", boxShadow: "inset 0px 0px 5px 2px rgba(255, 255, 255, 0.5)" }} href="/contact">
                    <span className="relative flex h-5 w-min flex-none flex-col items-center justify-center gap-2.5 overflow-clip" style={{ padding: "6px" }}>
                      <span className="relative flex-none whitespace-pre font-inter font-medium leading-[1.2em] tracking-normal" style={{ fontSize: "14px", color: "rgb(255, 255, 255)", textShadow: "0px 0px 4px rgba(128, 128, 128, 0.25)" }}>Contact</span>
                    </span>
                    <svg aria-hidden="true" role="presentation" viewBox="0 0 24 24" className="relative block aspect-square h-auto flex-none" fill="none" stroke="rgb(255, 255, 255)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1px", opacity: "0" }}>
                      <path d="M 0 0 L 5.5 5.25 L 0 10.5" transform="translate(13.75 6.75)" />
                      <path d="M 14.25 0 L 0 0" transform="translate(4.75 12)" />
                    </svg>
                  </a>
                  <a href="https://app.beta.photon.codes" target="_blank" rel="noopener" data-framer-name="Variant 2" className="group/be relative flex flex-row items-center justify-center cursor-pointer no-underline overflow-visible [:where(&)]:w-min [:where(&)]:h-min rounded-[calc(40px*var(--be-radius-k))] supports-[corner-shape:superellipse(2)]:rounded-[40px] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--be-border)] after:[corner-shape:inherit]" style={{ "--be-border": "1.5px solid rgb(43, 202, 255)", "--be-radius-k": "0.945", background: "rgba(255, 255, 255, 0)", padding: "8px", cornerShape: "superellipse(1.1)", gap: "0px", boxShadow: "inset 0px 0px 5px 2px rgba(255, 255, 255, 0.5)" }}>
                    <span className="relative flex h-5 w-min flex-none flex-col items-center justify-center gap-2.5 overflow-clip" style={{ padding: "6px" }}>
                      <span className="relative flex-none whitespace-pre font-inter font-medium leading-[1.2em] tracking-normal" style={{ fontSize: "14px", color: "rgb(43, 202, 255)", textShadow: "0px 0px 4px rgba(128, 128, 128, 0.25)" }}>Beta</span>
                    </span>
                    <svg aria-hidden="true" role="presentation" viewBox="0 0 24 24" className="relative block aspect-square h-auto flex-none" fill="none" stroke="rgb(43, 202, 255)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1px", opacity: "0" }}>
                      <path d="M 8.5 8.5 L 8.5 0 L 0 0" transform="translate(8.75 6.75)" />
                      <path d="M 10.25 0 L 0 10.25" transform="translate(6.75 7)" />
                    </svg>
                  </a>
                  <a href="https://app.photon.codes" target="_blank" rel="noopener" data-framer-name="Variant 2" className="group/be relative flex flex-row items-center justify-center cursor-pointer no-underline overflow-visible [:where(&)]:w-min [:where(&)]:h-min rounded-[calc(40px*var(--be-radius-k))] supports-[corner-shape:superellipse(2)]:rounded-[40px] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--be-border)] after:[corner-shape:inherit]" style={{ "--be-border": "1.5px solid rgba(41, 152, 217, 0.62)", "--be-radius-k": "0.945", background: "rgb(41, 152, 217)", padding: "8px", cornerShape: "superellipse(1.1)", gap: "0px", boxShadow: "inset 0px 0px 5px 2px rgba(255, 255, 255, 0.5)" }}>
                    <span className="relative flex h-5 w-min flex-none flex-col items-center justify-center gap-2.5 overflow-clip" style={{ padding: "6px" }}>
                      <span className="relative flex-none whitespace-pre font-inter font-medium leading-[1.2em] tracking-normal" style={{ fontSize: "14px", color: "rgb(255, 255, 255)", textShadow: "0px 0px 4px rgba(128, 128, 128, 0.25)" }}>Dashboard</span>
                    </span>
                    <svg aria-hidden="true" role="presentation" viewBox="0 0 24 24" className="relative block aspect-square h-auto flex-none" fill="none" stroke="rgb(255, 255, 255)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1px", opacity: "0" }}>
                      <path d="M 8.5 8.5 L 8.5 0 L 0 0" transform="translate(8.75 6.75)" />
                      <path d="M 10.25 0 L 0 10.25" transform="translate(6.75 7)" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="min-[970px]:hidden">
        <div data-framer-name="mobile" className="relative flex h-16 w-full flex-col items-center justify-center gap-2.5 transition-colors duration-300 after:pointer-events-none after:absolute after:inset-0 after:border-b after:border-solid after:content-[''] bg-black/90 after:border-[rgb(32,32,32)]">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 backdrop-blur-[10px]" />
          <div className="relative order-0 flex h-16 w-full flex-none flex-col items-center justify-center gap-4 px-4 py-3">
            <div className="relative flex h-min w-full max-w-[1376px] flex-row items-center justify-between">
              <Link aria-label="Photon home" className="relative flex flex-none flex-row items-center justify-start gap-[5px] no-underline text-white" href="/">
                <svg viewBox="0 0 100 120" width="1em" height="1.2em" fill="currentColor" className="relative block flex-none text-[24px]" aria-hidden="true">
                  <path d="M77 65.9H86.4C88.1 65.9 89.3 67.5 88.9 69L81.7 97.6C81.5 98.7 80.5 99.5 79.3 99.5H69.8C68.3 99.5 67.1 97.9 67.4 96.4L74.6 67.8C74.9 66.7 75.8 65.9 77 65.9ZM58 21.5H67.4C69.1 21.5 70.3 23.1 69.8 24.6L62.8 53.2C62.4 54.3 61.4 55.1 60.2 55.1H50.9C49.2 55.1 48 53.5 48.5 52L55.6 23.4C55.8 22.3 56.9 21.5 58 21.5ZM20.4 42.1H29.8C31.4 42.1 32.6 43.7 32.2 45.3L25.1 73.8C24.8 74.9 23.8 75.7 22.7 75.7H13.2C11.6 75.7 10.3 74.2 10.8 72.6L17.9 44.1C18.2 42.9 19.2 42.1 20.4 42.1Z" />
                </svg>
                <span className="relative flex-none whitespace-pre font-poly text-[22px] leading-[1.2em] font-light wght-550 select-none">Photon</span>
              </Link>
              <button type="button" tabIndex={0} data-base-ui-click-trigger="" id="base-ui-_R_lf55tivb_" aria-haspopup="dialog" aria-expanded="false" aria-label="Open menu" className="relative m-0 flex h-min w-min flex-none cursor-pointer flex-row items-center justify-center gap-2.5 border-0 bg-transparent p-0">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="relative block aspect-square h-auto w-7 flex-none text-white" style={{ opacity: "0.25" }} fill="none">
                  <path d="M 0 0 L 16.5 0" transform="translate(3.75 6)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 0 0 L 16.5 0" transform="translate(3.75 12)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 0 0 L 16.5 0" transform="translate(3.75 18)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
