/* eslint-disable @next/next/no-img-element */
import { Marquee } from "@/components/Marquee";
import { Svg2 } from "./svgs";

export function Hero() {
  return (
    <div data-framer-name="Hero" className="relative flex h-[max(450vh,calc(345vh+810px))] w-full flex-none flex-col items-start justify-start gap-2.5 overflow-visible bg-black p-0 max-tablet:h-auto">
      <div className="relative flex h-[345vh] w-full flex-none flex-col content-center items-center justify-start gap-2.5 overflow-visible p-0 max-tablet:order-0 max-tablet:h-[max(100svh,700px)]">
        <div id="overview" className="absolute top-[1290px] left-[calc(50%-431.5px)] z-[1] h-[462px] w-[863px] flex-none scroll-mt-16 overflow-clip" />
        <div id="ani" className="absolute top-[813px] left-[calc(50%-431.5px)] z-[1] h-[400px] w-[863px] flex-none scroll-mt-16 overflow-clip max-tablet:hidden" />
        <section data-framer-name="Sticky" className="sticky top-0 z-[1] flex h-screen w-full flex-none flex-col content-center items-center justify-center gap-2.5 overflow-visible pt-24 max-tablet:relative max-tablet:top-auto max-tablet:h-full max-tablet:pt-[192px]">
          <div className="absolute top-[60px] left-1/2 z-[4] flex h-min w-full max-w-[1440px] -translate-x-1/2 flex-col items-start justify-start gap-2.5 overflow-visible p-8 max-tablet:pointer-events-none max-tablet:left-[calc(50%-min(1440px,100%)/2)] max-tablet:h-full max-tablet:translate-x-0 max-tablet:gap-8 max-tablet:px-4 max-tablet:py-8 max-tablet:*:pointer-events-auto">
            <h1 className="relative order-0 w-auto flex-none font-poly text-[48px] leading-[1.1em] font-light tracking-[-0.01em] whitespace-pre text-white wght-550 [font-feature-settings:'ss02'_on] tablet:max-desktop:text-[36px] max-tablet:w-[90%] max-tablet:text-[32px] max-tablet:break-words max-tablet:whitespace-pre-wrap">
              <span>{"Bring Agents to the "}</span>
              <br className="max-tablet:hidden" />
              <span>Interfaces Millions Already Use.</span>
            </h1>
            <div className="relative order-1 flex h-min w-[62%] max-w-[900px] flex-none flex-row flex-wrap content-start items-start justify-start gap-1 overflow-clip p-0 tablet:max-desktop:w-full tablet:max-desktop:gap-x-0 max-tablet:w-full max-tablet:content-center max-tablet:items-center max-tablet:gap-x-0 max-tablet:gap-y-1.5 parallax" style={{ "--parallax-to": "-200.00000000000017px", "--parallax-range": "2000px", transform: "none" }}>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50">{"An enterprise-ready framework "}</p>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50">
                {"that "}
                <span className="tablet:hidden">{"connects "}</span>
              </p>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50 max-tablet:hidden">{"connects "}</p>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50">{"your "}</p>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50">{"agents "}</p>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50">{"to "}</p>
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1 overflow-visible p-0 tablet:max-desktop:h-[29px]">
                <div className="relative size-6 flex-none overflow-visible max-tablet:size-5">
                  <img alt="iMessage app icon" loading="lazy" width="512" height="512" decoding="async" className="absolute inset-0 block size-full object-cover" style={{ color: "transparent" }} src="/framer/images/XbFmp7b9ze39qL1GdqVbmJXbiS8.webp" />
                </div>
                <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white">
                  SMS/RCS
                  <span className="hidden text-white/25 tablet:max-desktop:inline">{", "}</span>
                  <span className="tablet:hidden">{" "}</span>
                </p>
              </div>
              <a className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1 overflow-visible p-0 tablet:max-desktop:h-[29px]" href="/platform/imessage">
                <div className="relative size-6 flex-none overflow-visible max-tablet:size-5">
                  <img alt="iMessage app icon" loading="lazy" width="256" height="256" decoding="async" className="absolute inset-0 block size-full object-cover" style={{ color: "transparent" }} src="/framer/images/aeBvVfluNYBVlcazbpvteF1RSc.webp" />
                </div>
                <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white">
                  iMessage
                  <span className="text-white/50">,</span>
                  {" "}
                </p>
              </a>
              <a className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1 overflow-visible p-0 tablet:max-desktop:h-[29px]" href="/platform/whatsapp">
                <div className="relative size-6 flex-none overflow-visible max-tablet:size-5">
                  <img alt="WhatsApp icon" loading="lazy" width="512" height="512" decoding="async" className="absolute inset-0 block size-full object-cover" style={{ color: "transparent" }} src="/framer/images/ehdBrVlCqfw6aqiwlWmcvc5MjI.webp" />
                </div>
                <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white">
                  WhatsApp
                  <span className="text-white/50">,</span>
                  {" "}
                </p>
              </a>
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1 overflow-visible p-0 tablet:max-desktop:h-[29px]">
                <div className="relative size-6 flex-none overflow-visible max-tablet:size-5">
                  <img alt="Discord app icon" loading="lazy" width="512" height="512" decoding="async" className="absolute inset-0 block size-full object-cover" style={{ color: "transparent" }} src="/framer/images/MPCDrCVHDF0ILyDKwdV4gI2lok.webp" />
                </div>
                <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white">
                  Discord
                  <span className="text-white/50">,</span>
                  {" "}
                </p>
              </div>
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1 overflow-visible p-0 tablet:max-desktop:h-[29px]">
                <div className="relative size-6 flex-none overflow-visible max-tablet:size-5">
                  <img alt="Slack App icon" loading="lazy" width="224" height="224" decoding="async" className="absolute inset-0 block size-full object-cover" style={{ color: "transparent" }} src="/framer/images/9zaRkjMDL0cjY4gChDhbRhQbY.webp" />
                </div>
                <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white">
                  Slack
                  <span className="text-white/50">,</span>
                  {" "}
                </p>
              </div>
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1 overflow-visible p-0 tablet:max-desktop:h-[29px]">
                <div className="relative size-6 flex-none overflow-visible max-tablet:size-5">
                  <img alt="Telegram icon" loading="lazy" width="512" height="512" decoding="async" className="absolute inset-0 block size-full object-cover" style={{ color: "transparent" }} src="/framer/images/fs4CI7aNqoA071fyx0PVEbbmdK8.webp" />
                </div>
                <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white">
                  Telegram
                  <span className="text-white/50">,</span>
                  {" "}
                </p>
              </div>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50">
                {"and other "}
                <span className="max-desktop:hidden">interfaces people use every day.</span>
              </p>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50 desktop:hidden">{"interfaces "}</p>
              <p className="relative flex-none whitespace-pre font-poly text-[24px] leading-[1.2em] font-light wght-500 max-tablet:text-[18px] text-white/50 desktop:hidden">{"people use every day. "}</p>
            </div>
            <div data-appear="" style={{ "--appear-opacity": "0.001", "--appear-name": "appear-opacity", "--appear-duration": "1460ms", "--appear-easing": "linear(0, 0.0147 0.68%, 0.0449 1.37%, 0.1518 3.42%, 0.1862 4.11%, 0.2194 4.79%, 0.2513 5.48%, 0.2819 6.16%, 0.3113 6.85%, 0.3394 7.53%, 0.3664 8.22%, 0.3923 8.9%, 0.4172 9.59%, 0.441 10.27%, 0.4858 11.64%, 0.5068 12.33%, 0.5463 13.7%, 0.5826 15.07%, 0.5997 15.75%, 0.6318 17.12%, 0.6468 17.81%, 0.6751 19.18%, 0.6884 19.86%, 0.7133 21.23%, 0.7471 23.29%, 0.7769 25.34%, 0.8031 27.4%, 0.8189 28.77%, 0.8334 30.14%, 0.853 32.19%, 0.8756 34.93%, 0.8947 37.67%, 0.9109 40.41%, 0.9246 43.15%, 0.9388 46.58%, 0.9503 50%, 0.9613 54.11%, 0.9686 57.53%, 0.9756 61.64%, 0.9818 66.44%, 0.9864 71.23%, 0.9903 76.71%, 0.9936 83.56%, 0.9975 99.32%, 1)", "--appear-delay": "1000ms", animation: "auto ease 0s 1 normal none running none" }} className="relative order-2 flex h-min w-min flex-none flex-col items-start justify-center gap-2.5 overflow-visible p-0 max-tablet:animate-none max-tablet:content-end max-tablet:items-end">
              <div className="parallax" style={{ "--parallax-to": "-399.9999999999999px", "--parallax-range": "2000px", transform: "none" }}>
                <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-2 overflow-visible pt-6 max-tablet:origin-left max-tablet:scale-[0.85] max-tablet:pt-0">
                  <a href="https://app.photon.codes" target="_blank" rel="noopener" data-framer-name="Variant 2" className="group/be relative flex flex-row items-center justify-center cursor-pointer no-underline overflow-visible [:where(&)]:w-min [:where(&)]:h-min rounded-[calc(40px*var(--be-radius-k))] supports-[corner-shape:superellipse(2)]:rounded-[40px] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--be-border)] after:[corner-shape:inherit]" style={{ "--be-border": "1.5px solid rgba(255, 255, 255, 0.62)", "--be-radius-k": "0.945", background: "rgb(255, 255, 255)", padding: "8px", cornerShape: "superellipse(1.1)", gap: "0px", boxShadow: "inset 0px 0px 5px 2px rgba(255, 255, 255, 0.5)" }}>
                    <span className="relative flex h-5 w-min flex-none flex-col items-center justify-center gap-2.5 overflow-clip" style={{ padding: "6px" }}>
                      <span className="relative flex-none whitespace-pre font-inter font-medium leading-[1.2em] tracking-normal" style={{ fontSize: "14px", color: "rgb(0, 0, 0)", textShadow: "0px 0px 4px rgba(128, 128, 128, 0.25)" }}>Get Started</span>
                    </span>
                    <svg aria-hidden="true" role="presentation" viewBox="0 0 24 24" className="relative block aspect-square h-auto flex-none" fill="none" stroke="rgb(0, 0, 0)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1px", opacity: "0" }}>
                      <path d="M 8.5 8.5 L 8.5 0 L 0 0" transform="translate(8.75 6.75)" />
                      <path d="M 10.25 0 L 0 10.25" transform="translate(6.75 7)" />
                    </svg>
                  </a>
                  <div tabIndex={-1} data-framer-name="Variant 2" data-expanded="true" className="relative flex h-min w-min cursor-pointer flex-row items-center justify-center gap-1 overflow-visible p-2 outline-none [corner-shape:superellipse(1.1)] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--eib-border)] after:[corner-shape:inherit] focus-visible:ring-2 focus-visible:ring-white/60" style={{ "--eib-border": "1px solid rgb(255, 255, 255)", borderRadius: "20px", backgroundColor: "rgb(0, 0, 0)", boxShadow: "none" }}>
                    <div className="relative size-6 flex-none overflow-visible">
                      <Svg2 aria-hidden="true" className="absolute top-[2px] left-[3px] h-5 w-[17px]" />
                    </div>
                    <p className="relative flex-none font-poly text-[16px] leading-[1.2em] font-light whitespace-pre text-white wght-450" data-appear="" style={{ "--appear-opacity": "0.001", "--appear-name": "appear-opacity", "--appear-duration": "1120ms", "--appear-easing": "linear(0, 0.0158 0.89%, 0.0508 1.79%, 0.094 2.68%, 0.1856 4.46%, 0.23 5.36%, 0.2726 6.25%, 0.3131 7.14%, 0.3516 8.04%, 0.3879 8.93%, 0.4222 9.82%, 0.4546 10.71%, 0.4852 11.61%, 0.5141 12.5%, 0.5414 13.39%, 0.5672 14.29%, 0.5915 15.18%, 0.6144 16.07%, 0.6361 16.96%, 0.6565 17.86%, 0.6758 18.75%, 0.694 19.64%, 0.7274 21.43%, 0.7571 23.21%, 0.7708 24.11%, 0.7958 25.89%, 0.8181 27.68%, 0.8283 28.57%, 0.847 30.36%, 0.8637 32.14%, 0.8854 34.82%, 0.9037 37.5%, 0.919 40.18%, 0.9319 42.86%, 0.9459 46.43%, 0.9571 50%, 0.966 53.57%, 0.973 57.14%, 0.9798 61.61%, 0.9848 66.07%, 0.9886 70.54%, 0.994 80.36%, 0.9964 88.39%, 0.9982 99.11%, 1)", "--appear-delay": "300ms", animation: "auto ease 0s 1 normal none running none" }}>Copy Agent Instruction</p>
                    <div className="absolute inset-0 z-[1] flex-none" data-appear="" style={{ "--appear-opacity": "0.001", "--appear-name": "appear-opacity", "--appear-duration": "1120ms", "--appear-easing": "linear(0, 0.0158 0.89%, 0.0508 1.79%, 0.094 2.68%, 0.1856 4.46%, 0.23 5.36%, 0.2726 6.25%, 0.3131 7.14%, 0.3516 8.04%, 0.3879 8.93%, 0.4222 9.82%, 0.4546 10.71%, 0.4852 11.61%, 0.5141 12.5%, 0.5414 13.39%, 0.5672 14.29%, 0.5915 15.18%, 0.6144 16.07%, 0.6361 16.96%, 0.6565 17.86%, 0.6758 18.75%, 0.694 19.64%, 0.7274 21.43%, 0.7571 23.21%, 0.7708 24.11%, 0.7958 25.89%, 0.8181 27.68%, 0.8283 28.57%, 0.847 30.36%, 0.8637 32.14%, 0.8854 34.82%, 0.9037 37.5%, 0.919 40.18%, 0.9319 42.86%, 0.9459 46.43%, 0.9571 50%, 0.966 53.57%, 0.973 57.14%, 0.9798 61.61%, 0.9848 66.07%, 0.9886 70.54%, 0.994 80.36%, 0.9964 88.39%, 0.9982 99.11%, 1)", "--appear-delay": "300ms", animation: "auto ease 0s 1 normal none running none" }}>
                      <button type="button" aria-label="Copy" style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", background: "rgba(255, 255, 255, 0)", border: "1.5px solid rgba(255, 255, 255, 0)", borderRadius: "28px", padding: "12px", cursor: "pointer", transition: "background 0.2s ease", outline: "none", width: "100%", height: "100%" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(255, 255, 255)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: "0" }} aria-hidden="true">
                          <rect x="9" y="9" width="13" height="13" rx="2" />
                          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                        </svg>
                      </button>
                    </div>
                    <div className="relative size-6 flex-none overflow-visible" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div id="11" className="relative z-[2] h-px w-full flex-[1_0_0] max-tablet:hidden">
            <div className="stair-layer" aria-hidden="true">
              <div data-stair="sequence" className="stair-sequence stair-turnsBlue" style={{ "--dx": "214.600", "--dy": "58.600", "--cw": "640.000", "--ch": "640.000", "--res": "0.000", "--r": "8.000", "--blur": "26.000", "--line": "0.000" }}>
                <div className="stair-card" style={{ "--i": "0", "--color": "rgba(115, 212, 248, 0.8)", "--line-color": "rgb(88 179 236 / 0.8)", "--rx": "0.0000", "--ry": "0.0000", "--rw": "0.0000", "--rh": "0.0000" }}>
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "1", "--color": "rgba(210, 241, 252, 0.8)", "--line-color": "rgb(95 182 235 / 0.8)", "--rx": "0.2740", "--ry": "1.0312", "--rw": "-0.9624", "--rh": "-0.9624" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "2", "--color": "rgba(255, 255, 255, 0.8)", "--line-color": "rgb(101 187 233 / 0.8)", "--rx": "-0.4130", "--ry": "0.1376", "--rw": "-0.9624", "--rh": "0.0000" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "3", "--color": "rgba(253, 252, 255, 0.9)", "--line-color": "rgb(114 193 232 / 0.9)", "--rx": "-0.1390", "--ry": "1.1688", "--rw": "-0.9624", "--rh": "-0.9624" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "4", "--color": "rgba(240, 253, 247, 0.8)", "--line-color": "rgb(126 199 231 / 0.8)", "--rx": "0.1390", "--ry": "1.2375", "--rw": "-0.9624", "--rh": "-1.9248" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "5", "--color": "rgba(225, 251, 236, 0.8)", "--line-color": "rgb(140 207 231 / 0.8)", "--rx": "-0.5479", "--ry": "0.3439", "--rw": "0.0000", "--rh": "0.0000" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "6", "--color": "rgba(217, 250, 212, 0.8)", "--line-color": "rgb(153 214 230 / 0.8)", "--rx": "-0.2740", "--ry": "-0.5498", "--rw": "0.0000", "--rh": "0.0000" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "7", "--color": "rgba(212, 249, 191, 0.8)", "--line-color": "rgb(165 220 231 / 0.8)", "--rx": "0.0000", "--ry": "1.4437", "--rw": "-0.9624", "--rh": "-1.9248" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "8", "--color": "rgba(206, 249, 177, 0.8)", "--line-color": "rgb(174 227 231 / 0.8)", "--rx": "-0.6869", "--ry": "0.5500", "--rw": "0.0000", "--rh": "0.0000" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "9", "--color": "rgba(208, 245, 169, 0.8)", "--line-color": "rgb(183 230 234 / 0.8)", "--rx": "-0.4130", "--ry": "-0.3437", "--rw": "0.0000", "--rh": "0.0000" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "10", "--color": "rgba(217, 240, 158, 0.8)", "--line-color": "rgb(189 233 234 / 0.8)", "--rx": "-1.0999", "--ry": "1.6500", "--rw": "-0.9624", "--rh": "-1.9248" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "11", "--color": "rgba(234, 236, 142, 0.8)", "--line-color": "rgb(193 235 235 / 0.8)", "--rx": "-0.8259", "--ry": "0.7563", "--rw": "-0.9624", "--rh": "-0.9624" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "12", "--color": "rgba(243, 208, 137, 0.8)", "--line-color": "rgb(196 235 233 / 0.8)", "--rx": "0.4130", "--ry": "-0.1374", "--rw": "-1.9249", "--rh": "0.0000" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "13", "--color": "rgb(250, 146, 112)", "--line-color": "rgb(197 234 235 / 1)", "--rx": "-0.2740", "--ry": "-0.0686", "--rw": "-0.9624", "--rh": "-0.9624" }}>
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
                <div className="stair-card" style={{ "--i": "14", "--color": "rgba(234, 89, 87, 0.8)", "--line-color": "rgb(200 233 233 / 0.8)", "--rx": "0.0000", "--ry": "-0.0000", "--rw": "0.0000", "--rh": "0.0000" }}>
                  <div className="stair-blur" />
                  <div className="stair-fill" />
                  <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-[calc(50%-200px)] left-[calc(50%-431.5px)] z-0 h-[400px] w-[863px] flex-none scroll-mt-16 overflow-clip max-tablet:top-[calc(70.8361%-19.9941vh)] max-tablet:left-[-2.5%] max-tablet:h-[39.9882vh] max-tablet:w-[105%] max-tablet:scroll-mt-0 max-tablet:will-change-[filter] parallax" id="videso" style={{ "--parallax-to": "-600.0000000000001px", "--parallax-range": "2000px", transform: "none" }}>
            <div className="absolute inset-0 hidden max-tablet:block">
              <div className="stair-layer" aria-hidden="true">
                <div data-stair="still" className="stair-still" style={{ "--dx": "106.554", "--dy": "36.641", "--cw": "429.241", "--ch": "369.571", "--cx": "960.500", "--cy": "441.272", "--res": "1.000", "--r": "3.850", "--blur": "13.000", "--frame-w": "1920.999", aspectRatio: "1920.9993 / 882.5436", width: "min(100cqw, calc(100cqh * 1920.9993 / 882.5436))" }}>
                  <div className="stair-card" style={{ "--i": "0", "--color": "rgba(115, 212, 248, 0.8)", "--line-color": "rgb(88 179 236 / 0.8)", "--rx": "0.0000", "--ry": "0.0000", "--rw": "0.0000", "--rh": "0.0000" }}>
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "1", "--color": "rgba(210, 241, 252, 0.8)", "--line-color": "rgb(95 182 235 / 0.8)", "--rx": "0.2740", "--ry": "1.0312", "--rw": "-0.9624", "--rh": "-0.9624" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "2", "--color": "rgba(255, 255, 255, 0.8)", "--line-color": "rgb(101 187 233 / 0.8)", "--rx": "-0.4130", "--ry": "0.1376", "--rw": "-0.9624", "--rh": "0.0000" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "3", "--color": "rgba(253, 252, 255, 0.9)", "--line-color": "rgb(114 193 232 / 0.9)", "--rx": "-0.1390", "--ry": "1.1688", "--rw": "-0.9624", "--rh": "-0.9624" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "4", "--color": "rgba(240, 253, 247, 0.8)", "--line-color": "rgb(126 199 231 / 0.8)", "--rx": "0.1390", "--ry": "1.2375", "--rw": "-0.9624", "--rh": "-1.9248" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "5", "--color": "rgba(225, 251, 236, 0.8)", "--line-color": "rgb(140 207 231 / 0.8)", "--rx": "-0.5479", "--ry": "0.3439", "--rw": "0.0000", "--rh": "0.0000" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "6", "--color": "rgba(217, 250, 212, 0.8)", "--line-color": "rgb(153 214 230 / 0.8)", "--rx": "-0.2740", "--ry": "-0.5498", "--rw": "0.0000", "--rh": "0.0000" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "7", "--color": "rgba(212, 249, 191, 0.8)", "--line-color": "rgb(165 220 231 / 0.8)", "--rx": "0.0000", "--ry": "1.4437", "--rw": "-0.9624", "--rh": "-1.9248" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "8", "--color": "rgba(206, 249, 177, 0.8)", "--line-color": "rgb(174 227 231 / 0.8)", "--rx": "-0.6869", "--ry": "0.5500", "--rw": "0.0000", "--rh": "0.0000" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "9", "--color": "rgba(208, 245, 169, 0.8)", "--line-color": "rgb(183 230 234 / 0.8)", "--rx": "-0.4130", "--ry": "-0.3437", "--rw": "0.0000", "--rh": "0.0000" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "10", "--color": "rgba(217, 240, 158, 0.8)", "--line-color": "rgb(189 233 234 / 0.8)", "--rx": "-1.0999", "--ry": "1.6500", "--rw": "-0.9624", "--rh": "-1.9248" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "11", "--color": "rgba(234, 236, 142, 0.8)", "--line-color": "rgb(193 235 235 / 0.8)", "--rx": "-0.8259", "--ry": "0.7563", "--rw": "-0.9624", "--rh": "-0.9624" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "12", "--color": "rgba(243, 208, 137, 0.8)", "--line-color": "rgb(196 235 233 / 0.8)", "--rx": "0.4130", "--ry": "-0.1374", "--rw": "-1.9249", "--rh": "0.0000" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "13", "--color": "rgb(250, 146, 112)", "--line-color": "rgb(197 234 235 / 1)", "--rx": "-0.2740", "--ry": "-0.0686", "--rw": "-0.9624", "--rh": "-0.9624" }}>
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                  <div className="stair-card" style={{ "--i": "14", "--color": "rgba(234, 89, 87, 0.8)", "--line-color": "rgb(200 233 233 / 0.8)", "--rx": "0.0000", "--ry": "-0.0000", "--rw": "0.0000", "--rh": "0.0000" }}>
                    <div className="stair-blur" />
                    <div className="stair-fill" />
                    <img src="/assets/stair-texture.png" alt="" className="stair-texture" draggable={false} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute right-5 bottom-[30px] z-[2] flex h-min w-full flex-row items-center justify-end gap-2 overflow-clip p-0 max-tablet:right-auto max-tablet:bottom-[62px] max-tablet:left-1/2 max-tablet:-translate-x-1/2 max-tablet:flex-col max-tablet:p-4">
            <Marquee className="relative order-0 h-min w-px flex-[1_0_0] items-center !overflow-visible p-0 max-tablet:order-1 max-tablet:w-full max-tablet:flex-none" gap="44.8px" speed={40}>
              <img alt="" draggable={false} loading="eager" width="66" height="19" decoding="async" className="relative block h-[19px] w-[67px] flex-none self-center" style={{ color: "transparent" }} src="/logos/corgi.svg" />
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-2 self-center overflow-clip p-0">
                <div className="relative aspect-square w-[31px] flex-none">
                  <img alt="" loading="lazy" decoding="async" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/xUnZxURaFh5kCwhS6Vw2Fr7EQ.webp" />
                </div>
                <svg role="img" aria-label="tab" width="30.08" height="30" viewBox="0 0 30.08 30" className="block relative flex-none text-white">
                  <use href="/logos/customers.svg#tab" />
                </svg>
              </div>
              <svg className="relative h-[13px] w-[78px] flex-none self-center text-logo-grey" viewBox="0 0 77.262 12.254" overflow="visible" aria-hidden="true">
                <use href="/logos/customers.svg#manus" />
              </svg>
              <div className="relative aspect-[61.3333] w-[1963px] flex-none self-center">
                <img alt="" loading="lazy" decoding="async" className="object-fill" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/AOm9pZJoKzcFk5YGhlMMt3EW6Nc.webp" />
              </div>
            </Marquee>
            <a href="https://status.photon.codes" target="_blank" rel="noopener" data-framer-name="Frame 15" className="flex h-min flex-none flex-row items-center justify-center gap-2 overflow-visible rounded-[calc(16px*0.892)] bg-[#202020] py-2 pr-3 pl-2 no-underline [corner-shape:superellipse(1.2)] supports-[corner-shape:superellipse(2)]:rounded-[16px] relative z-[2] order-1 w-min max-tablet:hidden">
              <div data-framer-name="Ellipse 1" className="relative size-2 flex-none rounded-full bg-[#1df078] status-dot" />
              <div className="relative flex h-[35px] w-min flex-none flex-col items-center justify-center gap-1 overflow-clip p-0 max-tablet:flex-row">
                <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-2 overflow-clip p-0">
                  <p className="relative flex-none font-poly text-[14px] leading-[1.2em] font-light tracking-[-0.02em] whitespace-pre text-white wght-500">
                    99.95%
                    <span className="max-tablet:hidden">{" Uptime"}</span>
                    {" SLA"}
                  </p>
                </div>
                <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1.5 overflow-clip p-0 max-tablet:h-[19px] max-tablet:items-start">
                  <p className="relative flex-none font-poly text-[12px] leading-[1.2em] font-light tracking-[-0.02em] whitespace-pre text-white/50 wght-500 max-tablet:leading-[1.5em]">Status by</p>
                  <div className="relative h-[14px] w-[56px] flex-none">
                    <img alt="incident.io" draggable={false} loading="eager" width="56" height="14" decoding="async" className="block size-full" style={{ color: "transparent" }} src="/logos/incident-io.svg" />
                  </div>
                </div>
              </div>
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-2 overflow-clip p-0 max-tablet:w-px max-tablet:flex-[1_0_0] max-tablet:justify-end">
                <span role="link" tabIndex={0} aria-label="SOC 2 Type II report (trust.inc)" className="relative block aspect-[0.985294] h-auto w-[49px] flex-none overflow-clip max-tablet:w-[37px]">
                  <img alt="" draggable={false} loading="eager" width="56" height="56" decoding="async" className="absolute top-[49%] left-0 block aspect-[0.985294] h-auto w-12 -translate-y-1/2 select-none max-tablet:w-9" style={{ color: "transparent" }} src="/assets/soc2.svg" />
                </span>
                <span role="link" tabIndex={0} aria-label="HIPAA report (trust.inc)" className="relative block aspect-[0.985294] h-auto w-[49px] flex-none overflow-clip max-tablet:w-[37px]">
                  <img alt="" draggable={false} loading="eager" width="56" height="56" decoding="async" className="absolute top-[49%] left-0 block aspect-[0.985294] h-auto w-12 -translate-y-1/2 select-none max-tablet:w-9" style={{ color: "transparent" }} src="/assets/hipaa.svg" />
                </span>
              </div>
            </a>
          </div>
          <a href="https://status.photon.codes" target="_blank" rel="noopener" data-framer-name="Frame 15" className="flex h-min flex-none flex-row items-center justify-center gap-2 overflow-visible rounded-[calc(16px*0.892)] bg-[#202020] py-2 pr-3 pl-2 no-underline [corner-shape:superellipse(1.2)] supports-[corner-shape:superellipse(2)]:rounded-[16px] sticky bottom-[calc(16px+env(safe-area-inset-bottom))] z-[5] mx-4 mt-auto mb-4 w-[calc(100%-32px)] justify-between gap-0 px-5 py-2 tablet:hidden">
            <div data-framer-name="Ellipse 1" className="relative size-2 flex-none rounded-full bg-[#1df078] status-dot" />
            <div className="relative flex h-[35px] w-min flex-none flex-col items-center justify-center gap-1 overflow-clip p-0 max-tablet:flex-row">
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-2 overflow-clip p-0">
                <p className="relative flex-none font-poly text-[14px] leading-[1.2em] font-light tracking-[-0.02em] whitespace-pre text-white wght-500">
                  99.95%
                  <span className="max-tablet:hidden">{" Uptime"}</span>
                  {" SLA"}
                </p>
              </div>
              <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1.5 overflow-clip p-0 max-tablet:h-[19px] max-tablet:items-start">
                <p className="relative flex-none font-poly text-[12px] leading-[1.2em] font-light tracking-[-0.02em] whitespace-pre text-white/50 wght-500 max-tablet:leading-[1.5em]">Status by</p>
                <div className="relative h-[14px] w-[56px] flex-none">
                  <img alt="incident.io" draggable={false} loading="eager" width="56" height="14" decoding="async" className="block size-full" style={{ color: "transparent" }} src="/logos/incident-io.svg" />
                </div>
              </div>
            </div>
            <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-2 overflow-clip p-0 max-tablet:w-px max-tablet:flex-[1_0_0] max-tablet:justify-end">
              <span role="link" tabIndex={0} aria-label="SOC 2 Type II report (trust.inc)" className="relative block aspect-[0.985294] h-auto w-[49px] flex-none overflow-clip max-tablet:w-[37px]">
                <img alt="" draggable={false} loading="eager" width="56" height="56" decoding="async" className="absolute top-[49%] left-0 block aspect-[0.985294] h-auto w-12 -translate-y-1/2 select-none max-tablet:w-9" style={{ color: "transparent" }} src="/assets/soc2.svg" />
              </span>
              <span role="link" tabIndex={0} aria-label="HIPAA report (trust.inc)" className="relative block aspect-[0.985294] h-auto w-[49px] flex-none overflow-clip max-tablet:w-[37px]">
                <img alt="" draggable={false} loading="eager" width="56" height="56" decoding="async" className="absolute top-[49%] left-0 block aspect-[0.985294] h-auto w-12 -translate-y-1/2 select-none max-tablet:w-9" style={{ color: "transparent" }} src="/assets/hipaa.svg" />
              </span>
            </div>
          </a>
        </section>
      </div>
      <div className="relative flex h-px min-h-[800px] w-full flex-[1_0_0] flex-col content-center items-center justify-end gap-0 overflow-visible bg-black p-0 max-tablet:order-1 max-tablet:-mt-[calc(20vh+8px)] max-tablet:h-auto max-tablet:min-h-0 max-tablet:flex-none">
        <div id="channel" className="relative h-[11vh] w-[463px] flex-none overflow-clip bg-black max-tablet:h-[20vh]" />
        <div id="gra-imsg" data-framer-name="image 26" className="sticky top-[60px] z-[4] h-2 w-full max-[970px]:top-16 flex-none shadow-[inset_0_0_2px_-0.4px_#0000000d]" style={{ opacity: "0" }}>
          <div className="absolute inset-0">
            <img alt="colorful spectrum loops" loading="lazy" decoding="async" className="object-fill" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/aAA88e2Rj4Lomjj8xAZ6C3yM6hA.webp" />
          </div>
        </div>
        <div data-hero-end="true" className="relative flex h-[150vh] w-full flex-none data-[card-fit=natural]:h-auto max-tablet:h-auto flex-col content-center items-center justify-between overflow-clip p-0" data-card-fit="pinned">
          <div id="gradient" className="sticky top-0 z-[1] flex h-screen w-full flex-none flex-col items-center justify-center gap-2.5 overflow-clip px-8 pt-20 pb-5 will-change-[filter] in-data-[card-fit=natural]:relative! in-data-[card-fit=natural]:h-auto! max-tablet:relative max-tablet:h-auto max-tablet:px-2 max-tablet:pt-20 max-tablet:pb-[15vh]" style={{ "--card-need": "706px" }}>
            <div className="absolute inset-0">
              <img alt="" loading="lazy" decoding="async" className="object-fill max-tablet:object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/ARmYRyBfE6WkpmTp0f4Rc64Zp40.webp" />
            </div>
            <div aria-hidden="true" data-backdrop-fade="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[15vh] bg-linear-to-b from-transparent to-black" style={{ opacity: "0" }} />
            <span hidden />
            <div data-framer-name="Frame 2147224673" className="relative z-[3] flex h-full max-h-[max(720px,var(--card-need,720px))] w-full max-w-[1440px] in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:max-h-none! max-tablet:h-auto! max-tablet:max-h-none! flex-none flex-row items-start justify-start gap-2 overflow-hidden rounded-[20px] p-0 will-change-transform after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:border-2 after:border-solid after:border-[#ffffff1a] after:content-[''] max-desktop:flex-col" data-card="">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]">
                <div className="absolute blur-[10px]" style={{ left: "-32px", top: "-120px", width: "1440px", height: "900px" }}>
                  <img alt="" loading="lazy" decoding="async" className="object-fill max-tablet:object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/ARmYRyBfE6WkpmTp0f4Rc64Zp40.webp" />
                </div>
                <div className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(#202020e6_0%,#0a1e26e6_100%)]" />
              </div>
              <div data-framer-name="image 26" className="absolute top-0 left-[-10.6162%] z-0 h-[120px] w-[120%] flex-none opacity-70 tablet:max-desktop:top-[-50px] tablet:max-desktop:left-[-10.6098%] tablet:max-desktop:z-[1] max-tablet:top-[-50px] max-tablet:left-[-10.5465%] max-tablet:order-2">
                <img alt="" loading="lazy" decoding="async" className="object-cover object-bottom" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/ObP64HDFsw65qeiSu46TCoJ2VOs.webp" />
              </div>
              <div className="relative h-full w-px flex-[1_0_0] max-desktop:h-px max-desktop:w-full in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:self-stretch max-tablet:order-0 max-tablet:h-auto!">
                <div data-framer-name="Variant 1" className="relative flex h-full w-full flex-col items-start justify-end gap-6 overflow-visible rounded-[12px] p-[var(--hi-padding,24px)] [--hi-hoz:0] [--hi-padding:16px] tablet:[--hi-padding:20px] tablet:[--hi-title:28px] desktop:[--hi-hoz:1] desktop:[--hi-padding:24px] desktop:[--hi-title:32px]">
                  <div className="absolute top-0 left-0 z-0 size-full flex-none overflow-clip opacity-[var(--hi-hoz,1)]" style={{ background: "linear-gradient(270deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 100%)" }} />
                  <div className="absolute top-0 left-0 z-0 size-full flex-none overflow-clip opacity-[calc(1-var(--hi-hoz,1))]" style={{ background: "linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0) 100%)" }} />
                  <p className="relative flex-none font-poly text-[length:var(--hi-title,32px)] leading-[1.2em] font-light whitespace-pre text-white wght-500">iMessage</p>
                  <div className="relative flex h-px w-full flex-[1_0_0] flex-col items-start justify-start gap-8 overflow-auto p-0 in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:basis-auto! in-data-[card-fit=natural]:overflow-visible! max-tablet:h-auto! max-tablet:basis-auto! max-tablet:overflow-visible!">
                    <p className="relative w-full flex-none font-poly text-[18px] leading-[1.3em] font-light break-words whitespace-pre-wrap text-white/75 wght-450">
                      Send, receive, and take action inside iMessage conversations,
                      {" "}
                      <br />
                      with direct messages, group chats, rich media, location sharing, mini apps,
                      {" "}
                      <br />
                      SMS/RCS fallback, and production-grade infrastructure built for AI agents.
                    </p>
                    <div className="relative h-auto w-full flex-none">
                      <div className="relative h-full w-full" style={{ "--cb-plain": "#eeeeee", "--cb-comment": "#666666", "--cb-keyword": "#00BBFF", "--cb-definition": "#ffcc66", "--cb-punctuation": "#999999", "--cb-property": "#77dddd", "--cb-tag": "#00BBFF", "--cb-static": "#ff8866", "--cb-string": "#bb88ff", colorScheme: "dark" }}>
                        <div className="h-full overflow-hidden" style={{ borderRadius: "15px", backgroundColor: "rgba(0, 0, 0, 0)" }}>
                          <div className="h-full overflow-auto text-[var(--cb-plain)]">
                            <pre className="m-0 min-h-full w-max whitespace-pre [font-variant-ligatures:none] [tab-size:4]" aria-label="Code Editor for example.ts" style={{ padding: "0px", fontFamily: "\"Azeret Mono\", \"Azeret Mono Placeholder\", monospace", fontSize: "12px", lineHeight: "1.5em", letterSpacing: "0em", fontWeight: "400", fontStyle: "normal" }}>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-keyword)]">const</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">spectrum</span>
                                {" "}
                                =
                                {" "}
                                <span className="text-[var(--cb-definition)]">Spectrum</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-plain)]">providers</span>
                                <span className="text-[var(--cb-punctuation)]">:</span>
                                {" "}
                                <span className="text-[var(--cb-punctuation)]">[</span>
                                <span className="text-[var(--cb-punctuation)]">...</span>
                                <span className="text-[var(--cb-punctuation)]">]</span>
                                <span className="text-[var(--cb-punctuation)]">,</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">config</span>
                                <span className="text-[var(--cb-punctuation)]">:</span>
                                {" "}
                                <span className="text-[var(--cb-punctuation)]">{"{"}</span>
                                <span className="text-[var(--cb-punctuation)]">...</span>
                                <span className="text-[var(--cb-punctuation)]">{"}"}</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-keyword)]">const</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">agent</span>
                                {" "}
                                =
                                {" "}
                                <span className="text-[var(--cb-keyword)]">new</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">Agent</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <br />
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-comment)]">{"// Handle incoming messages by type"}</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-plain)]">spectrum</span>
                                .
                                <span className="text-[var(--cb-property)]">onMessage</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-keyword)]">async</span>
                                {" "}
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-punctuation)]">{"{"}</span>
                                {" "}
                                <span className="text-[var(--cb-property)]">space</span>
                                <span className="text-[var(--cb-punctuation)]">,</span>
                                {" "}
                                <span className="text-[var(--cb-property)]">message</span>
                                {" "}
                                <span className="text-[var(--cb-punctuation)]">{"}"}</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                                {" "}
                                <span className="text-[var(--cb-punctuation)]">{"=>"}</span>
                                {" "}
                                <span className="text-[var(--cb-punctuation)]">{"{"}</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                {"  "}
                                <span className="text-[var(--cb-keyword)]">switch</span>
                                {" "}
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-plain)]">message</span>
                                .
                                <span className="text-[var(--cb-property)]">type</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                                {" "}
                                <span className="text-[var(--cb-punctuation)]">{"{"}</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                {"    "}
                                <span className="text-[var(--cb-keyword)]">case</span>
                                {" "}
                                <span className="text-[var(--cb-string)]">{"\"text\""}</span>
                                <span className="text-[var(--cb-punctuation)]">:</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                {"      "}
                                <span className="text-[var(--cb-keyword)]">const</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">response</span>
                                {" "}
                                =
                                {" "}
                                <span className="text-[var(--cb-keyword)]">await</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">agent</span>
                                .
                                <span className="text-[var(--cb-property)]">generate</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-plain)]">message</span>
                                .
                                <span className="text-[var(--cb-property)]">content</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                {"      "}
                                <span className="text-[var(--cb-keyword)]">await</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">space</span>
                                .
                                <span className="text-[var(--cb-property)]">send</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-string)]">{"\"Hello World\""}</span>
                                <span className="text-[var(--cb-punctuation)]">,</span>
                                {" "}
                                <span className="text-[var(--cb-definition)]">attachment</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-punctuation)]">...</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                {"      "}
                                <span className="text-[var(--cb-keyword)]">await</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">space</span>
                                .
                                <span className="text-[var(--cb-property)]">send</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-plain)]">response</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                {"    "}
                                <span className="text-[var(--cb-keyword)]">case</span>
                                {" "}
                                <span className="text-[var(--cb-string)]">{"\"attachment\""}</span>
                                <span className="text-[var(--cb-punctuation)]">:</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                {"      "}
                                <span className="text-[var(--cb-keyword)]">await</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">message</span>
                                .
                                <span className="text-[var(--cb-property)]">react</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-string)]">{"\"like\""}</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                {"  "}
                                <span className="text-[var(--cb-punctuation)]">{"}"}</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-punctuation)]">{"}"}</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <br />
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-comment)]">{"// Auto-select the best available channel for delivery"}</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-keyword)]">await</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">spectrum</span>
                                .
                                <span className="text-[var(--cb-property)]">send</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-string)]">{"\"+123456789\""}</span>
                                <span className="text-[var(--cb-punctuation)]">,</span>
                                {" "}
                                <span className="text-[var(--cb-definition)]">sticker</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-punctuation)]">...</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <br />
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-comment)]">{"// Explicitly route through iMessage with Telegram as fallback"}</span>
                              </code>
                              <code className="block pr-0.5 pl-1 [font:inherit]">
                                <span className="text-[var(--cb-keyword)]">await</span>
                                {" "}
                                <span className="text-[var(--cb-plain)]">spectrum</span>
                                .
                                <span className="text-[var(--cb-property)]">send</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-string)]">{"\"+123456789\""}</span>
                                <span className="text-[var(--cb-punctuation)]">,</span>
                                {" "}
                                <span className="text-[var(--cb-definition)]">imessage</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                                .
                                <span className="text-[var(--cb-property)]">fallback</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-definition)]">telegram</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                                <span className="text-[var(--cb-punctuation)]">,</span>
                                {" "}
                                <span className="text-[var(--cb-definition)]">poll</span>
                                <span className="text-[var(--cb-punctuation)]">(</span>
                                <span className="text-[var(--cb-punctuation)]">{"{"}</span>
                                <span className="text-[var(--cb-punctuation)]">...</span>
                                <span className="text-[var(--cb-punctuation)]">{"}"}</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                                <span className="text-[var(--cb-punctuation)]">)</span>
                              </code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative flex h-min w-min flex-none flex-row items-start justify-start gap-2 overflow-visible p-0">
                    <div className="relative flex h-min w-min flex-none flex-row items-center justify-center gap-1 overflow-visible rounded-[60px] bg-white/20 py-1 pr-4 pl-3.5">
                      <div className="relative aspect-square w-[26px] flex-none" style={{ opacity: "1", transform: "scale(1.3)" }}>
                        <button type="button" aria-label="Copy" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255, 255, 255, 0)", border: "1.5px solid rgba(255, 255, 255, 0)", borderRadius: "28px", padding: "4px", cursor: "pointer", transition: "background 0.2s ease", outline: "none", width: "100%", height: "100%" }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(255, 255, 255)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: "0" }} aria-hidden="true">
                            <rect x="9" y="9" width="13" height="13" rx="2" />
                            <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <a data-framer-name="Variant 2" className="group/be relative flex flex-row items-center justify-center cursor-pointer no-underline overflow-visible [:where(&)]:w-min [:where(&)]:h-min rounded-[calc(40px*var(--be-radius-k))] supports-[corner-shape:superellipse(2)]:rounded-[40px] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--be-border)] after:[corner-shape:inherit]" style={{ "--be-border": "1.5px solid rgba(255, 255, 255, 0.62)", "--be-radius-k": "0.945", background: "rgba(255, 255, 255, 0.05)", padding: "8px", cornerShape: "superellipse(1.1)", gap: "0px", boxShadow: "inset 0px 0px 5px 2px rgba(255, 255, 255, 0.5)" }} href="/platform/imessage">
                      <span className="relative flex h-5 w-min flex-none flex-col items-center justify-center gap-2.5 overflow-clip" style={{ padding: "6px" }}>
                        <span className="relative flex-none whitespace-pre font-inter font-medium leading-[1.2em] tracking-normal" style={{ fontSize: "14px", color: "rgb(255, 255, 255)", textShadow: "0px 0px 4px rgba(128, 128, 128, 0.25)" }}>Learn more</span>
                      </span>
                      <svg aria-hidden="true" role="presentation" viewBox="0 0 24 24" className="relative block aspect-square h-auto flex-none" fill="none" stroke="rgb(255, 255, 255)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1px", opacity: "0" }}>
                        <path d="M 0 0 L 5.5 5.25 L 0 10.5" transform="translate(13.75 6.75)" />
                        <path d="M 14.25 0 L 0 0" transform="translate(4.75 12)" />
                      </svg>
                    </a>
                    <button type="button" data-framer-name="Variant 2" className="group/be relative flex flex-row items-center justify-center cursor-pointer no-underline overflow-visible [:where(&)]:w-min [:where(&)]:h-min rounded-[calc(40px*var(--be-radius-k))] supports-[corner-shape:superellipse(2)]:rounded-[40px] after:pointer-events-none after:absolute after:inset-0 after:box-border after:rounded-[inherit] after:content-[''] after:[border:var(--be-border)] after:[corner-shape:inherit] border-0 font-[inherit]" style={{ "--be-border": "1.5px solid rgba(255, 255, 255, 0.62)", "--be-radius-k": "0.945", background: "rgb(255, 255, 255)", padding: "8px", cornerShape: "superellipse(1.1)", gap: "0px", boxShadow: "inset 0px 0px 5px 2px rgba(255, 255, 255, 0.5)" }}>
                      <span className="relative flex h-5 w-min flex-none flex-col items-center justify-center gap-2.5 overflow-clip" style={{ padding: "6px" }}>
                        <span className="relative flex-none whitespace-pre font-inter font-medium leading-[1.2em] tracking-normal" style={{ fontSize: "14px", color: "rgb(0, 0, 0)", textShadow: "0px 0px 4px rgba(128, 128, 128, 0.25)" }}>Run</span>
                      </span>
                      <svg aria-hidden="true" role="presentation" viewBox="0 0 24 24" className="relative block aspect-square h-auto flex-none" fill="none" stroke="rgb(0, 0, 0)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1px", opacity: "0" }}>
                        <path d="M 0 0 L 5.5 5.25 L 0 10.5" transform="translate(13.75 6.75)" />
                        <path d="M 14.25 0 L 0 0" transform="translate(4.75 12)" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="relative flex h-full w-px min-w-[680px] flex-[1_0_0] flex-col in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:self-stretch max-tablet:h-auto! items-center justify-center gap-0 overflow-clip p-0 max-desktop:h-px max-desktop:w-full tablet:max-desktop:min-w-[680px] max-tablet:order-1 max-tablet:min-w-0 max-tablet:flex-[0.8_0_0] max-tablet:content-start max-tablet:items-start">
                <div data-framer-name="Frame 2147224583" className="relative flex h-min w-full flex-none flex-row items-center justify-start gap-2.5 overflow-visible p-4">
                  <p className="relative flex-none font-poly text-[20px] leading-[1.2em] font-light whitespace-pre text-white/50 wght-500 max-tablet:text-[18px]">
                    <span className="text-white">{"Native iMessage APIs "}</span>
                    <br />
                    for Apple-Level rich experiences
                  </p>
                </div>
                <div data-framer-name="Frame 2147224581" className="relative grid h-px w-full min-w-[680px] flex-[1_0_0] in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:basis-auto! max-tablet:h-auto! max-tablet:flex-none! auto-rows-[minmax(0,1fr)] grid-cols-[repeat(2,minmax(180px,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] justify-center gap-2.5 overflow-hidden rounded-[12px] p-4 will-change-transform max-desktop:flex max-desktop:flex-row max-desktop:items-start max-desktop:justify-start max-desktop:overflow-x-auto max-tablet:min-w-0">
                  <div data-framer-name="Frame 2147224525" className="relative flex h-full w-full flex-none flex-col items-start justify-start gap-2.5 self-start justify-self-start overflow-visible rounded-[8px] bg-[#ffffff0d] p-1 tablet:max-desktop:w-px tablet:max-desktop:min-w-[240px] tablet:max-desktop:flex-[1_0_0] tablet:max-desktop:self-auto max-tablet:w-[240px] max-tablet:max-w-[240px] max-tablet:self-auto" data-inview="rise">
                    <div className="relative flex h-px w-full flex-[1_0_0] flex-col items-start justify-between overflow-visible p-2 in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:basis-auto! in-data-[card-fit=natural]:gap-6 max-tablet:h-auto! max-tablet:basis-auto! max-tablet:gap-6">
                      <div className="relative min-h-0 flex-[0_1_auto] h-20 w-[156px]">
                        <img alt="" loading="lazy" width="1494" height="505" decoding="async" className="absolute inset-0 block size-full object-contain" style={{ color: "transparent" }} src="/framer/images/vnOsPtP6pbdFuK0Don1UHolOXE.webp" />
                      </div>
                      <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2 overflow-visible p-0">
                        <p className="relative w-full flex-none font-poly text-[16px] leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white wght-500">{"Send & receive messages, "}</p>
                        <p className="relative w-[306px] flex-none font-poly leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white/50 wght-400 text-[13px]">
                          <span className="text-[14px]">{"supporting markdown "}</span>
                          <br />
                          <span className="text-[14px]">and bubble / message effects.</span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div data-framer-name="Frame 2147224526" className="relative flex h-full w-full flex-none flex-col items-start justify-start gap-2.5 self-start justify-self-start overflow-visible rounded-[8px] bg-[#ffffff0d] p-1 tablet:max-desktop:w-px tablet:max-desktop:min-w-[240px] tablet:max-desktop:flex-[1_0_0] tablet:max-desktop:self-auto max-tablet:w-[240px] max-tablet:max-w-[240px] max-tablet:self-auto" data-inview="rise">
                    <div className="relative flex h-px w-full flex-[1_0_0] flex-col items-start justify-between overflow-visible p-2 in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:basis-auto! in-data-[card-fit=natural]:gap-6 max-tablet:h-auto! max-tablet:basis-auto! max-tablet:gap-6">
                      <div className="relative min-h-0 flex-[0_1_auto] aspect-[1.725] w-[138px]">
                        <img alt="" loading="lazy" width="552" height="320" decoding="async" className="absolute inset-0 block size-full object-contain" style={{ color: "transparent" }} src="/framer/images/9KQOem4CQ9j2ChoSEEVvsaspRn4.webp" />
                      </div>
                      <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2 overflow-visible p-0">
                        <p className="relative w-full flex-none font-poly text-[16px] leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white wght-500">Share attachments seamlessly</p>
                        <p className="relative w-[306px] flex-none font-poly leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white/50 wght-400 text-[13px]">
                          <span className="text-[14px]">{"including files, media, "}</span>
                          <br />
                          <span className="text-[14px]">and stacked images.</span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div data-framer-name="Frame 2147224527" className="relative flex h-full w-full flex-none flex-col items-start justify-start gap-2.5 self-start justify-self-start overflow-visible rounded-[8px] bg-[#ffffff0d] p-1 tablet:max-desktop:w-px tablet:max-desktop:min-w-[240px] tablet:max-desktop:flex-[1_0_0] tablet:max-desktop:self-auto max-tablet:w-[240px] max-tablet:max-w-[240px] max-tablet:self-auto" data-inview="rise">
                    <div className="relative flex h-px w-full flex-[1_0_0] flex-col items-start justify-between overflow-visible p-2 in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:basis-auto! in-data-[card-fit=natural]:gap-6 max-tablet:h-auto! max-tablet:basis-auto! max-tablet:gap-6">
                      <div className="relative min-h-0 flex-[0_1_auto] aspect-[1.725] h-20">
                        <img alt="" loading="lazy" width="356" height="240" decoding="async" className="absolute inset-0 block size-full object-cover" style={{ color: "transparent" }} src="/framer/images/uAQhzCBHNjgKAZ5mobTVlHnrh4M.webp" />
                      </div>
                      <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2 overflow-visible p-0">
                        <p className="relative w-full flex-none font-poly text-[16px] leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white wght-500">{"Accept location sharing "}</p>
                        <p className="relative w-[306px] flex-none font-poly leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white/50 wght-400 text-[13px]">
                          <span className="text-[14px]">{"subscribe to real-time "}</span>
                          <br />
                          <span className="text-[14px]">live users’ location updates.</span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div data-framer-name="Frame 2147224528" className="relative flex h-full w-full flex-none flex-col items-start justify-start gap-2.5 self-start justify-self-start overflow-visible rounded-[8px] bg-[#ffffff0d] p-1 tablet:max-desktop:w-px tablet:max-desktop:min-w-[240px] tablet:max-desktop:flex-[1_0_0] tablet:max-desktop:self-auto max-tablet:w-[240px] max-tablet:max-w-[240px] max-tablet:self-auto" data-inview="rise">
                    <div className="relative flex h-px w-full flex-[1_0_0] flex-col items-start justify-between overflow-visible p-2 in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:basis-auto! in-data-[card-fit=natural]:gap-6 max-tablet:h-auto! max-tablet:basis-auto! max-tablet:gap-6">
                      <div className="relative min-h-0 flex-[0_1_auto] h-20 w-40 drop-shadow-[0_4px_9px_#00000040]">
                        <img alt="" loading="lazy" width="1696" height="792" decoding="async" className="absolute inset-0 block size-full object-contain" style={{ color: "transparent" }} src="/framer/images/IMvfxyuZMXHwiUectOfts7B1dUs.webp" />
                      </div>
                      <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2 overflow-visible p-0">
                        <p className="relative w-full flex-none font-poly text-[16px] leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white wght-500">
                          {"Build and deliver "}
                          <br />
                          generative iMessage mini apps
                          {" "}
                        </p>
                        <p className="relative w-[306px] flex-none font-poly leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white/50 wght-400 text-[14px]">directly within the conversation.</p>
                      </div>
                    </div>
                  </div>
                  <div data-framer-name="Frame 2147224529" className="relative flex h-full w-full flex-none flex-col items-start justify-start gap-2.5 self-start justify-self-start overflow-visible rounded-[8px] bg-[#ffffff0d] p-1 tablet:max-desktop:w-px tablet:max-desktop:min-w-[240px] tablet:max-desktop:flex-[1_0_0] tablet:max-desktop:self-auto max-tablet:w-[240px] max-tablet:max-w-[240px] max-tablet:self-auto" data-inview="rise">
                    <div className="relative flex h-px w-full flex-[1_0_0] flex-col items-start justify-between overflow-visible p-2 in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:basis-auto! in-data-[card-fit=natural]:gap-6 max-tablet:h-auto! max-tablet:basis-auto! max-tablet:gap-6">
                      <div className="relative min-h-0 flex-[0_1_auto] h-20 w-[200px] drop-shadow-[0_4px_9px_#00000040]">
                        <img alt="" loading="lazy" width="1999" height="333" decoding="async" className="absolute inset-0 block size-full object-contain" style={{ color: "transparent" }} src="/framer/images/UzJX7DKXyT0Q7UEPznQuw5m8zI.webp" />
                      </div>
                      <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2 overflow-visible p-0">
                        <p className="relative w-full flex-none font-poly text-[16px] leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white wght-500">
                          {"Customize identity with "}
                          <br />
                          profile names and photos,
                          {" "}
                        </p>
                        <p className="relative w-[306px] flex-none font-poly leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white/50 wght-400 text-[14px]">automatically synced with users.</p>
                      </div>
                    </div>
                  </div>
                  <div data-framer-name="Frame 2147224530" className="relative flex h-full w-full flex-none flex-col items-start justify-start gap-2.5 self-start justify-self-start overflow-visible rounded-[8px] bg-[#ffffff0d] p-1 tablet:max-desktop:w-px tablet:max-desktop:min-w-[240px] tablet:max-desktop:flex-[1_0_0] tablet:max-desktop:self-auto max-tablet:w-[240px] max-tablet:max-w-[240px] max-tablet:self-auto" data-inview="rise">
                    <div className="relative flex h-px w-full flex-[1_0_0] flex-col items-start justify-between overflow-visible p-2 in-data-[card-fit=natural]:h-auto! in-data-[card-fit=natural]:basis-auto! in-data-[card-fit=natural]:gap-6 max-tablet:h-auto! max-tablet:basis-auto! max-tablet:gap-6">
                      <div className="relative min-h-0 flex-[0_1_auto] h-20 w-[138px]">
                        <img alt="" loading="lazy" width="1839" height="826" decoding="async" className="absolute inset-0 block size-full object-contain" style={{ color: "transparent" }} src="/framer/images/U0hOcxqUrS6VkaO7jmIgyNqAeI4.webp" />
                      </div>
                      <div className="relative flex h-min w-full flex-none flex-col items-start justify-start gap-2 overflow-visible p-0">
                        <p className="relative w-full flex-none font-poly text-[16px] leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white wght-500">{"Create and manage group chats "}</p>
                        <p className="relative w-[306px] flex-none font-poly leading-[1.2] font-light tracking-[-0.01em] break-words whitespace-pre-wrap text-white/50 wght-400 text-[13px]">
                          <span className="text-[14px]">{"including names, avatars, "}</span>
                          <br />
                          <span className="text-[14px]">and participant control.</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-[50vh] w-[400px] flex-none overflow-clip bg-[#9ef] opacity-0 in-data-[card-fit=natural]:hidden max-tablet:hidden" />
        </div>
      </div>
    </div>
  );
}
