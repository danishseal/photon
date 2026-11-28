/* eslint-disable @next/next/no-img-element */
import { CardCycle } from "@/components/CardCycle";
import { AdaptiveIMessage, AdaptiveTelegram, AdaptiveWhatsApp } from "./cards/AdaptiveStates";
import { ScaleFocus, ScaleGrid } from "./cards/ScaleStates";

export function Infrastructure() {
  return (
    <div className="relative mx-auto flex h-min w-full max-w-[1440px] flex-none flex-row items-start content-start justify-center gap-[10px] max-tablet:h-[2160px] max-tablet:flex-col max-tablet:justify-start">
      <div id="feature" className="absolute inset-[1200px_0_0] z-1 flex-none overflow-clip bg-ink opacity-0 max-tablet:hidden" />
      <div id="infrastructure" className="sticky top-[40px] z-1 flex h-min w-[1px] max-w-[1440px] flex-[1_0_0px] flex-col items-center content-center justify-start gap-[48px] p-[96px_32px] max-tablet:relative max-tablet:top-[unset] max-tablet:w-full max-tablet:flex-none max-tablet:p-[96px_16px_32px]">
        <div className="relative flex h-min w-full flex-none flex-col items-center content-center justify-start gap-[16px]">
          <h2 id="dforp-1" className="relative flex-none whitespace-pre text-center font-poly text-[40px] font-light leading-[105%] tracking-[-0.02em] text-ink wght-600 max-tablet:w-full max-tablet:whitespace-pre-wrap max-tablet:text-[32px] max-tablet:[overflow-wrap:break-word] max-tablet:[word-break:break-word]">
            {"First-class "}
            <br className="tablet:hidden" />
            for the agent era.
          </h2>
          <h3 className="relative h-auto w-[1136px] flex-none whitespace-pre-wrap text-center font-poly text-[24px] font-light leading-[120%] text-ink-50 wght-450 [overflow-wrap:break-word] [word-break:break-word] max-tablet:hidden">
            {"Photon delivers reliable, low-latency agent execution and "}
            <br />
            messaging infrastructure. built to scale with real user demand.
          </h3>
          <p className="relative hidden h-auto w-full flex-none whitespace-pre-wrap text-center font-poly text-[16px] font-light leading-[120%] text-[rgb(170,170,170)] wght-450 [overflow-wrap:break-word] [word-break:break-word] max-tablet:block">
            {"Photon delivers reliable, low-latency agent execution and messaging infrastructure. "}
            <br />
            built to scale with real user demand.
          </p>
        </div>
        <div className="absolute top-0 left-1/2 z-1 flex h-min w-min flex-none flex-col items-start content-start justify-start gap-[48px] tablet:hidden" style={{ transform: "translateX(-50%) scale(0.7)" }}>
          <div className="relative flex h-min w-[512px] flex-none flex-col items-start content-start justify-start gap-[16px]">
            <div className="relative h-[384px] w-full flex-none overflow-hidden rounded-[16px] gap-[10px]" data-inview-bars="">
              <div className="pointer-events-none absolute inset-0 isolate overflow-hidden will-change-transform" role="img" aria-label="Purple bubble visual background">
                <img src="/assets/glass-gradient-landscape.svg" alt="" draggable={false} decoding="async" className="absolute inset-0 block size-full select-none object-fill" />
                <div className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: "rgb(130.67 77.38 255)" }} />
              </div>
              <div className="absolute top-[53%] left-1/2 flex h-min w-[448px] flex-none -translate-x-1/2 -translate-y-1/2 flex-col items-start content-start justify-start gap-[36px]">
                <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[8px]">
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] overflow-clip rounded-[8px] bg-[#ffffff40]">
                    <div className="relative h-[8px] w-[1px] flex-[.1_0_0px] overflow-clip rounded-[10px] bg-white" data-inview="bar" />
                  </div>
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[8px]">
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] leading-[1.2em] text-white font-semibold">Photon</p>
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] font-medium leading-[1.2em] text-white">{"<1s"}</p>
                  </div>
                </div>
                <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[8px]">
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] overflow-clip rounded-[8px] bg-[#ffffff40]">
                    <div className="relative h-[8px] w-[1px] flex-[.4_0_0px] overflow-clip rounded-[10px] bg-white" data-inview="bar" />
                  </div>
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[8px]">
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] leading-[1.2em] text-white font-normal opacity-50">Edge-first Provider</p>
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] font-medium leading-[1.2em] text-white text-right">~500ms – 1.5s</p>
                  </div>
                </div>
                <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[8px]">
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] overflow-clip rounded-[8px] bg-[#ffffff40]">
                    <div className="relative h-[8px] w-[1px] flex-[.8_0_0px] overflow-clip rounded-[10px] bg-white" data-inview="bar" />
                  </div>
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[8px]">
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] leading-[1.2em] text-white font-normal opacity-50">CPaaS Avg.</p>
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] font-medium leading-[1.2em] text-white text-right">~1500 – 2500ms</p>
                  </div>
                </div>
              </div>
              <p className="absolute top-[27px] left-[32px] flex-none whitespace-pre font-azeret-static text-[14px] font-medium leading-[1.2em] text-white">{"//E2E Latency"}</p>
            </div>
            <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] p-[0_8px]">
              <div className="relative h-auto w-[496px] flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
                <p className="font-poly font-light leading-[130%] text-ink-50 text-[18px] wght-400">
                  <span className="text-ink wght-500">Low latency, high reliability.</span>
                  <span className="text-ink wght-450">{" "}</span>
                  <span className="text-[26px] leading-[130%]">
                    {"Photon is built to power real-world agents at scale - delivering fast, reliable messages in under 1 second on Photon's edge network with a 99.95% uptime SLA."}
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-auto w-auto flex-none">
            <div className="relative flex h-min flex-row place-content-center items-center gap-[10px] w-[512px]">
              <div className="relative flex h-min w-[1px] flex-[1_0_0px] flex-col items-start content-start justify-start gap-[16px]">
                <div className="relative h-[384px] w-full flex-none gap-[10px] overflow-hidden rounded-[16px]">
                  <div className="pointer-events-none absolute inset-0 isolate overflow-hidden will-change-transform" aria-hidden="true">
                    <img src="/assets/glass-gradient-landscape.svg" alt="" draggable={false} decoding="async" className="absolute inset-0 block size-full select-none object-fill" />
                    <div className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: "rgb(77.38 255 246.12)" }} />
                  </div>
                  <CardCycle states={[<AdaptiveIMessage key="imessage" />, <AdaptiveTelegram key="telegram" />, <AdaptiveWhatsApp key="whatsapp" />]} />
                </div>
                <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] p-[0_8px]">
                  <div className="relative h-auto w-[1px] flex-[1_0_0px] whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
                    <p className="font-poly leading-[130%] font-light text-ink-50 wght-400 text-[25px]">
                      <span className="text-ink wght-550">Adaptive content rendering</span>
                      <span className="text-ink">{". "}</span>
                      Photon adapts message structure, formatting, and interaction patterns to match native platform constraints. Ensuring conversations feel natural and responsive everywhere.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative flex h-min w-[512px] flex-none flex-col items-start content-start justify-start gap-[16px]">
            <div className="relative h-[384px] w-full flex-none overflow-hidden rounded-[16px] flex flex-row items-start content-start justify-start gap-[10px]">
              <div className="pointer-events-none absolute inset-0 isolate overflow-hidden will-change-transform" role="img" aria-label="Blue bubble visual background">
                <img src="/assets/glass-gradient-landscape.svg" alt="" draggable={false} decoding="async" className="absolute inset-0 block size-full select-none object-fill" />
                <div className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: "rgb(77.38 127.71 255)" }} />
              </div>
              <CardCycle states={[<ScaleFocus key="focus" />, <ScaleGrid key="grid" />]} sequence={[0, 1, 1]} />
            </div>
            <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] p-[0_8px]">
              <div className="relative h-auto w-[496px] flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
                <p className="font-poly font-light leading-[130%] text-ink-50 text-[26px] wght-400">
                  <span className="text-ink wght-550">Scale from first user to millions.</span>
                  <span className="text-ink">{" "}</span>
                  Photon handles scaling transparently, supporting growth from early experimentation to high-volume production deployments without requiring architectural changes.
                </p>
              </div>
            </div>
          </div>
          <div className="relative flex h-min w-[512px] flex-none flex-col items-start content-start justify-start gap-[16px]">
            <div className="relative h-[384px] w-full flex-none overflow-hidden rounded-[16px] gap-[10px]">
              <div className="pointer-events-none absolute inset-0 isolate overflow-hidden will-change-transform" role="img" aria-label="Green bubble visual background">
                <img src="/assets/glass-gradient-landscape.svg" alt="" draggable={false} decoding="async" className="absolute inset-0 block size-full select-none object-fill" />
                <div className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: "rgb(77.38 255 186.91)" }} />
              </div>
              <div className="absolute top-1/2 left-1/2 aspect-[1.58559] h-auto w-[352px] flex-none -translate-x-1/2 -translate-y-1/2 overflow-clip blur-[10px]">
                <img alt="" loading="lazy" decoding="async" className="object-contain object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/hTqmgoXIOlcbN6Aw4Gmp7z1evY.webp" />
              </div>
              <div className="absolute top-1/2 left-1/2 aspect-[1.58559] h-auto w-[352px] flex-none -translate-x-1/2 -translate-y-1/2 overflow-clip">
                <img alt="" loading="lazy" decoding="async" className="object-contain object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/hTqmgoXIOlcbN6Aw4Gmp7z1evY.webp" />
              </div>
            </div>
            <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] p-[0_8px]">
              <div className="relative h-auto w-[496px] flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
                <p className="font-poly font-light leading-[130%] text-ink-50 text-[26px] wght-400">
                  <span className="text-ink wght-550">Built-in observability and control.</span>
                  <span className="text-ink">{" "}</span>
                  Photon provides detailed audit logs, message histories, and human-in-the-loop controls — enabling teams to monitor behavior, improve conversation, and operate Agent systems with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative grid h-min w-[1136px] flex-none auto-rows-[minmax(0,1fr)] grid-cols-[repeat(2,minmax(50px,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] justify-center gap-[32px_20px] tablet:max-desktop:w-full tablet:max-desktop:grid-cols-[repeat(1,minmax(50px,1fr))] max-tablet:hidden">
          <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[16px] place-self-start">
            <div className="relative h-[384px] w-full flex-none overflow-hidden rounded-[16px] gap-[10px]" data-inview-bars="">
              <div className="pointer-events-none absolute inset-0 isolate overflow-hidden will-change-transform" role="img" aria-label="Purple bubble visual background">
                <img src="/assets/glass-gradient-landscape.svg" alt="" draggable={false} decoding="async" className="absolute inset-0 block size-full select-none object-fill" />
                <div className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: "rgb(130.67 77.38 255)" }} />
              </div>
              <div className="absolute top-[53%] left-1/2 flex h-min w-[448px] flex-none -translate-x-1/2 -translate-y-1/2 flex-col items-start content-start justify-start gap-[36px]">
                <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[8px]">
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] overflow-clip rounded-[8px] bg-[#ffffff40]">
                    <div className="relative h-[8px] w-[1px] flex-[.1_0_0px] overflow-clip rounded-[10px] bg-white" data-inview="bar" />
                  </div>
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[8px]">
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] leading-[1.2em] text-white font-semibold">Photon</p>
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] font-medium leading-[1.2em] text-white">{"<1s"}</p>
                  </div>
                </div>
                <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[8px]">
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] overflow-clip rounded-[8px] bg-[#ffffff40]">
                    <div className="relative h-[8px] w-[1px] flex-[.4_0_0px] overflow-clip rounded-[10px] bg-white" data-inview="bar" />
                  </div>
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[8px]">
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] leading-[1.2em] text-white font-normal opacity-50">Edge-first Provider</p>
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] font-medium leading-[1.2em] text-white text-right">~500ms – 1.5s</p>
                  </div>
                </div>
                <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[8px]">
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] overflow-clip rounded-[8px] bg-[#ffffff40]">
                    <div className="relative h-[8px] w-[1px] flex-[.8_0_0px] overflow-clip rounded-[10px] bg-white" data-inview="bar" />
                  </div>
                  <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[8px]">
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] leading-[1.2em] text-white font-normal opacity-50">CPaaS Avg.</p>
                    <p className="relative flex-none whitespace-pre font-inter text-[14px] font-medium leading-[1.2em] text-white text-right">~1500 – 2500ms</p>
                  </div>
                </div>
              </div>
              <p className="absolute top-[27px] left-[32px] flex-none whitespace-pre font-azeret-static text-[14px] font-medium leading-[1.2em] text-white">{"//E2E Latency"}</p>
            </div>
            <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] p-[0_8px]">
              <div className="relative h-auto w-[1px] flex-[1_0_0px] whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
                <p className="font-poly font-light leading-[130%] text-ink-50 text-[18px] wght-450">
                  <span className="text-ink wght-500">Low latency, high reliability.</span>
                  <span className="text-ink">{" "}</span>
                  {"Photon is built to power real-world agents at scale - delivering fast, reliable messages in under 1 second on Photon's edge network with a 99.95% uptime SLA."}
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-auto w-full flex-none place-self-start">
            <div className="relative flex h-min flex-row place-content-center items-center gap-[10px] w-full">
              <div className="relative flex h-min w-[1px] flex-[1_0_0px] flex-col items-start content-start justify-start gap-[16px]">
                <div className="relative h-[384px] w-full flex-none gap-[10px] overflow-hidden rounded-[16px]">
                  <div className="pointer-events-none absolute inset-0 isolate overflow-hidden will-change-transform" aria-hidden="true">
                    <img src="/assets/glass-gradient-landscape.svg" alt="" draggable={false} decoding="async" className="absolute inset-0 block size-full select-none object-fill" />
                    <div className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: "rgb(77.38 255 246.12)" }} />
                  </div>
                  <CardCycle states={[<AdaptiveIMessage key="imessage" />, <AdaptiveTelegram key="telegram" />, <AdaptiveWhatsApp key="whatsapp" />]} />
                </div>
                <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] p-[0_8px]">
                  <div className="relative h-auto w-[1px] flex-[1_0_0px] whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
                    <p className="font-poly leading-[130%] font-light text-ink-50 wght-400 text-[18px]">
                      <span className="text-ink wght-550">Adaptive content rendering</span>
                      <span className="text-ink">{". "}</span>
                      Photon adapts message structure, formatting, and interaction patterns to match native platform constraints. Ensuring conversations feel natural and responsive everywhere.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[16px] place-self-start">
            <div className="relative h-[384px] w-full flex-none overflow-hidden rounded-[16px] flex flex-row items-start content-start justify-start gap-[10px]">
              <div className="pointer-events-none absolute inset-0 isolate overflow-hidden will-change-transform" role="img" aria-label="Blue bubble visual background">
                <img src="/assets/glass-gradient-landscape.svg" alt="" draggable={false} decoding="async" className="absolute inset-0 block size-full select-none object-fill" />
                <div className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: "rgb(77.38 127.71 255)" }} />
              </div>
              <CardCycle states={[<ScaleFocus key="focus" />, <ScaleGrid key="grid" />]} sequence={[0, 1, 1]} />
            </div>
            <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] p-[0_8px]">
              <div className="relative h-auto w-[1px] flex-[1_0_0px] whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
                <p className="font-poly font-light leading-[130%] text-ink-50 text-[18px] wght-450">
                  <span className="text-ink wght-500">Scale from first user to millions.</span>
                  <span className="text-ink">{" "}</span>
                  Photon handles scaling transparently, supporting growth from early experimentation to high-volume production deployments without requiring architectural changes.
                </p>
              </div>
            </div>
          </div>
          <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[16px] place-self-start">
            <div className="relative h-[384px] w-full flex-none overflow-hidden rounded-[16px] gap-[10px]">
              <div className="pointer-events-none absolute inset-0 isolate overflow-hidden will-change-transform" role="img" aria-label="Green bubble visual background">
                <img src="/assets/glass-gradient-landscape.svg" alt="" draggable={false} decoding="async" className="absolute inset-0 block size-full select-none object-fill" />
                <div className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: "rgb(77.38 255 186.91)" }} />
              </div>
              <div className="absolute top-1/2 left-1/2 aspect-[1.58559] h-auto w-[352px] flex-none -translate-x-1/2 -translate-y-1/2 overflow-clip blur-[10px]">
                <img alt="" loading="lazy" decoding="async" className="object-contain object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/hTqmgoXIOlcbN6Aw4Gmp7z1evY.webp" />
              </div>
              <div className="absolute top-1/2 left-1/2 aspect-[1.58559] h-auto w-[352px] flex-none -translate-x-1/2 -translate-y-1/2 overflow-clip">
                <img alt="" loading="lazy" decoding="async" className="object-contain object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/hTqmgoXIOlcbN6Aw4Gmp7z1evY.webp" />
              </div>
            </div>
            <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[10px] p-[0_8px]">
              <div className="relative h-auto w-[1px] flex-[1_0_0px] whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
                <p className="font-poly font-light leading-[130%] text-ink-50 text-[18px] wght-450">
                  <span className="text-ink wght-500">Built-in observability and control</span>
                  <span className="text-ink">{". "}</span>
                  Photon provides detailed audit logs, message histories, and human-in-the-loop controls — enabling teams to monitor behavior, improve conversation, and operate Agent systems with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
