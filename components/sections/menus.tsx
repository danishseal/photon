// Header popups: the desktop "Resources" dropdown and the full-screen mobile menu.
import Link from "next/link";
import { Svg1 } from "./svgs";

export function ResourcesMenu() {
  return (
    <div data-framer-name="Variant 2" className="relative flex flex-row items-start justify-start gap-2 p-1.5 backdrop-blur-[8px] rounded-[calc(16px*0.945)] [corner-shape:superellipse(1.1)] supports-[corner-shape:superellipse(2)]:rounded-[16px] shadow-[0px_11px_20px_0px_rgba(0,0,0,0.1)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border-[1.5px] after:border-solid after:content-[''] after:[corner-shape:inherit] bg-[rgba(32,32,32,0.5)] after:border-[rgba(255,255,255,0.05)]">
      <div className="relative flex flex-col items-start justify-start gap-1.5">
        <a href="https://skills.sh/photon-hq/skills" target="_blank" rel="noopener" data-framer-name="D" className="relative flex w-full flex-col items-start justify-start gap-3 rounded-[12px] px-3 py-2.5 no-underline outline-offset-[-2px]" style={{ backgroundColor: "rgba(0, 0, 0, 0)" }}>
          <span className="relative flex flex-col items-start justify-start gap-1">
            <span className="relative whitespace-pre font-poly text-[16px] leading-[1.2em] font-light wght-450" style={{ color: "rgb(255, 255, 255)" }}>Agent Skills</span>
            <span className="relative whitespace-pre font-poly text-[13px] leading-[1.2em] font-light wght-400" style={{ color: "rgba(255, 255, 255, 0.25)" }}>Define capabilities and actions for your agents</span>
          </span>
        </a>
        <a data-framer-name="D" className="relative flex w-full flex-col items-start justify-start gap-3 rounded-[12px] px-3 py-2.5 no-underline outline-offset-[-2px]" href="/brand" style={{ backgroundColor: "rgba(0, 0, 0, 0)" }}>
          <span className="relative flex flex-col items-start justify-start gap-1">
            <span className="relative whitespace-pre font-poly text-[16px] leading-[1.2em] font-light wght-450" style={{ color: "rgb(255, 255, 255)" }}>Brand Assets</span>
            <span className="relative whitespace-pre font-poly text-[13px] leading-[1.2em] font-light wght-400" style={{ color: "rgba(255, 255, 255, 0.25)" }}>Brand assets and guidelines</span>
          </span>
        </a>
        <a data-framer-name="D" className="relative flex w-full flex-col items-start justify-start gap-3 rounded-[12px] px-3 py-2.5 no-underline outline-offset-[-2px]" href="/integrations" style={{ backgroundColor: "rgba(0, 0, 0, 0)" }}>
          <span className="relative flex flex-col items-start justify-start gap-1">
            <span className="relative whitespace-pre font-poly text-[16px] leading-[1.2em] font-light wght-450" style={{ color: "rgb(255, 255, 255)" }}>Integrations</span>
            <span className="relative whitespace-pre font-poly text-[13px] leading-[1.2em] font-light wght-400" style={{ color: "rgba(255, 255, 255, 0.25)" }}>Works with your agent stack</span>
          </span>
        </a>
      </div>
    </div>
  );
}

