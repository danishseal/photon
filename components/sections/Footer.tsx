/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Svg10, Svg11, Svg12 } from "./svgs";

export function Footer() {
  return (
    <div className="relative w-full after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-px after:bg-(--footer-border) after:content-['']" style={{ "--footer-border": "transparent" }}>
      <footer className="relative w-full flex-none">
        <div className="max-[970px]:hidden">
          <div data-framer-name="light" className="relative flex h-min w-full flex-col items-center justify-center gap-2.5 p-8 bg-surface">
            <div className="relative flex h-min w-full max-w-[1376px] flex-row items-start justify-between">
              <div className="relative flex flex-none flex-col items-start justify-between pb-5 w-min self-stretch">
                <div className="relative -ml-[7px] flex w-min flex-none flex-col items-center justify-center gap-2.5 p-2">
                  <svg viewBox="0 0 32.133 32" overflow="visible" aria-hidden="true" className="relative block h-8 w-8">
                    <path d="M 27.217 18.215 L 31.075 18.215 C 31.773 18.215 32.266 18.872 32.102 19.487 L 29.146 31.221 C 29.064 31.672 28.654 32 28.161 32 L 24.262 32 C 23.646 32 23.154 31.344 23.277 30.728 L 26.232 18.995 C 26.355 18.544 26.725 18.215 27.217 18.215 Z M 19.419 0 L 23.277 0 C 23.975 0 24.467 0.656 24.262 1.272 L 21.389 13.005 C 21.225 13.456 20.814 13.785 20.322 13.785 L 16.504 13.785 C 15.807 13.785 15.314 13.128 15.519 12.513 L 18.434 0.779 C 18.516 0.328 18.967 0 19.419 0 Z M 3.985 8.451 L 7.843 8.451 C 8.5 8.451 8.993 9.108 8.828 9.764 L 5.914 21.456 C 5.791 21.908 5.38 22.236 4.929 22.236 L 1.03 22.236 C 0.373 22.236 -0.161 21.62 0.045 20.964 L 2.959 9.272 C 3.082 8.779 3.492 8.451 3.985 8.451 Z" fill="var(--ink)" />
                  </svg>
                </div>
                <div className="relative flex h-[76px] w-min flex-none flex-row items-center justify-center gap-[15px]">
                  <div className="relative flex-none aspect-[1.0056] w-16">
                    <img alt="" loading="lazy" decoding="async" className="object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/HSNG7JoA05XoxH5Ds8waxe9gkY.webp" />
                  </div>
                  <a href="https://trust.inc/something-great-inc" target="_blank" rel="noopener" aria-label="SOC 2 Type II certified" className="relative block aspect-[.992593] w-[67px] flex-none">
                    <img alt="" loading="lazy" width="51" height="56" decoding="async" className="absolute right-[-1px] block h-auto flex-none top-0 aspect-[.992593] w-[67px]" style={{ color: "transparent" }} src="/assets/soc2.svg" />
                  </a>
                  <img alt="" loading="lazy" width="56" height="56" decoding="async" className="relative block aspect-square h-auto flex-none w-[67px]" style={{ color: "transparent" }} src="/assets/hipaa.svg" />
                </div>
                <div className="relative flex w-min flex-none flex-row items-start justify-center gap-4 mix-blend-difference">
                  <a href="https://discord.com/invite/4yXmmFPadR" target="_blank" rel="noopener" aria-label="Discord" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <span className="absolute inset-x-0 inset-y-[3px]">
                      <Svg10 aria-hidden="true" className="block h-full w-full" />
                    </span>
                  </a>
                  <a href="https://www.linkedin.com/company/photonhq/" target="_blank" rel="noopener" aria-label="LinkedIn" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <span className="absolute inset-0">
                      <svg viewBox="0 0 20 20" aria-hidden="true" className="block h-full w-full" fill="none">
                        <path fill="white" d="M18.5195 0H1.47656C0.660156 0 0 0.644531 0 1.44141V18.5547C0 19.3516 0.660156 20 1.47656 20H18.5195C19.3359 20 20 19.3516 20 18.5586V1.44141C20 0.644531 19.3359 0 18.5195 0ZM5.93359 17.043H2.96484V7.49609H5.93359V17.043ZM4.44922 6.19531C3.49609 6.19531 2.72656 5.42578 2.72656 4.47656C2.72656 3.52734 3.49609 2.75781 4.44922 2.75781C5.39844 2.75781 6.16797 3.52734 6.16797 4.47656C6.16797 5.42187 5.39844 6.19531 4.44922 6.19531ZM17.043 17.043H14.0781V12.4023C14.0781 11.2969 14.0586 9.87109 12.5352 9.87109C10.9922 9.87109 10.7578 11.0781 10.7578 12.3242V17.043H7.79688V7.49609H10.6406V8.80078H10.6797C11.0742 8.05078 12.043 7.25781 13.4844 7.25781C16.4883 7.25781 17.043 9.23438 17.043 11.8047V17.043V17.043Z" />
                      </svg>
                    </span>
                  </a>
                  <a href="https://www.instagram.com/photon_hq/" target="_blank" rel="noopener" aria-label="Instagram" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <Svg11 aria-hidden="true" className="absolute inset-0 block h-full w-full" />
                    <svg viewBox="0 0 13.2 13.2" aria-hidden="true" className="absolute top-[calc(50%-6.6px)] left-[calc(50%-6.6px)] block h-[13px] w-[13px]">
                      <path fill="rgb(255,255,255)" d="M 6.6 0 C 2.956 0 0 2.956 0 6.6 C 0 10.244 2.956 13.2 6.6 13.2 C 10.244 13.2 13.2 10.244 13.2 6.6 C 13.2 2.956 10.244 0 6.6 0 Z M 6.6 10.881 C 4.236 10.881 2.319 8.964 2.319 6.6 C 2.319 4.236 4.236 2.319 6.6 2.319 C 8.964 2.319 10.881 4.236 10.881 6.6 C 10.881 8.964 8.964 10.881 6.6 10.881 Z" />
                    </svg>
                    <span className="absolute top-1 right-[5px] bottom-[17px] left-[17px]">
                      <svg viewBox="0 0 3 3" aria-hidden="true" className="block h-full w-full" fill="none">
                        <path fill="white" d="M2.39844 1.19922C2.39844 1.86328 1.85938 2.39844 1.19922 2.39844C0.535157 2.39844 0 1.85938 0 1.19922C0 0.535157 0.539063 0 1.19922 0C1.85938 0 2.39844 0.539063 2.39844 1.19922Z" />
                      </svg>
                    </span>
                  </a>
                  <a href="https://x.com/PhotonHQ" target="_blank" rel="noopener" aria-label="X" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <span className="absolute inset-x-px inset-y-[2px]">
                      <svg viewBox="0 0 19 17" aria-hidden="true" className="block h-full w-full" fill="none">
                        <path fill="white" d="M14.4386 0H17.2498L11.1081 7.01958L18.3333 16.5716H12.676L8.24503 10.7784L3.17496 16.5716H0.362027L6.93119 9.06341L0 0H5.80092L9.80616 5.29528L14.4386 0ZM13.4519 14.889H15.0097L4.95449 1.59428H3.28288L13.4519 14.889Z" />
                      </svg>
                    </span>
                  </a>
                  <a href="https://github.com/photon-hq" target="_blank" rel="noopener" aria-label="GitHub" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <span className="absolute inset-x-0 inset-y-[0.5px]">
                      <Svg12 aria-hidden="true" className="block h-full w-full" />
                    </span>
                  </a>
                </div>
              </div>
              <div className="relative flex h-min w-px flex-[1_0_0] flex-row items-start justify-end gap-0">
                <div className="relative flex h-min flex-none flex-col items-start justify-start w-[120px] gap-4">
                  <p className="relative w-24 flex-none font-azeret text-[12px] leading-[1.2em] uppercase wght-400 break-words whitespace-pre-wrap text-msg-bubble">Photon</p>
                  <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#overview">Overview</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#channel">channel</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#customer">Customer</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#infrastructure">Infrastructure</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#latency">{"Latency & Privacy"}</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#community">Community</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#manifesto">manifesto</Link>
                    </p>
                  </div>
                </div>
                <div className="relative flex h-min flex-none flex-col items-start justify-start w-[120px] gap-4">
                  <p className="relative w-24 flex-none font-azeret text-[12px] leading-[1.2em] uppercase wght-400 break-words whitespace-pre-wrap text-msg-bubble">platform</p>
                  <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/platform/imessage">iMessages</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/platform/whatsapp">WhatsApp</a>
                    </p>
                  </div>
                </div>
                <div className="relative flex h-min flex-none flex-col items-start justify-start w-[120px] gap-4">
                  <p className="relative w-24 flex-none font-azeret text-[12px] leading-[1.2em] uppercase wght-400 break-words whitespace-pre-wrap text-msg-bubble">docs</p>
                  <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a href="https://photon.codes/docs" className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" target="_blank" rel="noopener">docs</a>
                    </p>
                  </div>
                </div>
                <div className="relative flex h-min flex-none flex-col items-start justify-start w-[120px] gap-4">
                  <p className="relative w-24 flex-none font-azeret text-[12px] leading-[1.2em] uppercase wght-400 break-words whitespace-pre-wrap text-msg-bubble">Resources</p>
                  <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/about">about</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/brand">brand</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/pricing">pricing</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/blog">blog</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[16px] min-[1200px]:text-[15px] lowercase text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/integrations">integrations</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative flex h-min w-full max-w-[1376px] flex-col items-start justify-center gap-4">
              <a href="https://status.photon.codes" target="_blank" rel="noopener" className="relative -ml-[3px] flex h-min w-min flex-none flex-row items-center justify-center gap-2 rounded-[30px] p-1 no-underline">
                <span className="relative block h-2 w-2 flex-none rounded-full bg-[rgb(26,215,108)]" />
                <span className="relative flex-none whitespace-pre font-poly text-[14px] leading-[1.2em] font-light wght-500 text-[rgb(26,215,108)] lowercase tracking-[-0.02em]">All System Operational</span>
              </a>
              <div className="relative flex h-min w-full flex-none flex-row items-center justify-start gap-2">
                <p className="relative flex-none whitespace-pre font-poly text-[12px] leading-[1.2em] tracking-[-0.02em] font-light wght-400 text-ink-25">© Photon 2026 All Rights Reserved.</p>
                <svg viewBox="0 0 1.5 12" overflow="visible" aria-hidden="true" className="relative block h-3 w-[2px] flex-none">
                  <path d="M 0 0.749 C 0 0.336 0.336 0 0.749 0 C 0.75 0 0.75 0 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 C 1.5 2.904 1.5 9.096 1.5 11.25 C 1.5 11.664 1.164 12 0.75 12 C 0.75 12 0.75 12 0.749 12 C 0.335 12 0 11.665 0 11.251 C 0 9.097 0 2.904 0 0.749 Z" fill="var(--ink-25)" />
                </svg>
                <span className="contents">
                  <p className="relative flex-none whitespace-pre">
                    <a className="font-poly text-[12px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/terms-of-services">Terms of Service</a>
                  </p>
                </span>
                <span className="contents">
                  <svg viewBox="0 0 1.5 12" overflow="visible" aria-hidden="true" className="relative block h-3 w-[2px] flex-none">
                    <path d="M 0 0.749 C 0 0.336 0.336 0 0.749 0 C 0.75 0 0.75 0 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 C 1.5 2.904 1.5 9.096 1.5 11.25 C 1.5 11.664 1.164 12 0.75 12 C 0.75 12 0.75 12 0.749 12 C 0.335 12 0 11.665 0 11.251 C 0 9.097 0 2.904 0 0.749 Z" fill="var(--ink-25)" />
                  </svg>
                  <p className="relative flex-none whitespace-pre">
                    <a className="font-poly text-[12px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/privacy-policy">Privacy Policy</a>
                  </p>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="min-[970px]:hidden">
          <div data-framer-name="mobile" className="relative flex h-min w-full flex-col items-center justify-center gap-8 px-4 pt-5 pb-8 bg-surface">
            <div className="relative flex h-min w-full max-w-[1376px] flex-col items-start justify-start gap-8">
              <div className="relative flex flex-none flex-col items-start justify-between pb-5 h-min w-full">
                <div className="relative -ml-[7px] flex w-min flex-none flex-col items-center justify-center gap-2.5 p-2">
                  <svg viewBox="0 0 32.133 32" overflow="visible" aria-hidden="true" className="relative block h-8 w-8">
                    <path d="M 27.217 18.215 L 31.075 18.215 C 31.773 18.215 32.266 18.872 32.102 19.487 L 29.146 31.221 C 29.064 31.672 28.654 32 28.161 32 L 24.262 32 C 23.646 32 23.154 31.344 23.277 30.728 L 26.232 18.995 C 26.355 18.544 26.725 18.215 27.217 18.215 Z M 19.419 0 L 23.277 0 C 23.975 0 24.467 0.656 24.262 1.272 L 21.389 13.005 C 21.225 13.456 20.814 13.785 20.322 13.785 L 16.504 13.785 C 15.807 13.785 15.314 13.128 15.519 12.513 L 18.434 0.779 C 18.516 0.328 18.967 0 19.419 0 Z M 3.985 8.451 L 7.843 8.451 C 8.5 8.451 8.993 9.108 8.828 9.764 L 5.914 21.456 C 5.791 21.908 5.38 22.236 4.929 22.236 L 1.03 22.236 C 0.373 22.236 -0.161 21.62 0.045 20.964 L 2.959 9.272 C 3.082 8.779 3.492 8.451 3.985 8.451 Z" fill="var(--ink)" />
                  </svg>
                </div>
                <div className="relative flex h-[76px] w-min flex-none flex-row items-center justify-center gap-[15px]">
                  <div className="relative flex-none aspect-[1.0056] w-10">
                    <img alt="" loading="lazy" decoding="async" className="object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/HSNG7JoA05XoxH5Ds8waxe9gkY.webp" />
                  </div>
                  <a href="https://trust.inc/something-great-inc" target="_blank" rel="noopener" aria-label="SOC 2 Type II certified" className="relative block aspect-[.992593] w-[67px] flex-none">
                    <img alt="" loading="lazy" width="51" height="56" decoding="async" className="absolute right-[-1px] block h-auto flex-none top-1/2 aspect-square w-[42px] -translate-y-1/2" style={{ color: "transparent" }} src="/assets/soc2.svg" />
                  </a>
                  <img alt="" loading="lazy" width="56" height="56" decoding="async" className="relative block aspect-square h-auto flex-none w-[42px]" style={{ color: "transparent" }} src="/assets/hipaa.svg" />
                </div>
                <div className="relative flex w-min flex-none flex-row items-start justify-center gap-4 mix-blend-difference">
                  <a href="https://discord.com/invite/4yXmmFPadR" target="_blank" rel="noopener" aria-label="Discord" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <span className="absolute inset-x-0 inset-y-[3px]">
                      <Svg10 aria-hidden="true" className="block h-full w-full" />
                    </span>
                  </a>
                  <a href="https://www.linkedin.com/company/photonhq/" target="_blank" rel="noopener" aria-label="LinkedIn" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <span className="absolute inset-0">
                      <svg viewBox="0 0 20 20" aria-hidden="true" className="block h-full w-full" fill="none">
                        <path fill="white" d="M18.5195 0H1.47656C0.660156 0 0 0.644531 0 1.44141V18.5547C0 19.3516 0.660156 20 1.47656 20H18.5195C19.3359 20 20 19.3516 20 18.5586V1.44141C20 0.644531 19.3359 0 18.5195 0ZM5.93359 17.043H2.96484V7.49609H5.93359V17.043ZM4.44922 6.19531C3.49609 6.19531 2.72656 5.42578 2.72656 4.47656C2.72656 3.52734 3.49609 2.75781 4.44922 2.75781C5.39844 2.75781 6.16797 3.52734 6.16797 4.47656C6.16797 5.42187 5.39844 6.19531 4.44922 6.19531ZM17.043 17.043H14.0781V12.4023C14.0781 11.2969 14.0586 9.87109 12.5352 9.87109C10.9922 9.87109 10.7578 11.0781 10.7578 12.3242V17.043H7.79688V7.49609H10.6406V8.80078H10.6797C11.0742 8.05078 12.043 7.25781 13.4844 7.25781C16.4883 7.25781 17.043 9.23438 17.043 11.8047V17.043V17.043Z" />
                      </svg>
                    </span>
                  </a>
                  <a href="https://www.instagram.com/photon_hq/" target="_blank" rel="noopener" aria-label="Instagram" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <Svg11 aria-hidden="true" className="absolute inset-0 block h-full w-full" />
                    <svg viewBox="0 0 13.2 13.2" aria-hidden="true" className="absolute top-[calc(50%-6.6px)] left-[calc(50%-6.6px)] block h-[13px] w-[13px]">
                      <path fill="rgb(255,255,255)" d="M 6.6 0 C 2.956 0 0 2.956 0 6.6 C 0 10.244 2.956 13.2 6.6 13.2 C 10.244 13.2 13.2 10.244 13.2 6.6 C 13.2 2.956 10.244 0 6.6 0 Z M 6.6 10.881 C 4.236 10.881 2.319 8.964 2.319 6.6 C 2.319 4.236 4.236 2.319 6.6 2.319 C 8.964 2.319 10.881 4.236 10.881 6.6 C 10.881 8.964 8.964 10.881 6.6 10.881 Z" />
                    </svg>
                    <span className="absolute top-1 right-[5px] bottom-[17px] left-[17px]">
                      <svg viewBox="0 0 3 3" aria-hidden="true" className="block h-full w-full" fill="none">
                        <path fill="white" d="M2.39844 1.19922C2.39844 1.86328 1.85938 2.39844 1.19922 2.39844C0.535157 2.39844 0 1.85938 0 1.19922C0 0.535157 0.539063 0 1.19922 0C1.85938 0 2.39844 0.539063 2.39844 1.19922Z" />
                      </svg>
                    </span>
                  </a>
                  <a href="https://x.com/PhotonHQ" target="_blank" rel="noopener" aria-label="X" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <span className="absolute inset-x-px inset-y-[2px]">
                      <svg viewBox="0 0 19 17" aria-hidden="true" className="block h-full w-full" fill="none">
                        <path fill="white" d="M14.4386 0H17.2498L11.1081 7.01958L18.3333 16.5716H12.676L8.24503 10.7784L3.17496 16.5716H0.362027L6.93119 9.06341L0 0H5.80092L9.80616 5.29528L14.4386 0ZM13.4519 14.889H15.0097L4.95449 1.59428H3.28288L13.4519 14.889Z" />
                      </svg>
                    </span>
                  </a>
                  <a href="https://github.com/photon-hq" target="_blank" rel="noopener" aria-label="GitHub" className="relative block h-6 w-6 flex-none overflow-clip" style={{ opacity: "0.25" }}>
                    <span className="absolute inset-x-0 inset-y-[0.5px]">
                      <Svg12 aria-hidden="true" className="block h-full w-full" />
                    </span>
                  </a>
                </div>
              </div>
              <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-8">
                <div className="relative flex h-min flex-none flex-col items-start justify-start w-full gap-2">
                  <p className="relative w-24 flex-none font-azeret text-[12px] leading-[1.2em] uppercase wght-400 break-words whitespace-pre-wrap text-msg-bubble">Photon</p>
                  <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#overview">Overview</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#channel">channel</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#customer">Customer</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#infrastructure">Infrastructure</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#latency">{"Latency & Privacy"}</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#community">Community</Link>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "120px" }}>
                      <Link className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/#manifesto">manifesto</Link>
                    </p>
                  </div>
                </div>
                <div className="relative flex h-min flex-none flex-col items-start justify-start w-full gap-2">
                  <p className="relative w-24 flex-none font-azeret text-[12px] leading-[1.2em] uppercase wght-400 break-words whitespace-pre-wrap text-msg-bubble">platform</p>
                  <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/platform/imessage">iMessages</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/platform/whatsapp">WhatsApp</a>
                    </p>
                  </div>
                </div>
                <div className="relative flex h-min flex-none flex-col items-start justify-start w-full gap-2">
                  <p className="relative w-24 flex-none font-azeret text-[12px] leading-[1.2em] uppercase wght-400 break-words whitespace-pre-wrap text-msg-bubble">docs</p>
                  <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a href="https://photon.codes/docs" className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" target="_blank" rel="noopener">docs</a>
                    </p>
                  </div>
                </div>
                <div className="relative flex h-min flex-none flex-col items-start justify-start w-full gap-2">
                  <p className="relative w-24 flex-none font-azeret text-[12px] leading-[1.2em] uppercase wght-400 break-words whitespace-pre-wrap text-msg-bubble">Resources</p>
                  <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-x-3 gap-y-2">
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/about">about</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/brand">brand</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/pricing">pricing</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/blog">blog</a>
                    </p>
                    <p className="relative flex-none break-words whitespace-pre-wrap" style={{ width: "96px" }}>
                      <a className="font-poly leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-[18px] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/integrations">integrations</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative flex h-min w-full max-w-[1376px] flex-col items-start justify-center gap-4">
              <a href="https://status.photon.codes" target="_blank" rel="noopener" className="relative -ml-[3px] flex h-min w-min flex-none flex-row items-center justify-center gap-2 rounded-[30px] p-1 no-underline">
                <span className="relative block h-2 w-2 flex-none rounded-full bg-[rgb(26,215,108)]" />
                <span className="relative flex-none whitespace-pre font-poly text-[14px] leading-[1.2em] font-light wght-500 text-[rgb(26,215,108)] lowercase tracking-[-0.02em]">All System Operational</span>
              </a>
              <div className="relative flex h-min w-full flex-none flex-row items-center justify-start gap-2 flex-wrap">
                <p className="relative flex-none whitespace-pre font-poly text-[12px] leading-[1.2em] tracking-[-0.02em] font-light wght-400 text-ink-25">© Photon 2026 All Rights Reserved.</p>
                <svg viewBox="0 0 1.5 12" overflow="visible" aria-hidden="true" className="relative block h-3 w-[2px] flex-none">
                  <path d="M 0 0.749 C 0 0.336 0.336 0 0.749 0 C 0.75 0 0.75 0 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 C 1.5 2.904 1.5 9.096 1.5 11.25 C 1.5 11.664 1.164 12 0.75 12 C 0.75 12 0.75 12 0.749 12 C 0.335 12 0 11.665 0 11.251 C 0 9.097 0 2.904 0 0.749 Z" fill="var(--ink-25)" />
                </svg>
                <span className="contents">
                  <p className="relative flex-none whitespace-pre">
                    <a className="font-poly text-[12px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/terms-of-services">Terms of Service</a>
                  </p>
                </span>
                <span className="contents">
                  <svg viewBox="0 0 1.5 12" overflow="visible" aria-hidden="true" className="relative block h-3 w-[2px] flex-none">
                    <path d="M 0 0.749 C 0 0.336 0.336 0 0.749 0 C 0.75 0 0.75 0 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 C 1.5 2.904 1.5 9.096 1.5 11.25 C 1.5 11.664 1.164 12 0.75 12 C 0.75 12 0.75 12 0.749 12 C 0.335 12 0 11.665 0 11.251 C 0 9.097 0 2.904 0 0.749 Z" fill="var(--ink-25)" />
                  </svg>
                  <p className="relative flex-none whitespace-pre">
                    <a className="font-poly text-[12px] leading-[1.6em] tracking-[-0.02em] font-light wght-450 no-underline [font-feature-settings:'blwf','cv03','cv04','cv09','cv11'] text-ink-25 hover:text-ink aria-[current=page]:text-ink transition-colors duration-[400ms] ease-[cubic-bezier(.44,0,.56,1)]" href="/privacy-policy">Privacy Policy</a>
                  </p>
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
