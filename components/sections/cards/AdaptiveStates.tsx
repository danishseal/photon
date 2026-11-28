// Visual states shown in turn by <CardCycle> inside the Infrastructure section.
import { Svg13, Svg14, Svg15, Svg16 } from "../svgs";

export function AdaptiveIMessage() {
  return (
    <div className="absolute inset-0 gap-[10px]">
      <div className="absolute top-[24px] left-1/2 h-auto w-[90%] flex-none -translate-x-1/2 whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
        <p className="font-azeret-static text-[14px] leading-[16px] font-medium text-white" style={{ opacity: "1", transform: "none" }}>{"//iMessage"}</p>
        <p className="font-azeret-static text-[14px] leading-[16px] font-medium mt-[8px] text-[rgba(0,0,0,0.15)]" style={{ opacity: "1", transform: "none" }}>
          {"imessage(space).sendPoll({\nquestion: \"Where should we eat?\",\noptions: [\"Sushi\", \"Hotpot\", \"Italian\"]\n})"}
        </p>
      </div>
      <div className="absolute bottom-[20px] left-[calc(50%-236px)] flex h-[236px] w-[472px] flex-none flex-col place-content-center items-center gap-[10px] rounded-[12px]">
        <div className="relative flex h-min w-[240px] flex-none flex-col items-start content-start justify-center gap-[24px] p-[0_4px]">
          <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[8px]">
            <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] p-[12px_24px] rounded-[26.4px] bg-white" style={{ opacity: "1", transform: "none" }}>
              <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium text-black">Sushi</p>
            </div>
            <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] p-[12px_24px] rounded-[130px] bg-[rgba(0,0,0,0.1)] backdrop-blur-[15px]" style={{ opacity: "1", transform: "none" }}>
              <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium text-white">Hotpot</p>
            </div>
            <div className="relative flex h-min w-full flex-none flex-row items-center content-center justify-start gap-[10px] p-[12px_24px] rounded-[130px] bg-[rgba(0,0,0,0.1)] backdrop-blur-[15px]" style={{ opacity: "1", transform: "none" }}>
              <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium text-white">Italian</p>
            </div>
            <div className="relative h-[43px] w-[211px] flex-none rounded-[26.58px] bg-white" style={{ opacity: "1", transform: "none" }}>
              <svg viewBox="0 0 210.702 52.007" overflow="visible" className="absolute top-0 left-0 h-[52px] w-[211px]" aria-hidden="true">
                <path d="M 21.499 0 C 9.626 0 0 9.626 0 21.499 C 0 30.048 4.991 37.43 12.217 40.894 C 12.236 40.903 12.246 40.923 12.241 40.943 C 12.238 40.96 12.244 40.977 12.258 40.988 C 13.616 42.032 14.175 43.818 13.65 45.451 L 12.851 47.941 C 12.12 50.217 11.755 51.355 12.332 51.833 C 12.339 51.838 12.346 51.844 12.353 51.849 C 12.941 52.313 13.977 51.717 16.048 50.525 L 28.616 43.291 C 28.868 43.146 28.994 43.073 29.133 43.035 C 29.135 43.035 29.137 43.034 29.139 43.034 C 29.278 42.997 29.424 42.997 29.715 42.997 L 189.204 42.997 C 201.077 42.997 210.702 33.372 210.702 21.499 C 210.702 9.626 201.077 0 189.204 0 Z" fill="rgb(255,255,255)" />
              </svg>
              <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium absolute! top-[12px] left-[20px] text-black">Where should we eat?</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdaptiveTelegram() {
  return (
    <div className="absolute inset-0 gap-[10px]">
      <div className="absolute top-[24px] left-1/2 h-auto w-[90%] flex-none -translate-x-1/2 whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
        <p className="font-azeret-static text-[14px] leading-[16px] font-medium text-white" style={{ opacity: "1", transform: "none" }}>{"//Telegram"}</p>
        <p className="font-azeret-static text-[14px] leading-[16px] font-medium mt-[8px] text-[rgba(0,0,0,0.15)]" style={{ opacity: "1", transform: "none" }}>
          {"telegram(space).sendMessage(\n  \"Deploy this build?\",\n  {\n    inlineKeyboard: [\n      [{ text: \"Approve\", callback: \"approve\" }],\n      [{ text: \"Reject\", callback: \"reject\" }]\n    ]\n  }"}
        </p>
      </div>
      <div className="absolute bottom-[20px] left-[calc(50%-236px)] flex h-[172px] w-[472px] flex-none flex-col place-content-center items-center gap-[10px] rounded-[12px]">
        <div className="relative flex h-min w-[222px] flex-none flex-col items-start content-start justify-start gap-[6px]">
          <div className="relative h-[45px] w-[222px] flex-none gap-[2px] rounded-[24px] bg-white" style={{ opacity: "1", transform: "none" }}>
            <div className="absolute inset-0 flex-none" aria-hidden="true">
              <Svg13 className="size-full" />
            </div>
            <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium absolute! top-[8px] left-[12px] text-black">Want to deploy this build?</p>
            <Svg14 aria-label="09:41" className="absolute top-[29px] left-[183px] block fill-[rgba(0,0,0,0.25)]" />
          </div>
          <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[2px] rounded-[10px] bg-[rgba(0,0,0,0.15)] p-[8px_12px] backdrop-blur-[10px]" style={{ opacity: "1", transform: "none" }}>
            <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium text-white">Approve</p>
          </div>
          <div className="relative flex h-min w-full flex-none flex-row place-content-center items-center gap-[2px] rounded-[10px] bg-[rgba(0,0,0,0.15)] p-[8px_12px] backdrop-blur-[10px]" style={{ opacity: "1", transform: "none" }}>
            <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium text-white">Reject</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdaptiveWhatsApp() {
  return (
    <div className="absolute inset-0 gap-[10px]">
      <div className="absolute top-[24px] left-1/2 h-auto w-[90%] flex-none -translate-x-1/2 whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word]">
        <p className="font-azeret-static text-[14px] leading-[16px] font-medium text-white" style={{ opacity: "1", transform: "none" }}>{"// WhatsApp"}</p>
        <p className="font-azeret-static text-[14px] leading-[16px] font-medium mt-[8px] text-[rgba(0,0,0,0.15)]" style={{ opacity: "1", transform: "none" }}>
          {"whatsapp(space).sendMessage(\n  \"Track your order\",\n  {\n    fallback: \"Reply 1 to track, 2 for support\"\n  }\n)"}
        </p>
      </div>
      <div className="absolute bottom-[20px] left-[calc(50%-236px)] flex h-[204px] w-[472px] flex-none flex-col place-content-center items-center gap-[10px] rounded-[12px]">
        <div className="relative flex h-min w-[240px] flex-none flex-col items-start content-start justify-start gap-[6px]">
          <div className="relative h-[45px] w-[147px] flex-none gap-[2px] rounded-[24px] bg-white" style={{ opacity: "1", transform: "none" }}>
            <div className="absolute inset-0 flex-none" aria-hidden="true">
              <Svg15 className="size-full" />
            </div>
            <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium absolute! top-[6px] left-[10px] text-black">Track your order</p>
            <p className="absolute flex-none whitespace-pre font-inter text-[10px] leading-[1.2em] font-medium text-[rgba(0,0,0,0.25)] top-[27px] left-[110px]">10:09</p>
          </div>
          <div className="relative h-[45px] w-[246px] flex-none gap-[2px] rounded-[24px] bg-white" style={{ opacity: "1", transform: "none" }}>
            <div className="absolute inset-0 flex-none" aria-hidden="true">
              <Svg16 className="size-full" />
            </div>
            <p className="relative flex-none whitespace-pre font-inter text-[16px] leading-[1.2em] font-medium absolute! top-[6px] left-[10px] text-black">Reply 1 to track, 2 for support</p>
            <p className="absolute flex-none whitespace-pre font-inter text-[10px] leading-[1.2em] font-medium text-[rgba(0,0,0,0.25)] top-[27px] left-[209px]">10:09</p>
          </div>
        </div>
      </div>
    </div>
  );
}