export function MobileMenu() {
  return (
    <div role="dialog" aria-label="Menu" className="fixed inset-x-0 top-0 z-[5] flex h-dvh max-h-dvh w-full flex-col items-center justify-start gap-2.5 outline-none min-[970px]:hidden">
      <div className="relative order-0 flex h-16 w-full flex-none flex-col items-center justify-center gap-4 px-4 py-3">
        <div className="relative flex h-min w-full max-w-[1376px] flex-row items-center justify-between">
          <Link aria-label="Photon home" className="relative flex flex-none flex-row items-center justify-start gap-[5px] no-underline text-white" href="/">
            <svg viewBox="0 0 100 120" width="1em" height="1.2em" fill="currentColor" className="relative block flex-none text-[24px]" aria-hidden="true">
              <path d="M77 65.9H86.4C88.1 65.9 89.3 67.5 88.9 69L81.7 97.6C81.5 98.7 80.5 99.5 79.3 99.5H69.8C68.3 99.5 67.1 97.9 67.4 96.4L74.6 67.8C74.9 66.7 75.8 65.9 77 65.9ZM58 21.5H67.4C69.1 21.5 70.3 23.1 69.8 24.6L62.8 53.2C62.4 54.3 61.4 55.1 60.2 55.1H50.9C49.2 55.1 48 53.5 48.5 52L55.6 23.4C55.8 22.3 56.9 21.5 58 21.5ZM20.4 42.1H29.8C31.4 42.1 32.6 43.7 32.2 45.3L25.1 73.8C24.8 74.9 23.8 75.7 22.7 75.7H13.2C11.6 75.7 10.3 74.2 10.8 72.6L17.9 44.1C18.2 42.9 19.2 42.1 20.4 42.1Z" />
            </svg>
            <span className="relative flex-none whitespace-pre font-poly text-[22px] leading-[1.2em] font-light wght-550 select-none">Photon</span>
          </Link>
          <button type="button" tabIndex={0} aria-label="Close menu" className="relative m-0 flex h-min w-min flex-none cursor-pointer flex-row items-center justify-center gap-2.5 border-0 bg-transparent p-0">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="relative block aspect-square h-auto w-7 flex-none text-white" fill="none" style={{ opacity: "1" }}>
              <path d="M 0 0 L 16.5 0" transform="translate(3.75 6)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 0 0 L 16.5 0" transform="translate(3.75 12)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 0 0 L 16.5 0" transform="translate(3.75 18)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="relative order-1 min-h-0 w-full flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex h-[757px] w-full flex-col items-center justify-start gap-2.5">
          <nav aria-label="Mobile" className="relative order-1 flex h-px w-full flex-[1_0_0] flex-col items-start justify-start gap-6 p-4">
            <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2" style={{ opacity: "1", transform: "none" }}>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a href="https://photon.codes/docs" className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" target="_blank" rel="noopener">docs</a>
              </div>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/pricing">pricing</a>
              </div>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a href="https://app.photon.codes" className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" target="_blank" rel="noopener">dashboard</a>
              </div>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a href="https://app.beta.photon.codes" className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" target="_blank" rel="noopener">2.0 beta</a>
              </div>
            </div>
            <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2">
              <p className="relative w-24 flex-none font-poly text-[16px] leading-[1.2em] font-light wght-600 break-words whitespace-pre-wrap text-white">Platform</p>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/platform/imessage">iMessages</a>
              </div>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/platform/whatsapp">WhatsApp</a>
              </div>
            </div>
            <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2">
              <p className="relative w-24 flex-none font-poly text-[16px] leading-[1.2em] font-light wght-600 break-words whitespace-pre-wrap text-white">Resources</p>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/blog">blog</a>
              </div>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/brand">brand</a>
              </div>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                <a className="relative flex-none whitespace-pre font-poly text-[28px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-white/25 hover:text-white aria-[current=page]:text-white transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/integrations">integrations</a>
              </div>
            </div>
          </nav>
          <div className="relative order-2 flex h-min w-full flex-none flex-row items-center justify-center gap-6 px-8 pt-8">
            <a href="https://discord.com/invite/4yXmmFPadR" target="_blank" rel="noopener" className="relative flex flex-none flex-row items-center justify-center gap-1.5 py-0.5 text-white">
              <Svg1 aria-hidden="true" className="relative block h-4 w-5" />
              <span className="relative flex-none whitespace-pre font-poly-trial text-[15px] leading-[1.2em] tracking-[0.02em]">Discord</span>
            </a>
            <a href="https://github.com/photon-hq" target="_blank" rel="noopener" className="relative flex flex-none flex-row items-center justify-center gap-1.5 py-0.5 text-white">
              <span className="relative block h-[18px] w-[18px] flex-none">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" focusable="false" aria-hidden="true" style={{ userSelect: "none", width: "100%", height: "100%", display: "block", fill: "currentcolor", flexShrink: "0" }}>
                  <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
                </svg>
              </span>
              <span className="relative flex-none whitespace-pre font-poly-trial text-[15px] leading-[1.2em] tracking-[0.02em]">5.3k</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

