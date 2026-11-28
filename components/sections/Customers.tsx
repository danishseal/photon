/* eslint-disable @next/next/no-img-element */
import { Marquee } from "@/components/Marquee";
import { Svg3, Svg4, Svg5, Svg6, Svg7 } from "./svgs";

export function Customers() {
  return (
    <div id="customer" className="relative z-1 flex h-min w-full flex-none flex-col items-center content-center justify-start gap-[32px] p-[128px_32px_64px] tablet:max-desktop:p-[96px_32px] max-tablet:p-[128px_16px_64px]">
      <div className="relative flex h-min w-full flex-none flex-col items-center content-center justify-start gap-[16px]">
        <p className="relative h-auto w-full flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word] text-center font-poly text-[40px] font-light leading-[105%] tracking-[-0.02em] text-ink wght-600 max-tablet:text-[32px]">
          {"Built for teams "}
          <br className="tablet:hidden" />
          at every scale
        </p>
      </div>
      <div className="relative grid h-[720px] w-full max-w-[1200px] flex-none auto-rows-[minmax(0,1fr)] grid-cols-[repeat(8,minmax(50px,1fr))] grid-rows-[repeat(3,minmax(0,1fr))] justify-center gap-[12px] rounded-[32px] [corner-shape:superellipse(1.1)] not-supports-[corner-shape:superellipse(2)]:rounded-[30.24px] tablet:max-desktop:h-[800px] tablet:max-desktop:grid-cols-[repeat(9,minmax(50px,1fr))] tablet:max-desktop:grid-rows-[repeat(7,minmax(0,1fr))] max-tablet:h-min max-tablet:grid-cols-[repeat(4,minmax(50px,1fr))]">
        <div className="relative flex h-full w-full flex-none place-self-start items-start overflow-clip rounded-[20px] bg-surface-card col-span-3 flex-col content-start justify-between p-[24px] tablet:max-desktop:order-0 tablet:max-desktop:col-span-6 tablet:max-desktop:row-span-5 max-tablet:order-0 max-tablet:col-span-4 max-tablet:h-[257px]">
          <Marquee className="relative h-min w-[258px] flex-none items-center overflow-visible!" gap="44px" speed={40}>
            <div className="relative flex shrink-0 items-center">
              <div className="h-min overflow-clip flex-row flex-none place-content-center items-center gap-[8px] w-min p-[5.76px] flex relative">
                <div className="w-[16px] h-[19px] relative shrink-0">
                  <div className="size-full [aspect-ratio:inherit]">
                    <Svg3 className="size-full" />
                  </div>
                </div>
                <div className="whitespace-pre flex-none w-auto h-auto relative">
                  <svg role="img" aria-label="basemate" width="71.68" height="19.6" viewBox="0 0 71.68 19.6" className="block text-logo-grey">
                    <use href="/logos/customers.svg#basemate" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="w-[103px] h-[12px] relative shrink-0">
                <div className="size-full [aspect-ratio:inherit]">
                  <svg className="size-full text-logo-grey" viewBox="0 0 102.963 11.521" overflow="visible" aria-hidden="true">
                    <use href="/logos/customers.svg#drillsense" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="w-[62px] h-[21px] relative shrink-0">
                <div className="size-full [aspect-ratio:inherit]">
                  <svg className="size-full text-logo-grey" viewBox="0 0 61.251 20.688" overflow="visible" aria-hidden="true">
                    <use href="/logos/customers.svg#slashy" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="w-[78px] h-[13px] relative shrink-0">
                <div className="size-full [aspect-ratio:inherit]">
                  <svg className="size-full text-logo-grey" viewBox="0 0 77.262 12.254" overflow="visible" aria-hidden="true">
                    <use href="/logos/customers.svg#manus" />
                  </svg>
                </div>
              </div>
            </div>
          </Marquee>
          <Marquee className="relative h-min w-[258px] flex-none items-center overflow-visible!" gap="44px" speed={-40}>
            <div className="relative flex shrink-0 items-center">
              <div className="h-[23px] overflow-clip flex-row flex-none place-content-center items-center gap-[5.76px] w-min p-0 flex relative">
                <div className="w-[23px] h-[23px] relative shrink-0">
                  <div className="size-full [aspect-ratio:inherit]">
                    <Svg4 className="size-full" />
                  </div>
                </div>
                <div className="w-[64px] h-[16px] relative shrink-0">
                  <div className="size-full [aspect-ratio:inherit]">
                    <svg className="size-full text-logo-grey" viewBox="0 0 64.189 16.128" overflow="visible" aria-hidden="true">
                      <use href="/logos/customers.svg#kicker" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="w-[81px] h-[15px] relative shrink-0">
                <div className="size-full [aspect-ratio:inherit]">
                  <svg className="size-full text-logo-grey" viewBox="0 0 81.035 14.298" overflow="visible" aria-hidden="true">
                    <use href="/logos/customers.svg#covent" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="w-[61px] h-[19px] relative shrink-0">
                <div className="size-full [aspect-ratio:inherit]">
                  <svg className="size-full text-logo-grey" viewBox="0 0 60.454 18.432" overflow="visible" aria-hidden="true">
                    <use href="/logos/customers.svg#folk" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="h-min overflow-clip flex-row flex-none place-content-center items-center gap-[5.76px] w-min p-0 flex relative">
                <div className="w-[28px] h-[20px] relative shrink-0" style={{ backgroundSize: "100% 100%", backgroundImage: "url('/logos/agentcard-mark.svg')" }} />
                <div className="whitespace-pre flex-none w-auto h-auto relative">
                  <svg role="img" aria-label="AgentCard" width="50.07" height="16.8" viewBox="0 0 50.07 16.8" className="block text-logo-grey">
                    <use href="/logos/customers.svg#agentcard" />
                  </svg>
                </div>
              </div>
            </div>
          </Marquee>
          <Marquee className="relative h-min w-full flex-none items-center overflow-visible!" gap="44px" speed={30}>
            <div className="relative flex shrink-0 items-center">
              <div className="w-[76px] h-[20px] relative shrink-0">
                <div className="size-full [aspect-ratio:inherit]">
                  <Svg5 className="size-full text-logo-grey" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="w-[78px] h-[19px] relative shrink-0">
                <div className="size-full [aspect-ratio:inherit]">
                  <svg className="size-full text-logo-grey" viewBox="0 0 78.067 18.72" overflow="visible" aria-hidden="true">
                    <use href="/logos/customers.svg#sendai" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="h-min overflow-clip flex-row flex-none place-content-center items-center gap-[7.2px] w-min p-[2.88px] flex relative">
                <div className="w-[27px] h-[20px] relative shrink-0">
                  <div className="size-full [aspect-ratio:inherit]">
                    <svg className="size-full text-logo-grey" viewBox="0 0 26.723 20.177" overflow="visible" aria-hidden="true">
                      <use href="/logos/customers.svg#dim-mark" />
                    </svg>
                  </div>
                </div>
                <div className="whitespace-pre flex-none w-auto h-auto relative">
                  <svg role="img" aria-label="Dim" width="24.259" height="23.8" viewBox="0 0 24.259 23.8" className="block text-logo-grey">
                    <use href="/logos/customers.svg#dim" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="h-min overflow-clip flex-row flex-none place-content-center items-center gap-[8px] w-min p-0 flex relative">
                <div className="aspect-square flex-none w-[31px] h-auto relative overflow-visible">
                  <img alt="" loading="lazy" decoding="async" className="object-cover object-center rounded-[inherit]" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/xUnZxURaFh5kCwhS6Vw2Fr7EQ.webp" />
                  {"  "}
                </div>
                <div className="whitespace-pre flex-none w-auto h-auto relative">
                  <svg role="img" aria-label="tab" width="30.08" height="30" viewBox="0 0 30.08 30" className="block text-[rgb(255,255,255)]">
                    <use href="/logos/customers.svg#tab" />
                  </svg>
                </div>
              </div>
            </div>
          </Marquee>
          <Marquee className="relative h-min w-full flex-none items-center overflow-visible!" gap="44px" speed={-30}>
            <div className="relative flex shrink-0 items-center">
              <div className="h-min overflow-clip flex-row flex-none place-content-center items-center gap-[12px] w-min p-[0_5.76px] flex relative">
                <div className="w-[30px] h-[24px] relative shrink-0" style={{ backgroundSize: "100% 100%", backgroundImage: "url('/logos/company-picnic-mark.svg')" }} />
                <div className="w-[69px] h-[28px] relative shrink-0">
                  <div className="size-full [aspect-ratio:inherit]">
                    <svg className="size-full text-logo-grey" viewBox="0 0 69.087 28.001" overflow="visible" aria-hidden="true">
                      <use href="/logos/customers.svg#company-picnic" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="h-min overflow-clip flex-row flex-none place-content-center items-center gap-[10px] w-min p-0 flex relative">
                <div className="w-[28px] h-[29px] relative shrink-0">
                  <div className="size-full [aspect-ratio:inherit]">
                    <Svg6 className="size-full" style={{ overflow: "visible" }} />
                  </div>
                </div>
                <div className="whitespace-pre flex-none w-auto h-auto relative">
                  <p className="font-poly text-[19px] wght-500 font-light leading-[1.2em] text-logo-grey">Backdoor</p>
                </div>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center">
              <div className="w-[81px] h-[16px] relative shrink-0">
                <div className="size-full [aspect-ratio:inherit]">
                  <svg className="size-full text-logo-grey" viewBox="0 0 81.072 16.199" overflow="visible" aria-hidden="true">
                    <use href="/logos/customers.svg#vercel" />
                  </svg>
                </div>
              </div>
            </div>
          </Marquee>
        </div>
        <div className="relative flex h-full w-full flex-none place-self-start items-start overflow-clip rounded-[20px] bg-surface-card col-span-2 flex-row content-start justify-start gap-[8px] p-[12px] tablet:max-desktop:order-1 tablet:max-desktop:col-span-3 tablet:max-desktop:row-span-5 max-tablet:order-1 max-tablet:h-[257px] max-tablet:p-[8px]">
          <div className="absolute inset-0 z-0 flex-none overflow-clip bg-[#f8681c33]" />
          <div className="relative flex h-full w-[1px] flex-[1_0_0px] flex-col items-start content-start justify-start gap-[24px] overflow-clip p-[4px]">
            <div className="relative flex h-[1px] w-full flex-[1_0_0px] flex-col items-start content-start justify-between overflow-clip">
              <div className="relative flex h-min w-min flex-none flex-row place-content-center items-center gap-[10px] overflow-clip p-[4px]">
                <div className="relative aspect-square h-auto w-[48px] flex-none">
                  <img alt="" loading="lazy" decoding="async" className="object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/BD9RXya8DD4oN93xDrNibEgMb4.webp" />
                </div>
              </div>
              <p className="relative h-auto w-full flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word] font-poly text-[16px] font-light leading-[120%] text-ink wght-450 max-desktop:text-[14px]">
                Copperlane modernizes mortgage origination through seamless communication across SMS, RCS, iMessage, and phone calls
              </p>
            </div>
          </div>
          <a href="https://www.copperlane.ai" target="_blank" rel="noopener" aria-label="Copperlane" className="absolute top-0 right-[-1px] bottom-0 z-0 block w-[419px] flex-none overflow-clip bg-[#fff0] no-underline hover-reveal">
            <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true" className="absolute top-[8px] right-[8px] block aspect-square h-auto w-[36px] flex-none">
              <path d="M 8.5 8.5 L 8.5 0 L 0 0" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(232, 135, 90)" transform="translate(8.75 6.75)" />
              <path d="M 10.25 0 L 0 10.25" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(232, 135, 90)" transform="translate(6.75 7)" />
            </svg>
          </a>
        </div>
        <div className="relative flex h-full w-full flex-none place-self-start items-start overflow-clip rounded-[20px] bg-surface-card col-span-3 row-span-2 flex-col content-start justify-start gap-[8px] p-[12px] tablet:max-desktop:order-2 tablet:max-desktop:col-span-5 tablet:max-desktop:row-span-10 max-tablet:order-3 max-tablet:col-span-4 max-tablet:h-[525px] max-tablet:p-[8px]">
          <div className="absolute inset-0 z-0 flex-none overflow-clip [background:linear-gradient(#338039_0%,#9bd19f_100%)]" />
          <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-start gap-[16px] overflow-clip p-[8px]">
            <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-center gap-[24px] overflow-clip">
              <div role="img" aria-label="Fae" className="relative h-[32px] w-[46px] shrink-0" style={{ backgroundSize: "100% 100%", backgroundImage: "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 45.511 32.237%22 overflow=%22visible%22><path d=%22M 19.505 24.715 L 19.505 29.013 C 19.505 29.607 19.99 30.088 20.588 30.088 C 21.187 30.088 21.672 30.569 21.672 31.162 C 21.672 31.756 21.187 32.237 20.587 32.237 L 16.254 32.237 C 15.968 32.238 15.693 32.126 15.49 31.924 C 15.286 31.723 15.172 31.449 15.17 31.162 L 15.17 29.013 C 15.17 28.42 14.686 27.939 14.087 27.939 L 11.919 27.939 C 11.633 27.94 11.358 27.827 11.155 27.626 C 10.952 27.424 10.837 27.15 10.836 26.864 C 10.836 26.271 11.321 25.79 11.919 25.79 C 12.518 25.79 13.003 25.309 13.003 24.715 C 13.003 24.122 12.518 23.64 11.919 23.64 C 11.633 23.642 11.358 23.529 11.155 23.328 C 10.952 23.126 10.837 22.852 10.836 22.566 L 10.836 20.417 C 10.836 19.823 10.351 19.342 9.753 19.342 L 5.375 19.342 C 5.089 19.343 4.814 19.231 4.61 19.029 C 4.407 18.828 4.292 18.554 4.291 18.268 C 4.291 17.674 3.806 17.193 3.207 17.193 C 2.714 17.193 2.299 16.867 2.167 16.421 L 2.167 15.816 C 2.305 15.357 2.728 15.043 3.207 15.044 L 7.585 15.044 C 8.184 15.044 8.669 14.563 8.669 13.969 C 8.669 13.376 8.184 12.895 7.585 12.895 L 5.418 12.895 C 5.132 12.896 4.857 12.783 4.653 12.582 C 4.45 12.38 4.335 12.106 4.334 11.82 C 4.334 11.227 3.849 10.746 3.251 10.746 L 1.083 10.746 C 0.797 10.747 0.522 10.634 0.319 10.433 C 0.116 10.231 0.001 9.957 0 9.671 L 0 5.373 C 0 4.779 0.485 4.298 1.083 4.298 L 3.251 4.298 C 3.849 4.298 4.334 4.779 4.334 5.373 C 4.334 5.966 4.82 6.447 5.418 6.447 C 6.016 6.447 6.502 6.928 6.502 7.522 C 6.502 8.116 6.987 8.597 7.585 8.597 L 9.753 8.597 C 10.351 8.597 10.836 9.078 10.836 9.671 C 10.836 10.265 11.321 10.746 11.919 10.746 L 13.003 10.746 L 13.003 7.522 C 13.003 6.928 12.518 6.447 11.919 6.447 C 11.633 6.449 11.358 6.336 11.155 6.135 C 10.952 5.933 10.837 5.659 10.836 5.373 C 10.836 4.779 10.351 4.298 9.753 4.298 C 9.466 4.3 9.191 4.187 8.988 3.986 C 8.785 3.784 8.67 3.51 8.669 3.224 L 8.669 1.075 C 8.669 0.481 9.154 0 9.753 0 L 11.919 0 C 12.518 0 13.003 0.481 13.003 1.075 C 13.003 1.668 13.488 2.149 14.087 2.149 C 14.686 2.149 15.17 1.668 15.17 1.075 C 15.17 0.481 15.655 0 16.254 0 C 16.852 0 17.338 0.481 17.338 1.075 C 17.338 1.668 17.823 2.149 18.421 2.149 C 19.02 2.149 19.505 2.63 19.505 3.224 C 19.505 3.817 19.02 4.298 18.421 4.298 C 17.823 4.298 17.338 4.779 17.338 5.373 L 17.338 7.522 C 17.338 8.116 16.852 8.597 16.254 8.597 C 15.655 8.597 15.17 9.078 15.17 9.671 C 15.17 10.265 15.655 10.746 16.254 10.746 L 18.421 10.746 C 19.02 10.746 19.505 11.227 19.505 11.82 C 19.505 12.414 19.99 12.895 20.588 12.895 C 21.187 12.895 21.672 13.376 21.672 13.969 L 21.672 16.119 C 21.672 16.712 22.157 17.193 22.756 17.193 C 23.354 17.193 23.839 16.712 23.839 16.119 L 23.839 13.969 C 23.839 13.376 24.324 12.895 24.923 12.895 C 25.521 12.895 26.006 12.414 26.006 11.82 C 26.006 11.227 26.491 10.746 27.09 10.746 L 29.257 10.746 C 29.856 10.746 30.341 10.265 30.341 9.671 C 30.341 9.078 29.856 8.597 29.257 8.597 C 28.971 8.598 28.696 8.485 28.493 8.284 C 28.289 8.082 28.174 7.808 28.173 7.522 L 28.173 5.373 C 28.173 4.779 27.688 4.298 27.09 4.298 C 26.804 4.299 26.529 4.187 26.326 3.985 C 26.122 3.784 26.008 3.51 26.006 3.224 C 26.006 2.63 26.491 2.149 27.09 2.149 C 27.688 2.149 28.173 1.668 28.173 1.075 C 28.173 0.481 28.659 0 29.257 0 C 29.856 0 30.341 0.481 30.341 1.075 C 30.341 1.668 30.826 2.149 31.424 2.149 C 32.023 2.149 32.508 1.668 32.508 1.075 C 32.508 0.481 32.993 0 33.592 0 L 35.758 0 C 36.357 0 36.843 0.481 36.843 1.075 L 36.843 3.224 C 36.843 3.817 36.357 4.298 35.758 4.298 C 35.16 4.298 34.675 4.779 34.675 5.373 C 34.675 5.966 34.19 6.447 33.592 6.447 C 32.993 6.447 32.508 6.928 32.508 7.522 L 32.508 10.746 L 33.592 10.746 C 34.19 10.746 34.675 10.265 34.675 9.671 C 34.675 9.078 35.16 8.597 35.758 8.597 L 37.926 8.597 C 38.525 8.597 39.009 8.116 39.009 7.522 C 39.009 6.928 39.495 6.447 40.093 6.447 C 40.691 6.447 41.177 5.966 41.177 5.373 C 41.177 4.779 41.662 4.298 42.26 4.298 L 44.428 4.298 C 45.026 4.298 45.511 4.779 45.511 5.373 L 45.511 9.671 C 45.511 10.265 45.026 10.746 44.428 10.746 L 42.26 10.746 C 41.662 10.746 41.177 11.227 41.177 11.82 C 41.177 12.414 40.691 12.895 40.093 12.895 L 37.926 12.895 C 37.327 12.895 36.843 13.376 36.843 13.969 C 36.843 14.563 37.327 15.044 37.926 15.044 L 42.304 15.044 C 42.797 15.044 43.212 15.37 43.344 15.816 L 43.344 16.421 C 43.206 16.88 42.783 17.194 42.304 17.193 C 41.705 17.193 41.22 17.674 41.22 18.268 C 41.22 18.861 40.735 19.342 40.136 19.342 L 35.758 19.342 C 35.16 19.342 34.675 19.823 34.675 20.417 L 34.675 22.566 C 34.675 23.159 34.19 23.64 33.592 23.64 C 32.993 23.64 32.508 24.122 32.508 24.715 C 32.508 25.309 32.993 25.79 33.592 25.79 C 34.19 25.79 34.675 26.271 34.675 26.864 C 34.675 27.458 34.19 27.939 33.592 27.939 L 31.424 27.939 C 30.826 27.939 30.341 28.42 30.341 29.013 L 30.341 31.162 C 30.341 31.756 29.856 32.237 29.257 32.237 L 24.923 32.237 C 24.637 32.238 24.362 32.126 24.158 31.924 C 23.955 31.723 23.84 31.449 23.839 31.162 C 23.839 30.569 24.324 30.088 24.923 30.088 C 25.521 30.088 26.006 29.607 26.006 29.013 L 26.006 24.715 C 26.006 24.122 26.491 23.64 27.09 23.64 C 27.688 23.64 28.173 23.159 28.173 22.566 L 28.173 16.119 C 28.173 15.525 27.688 15.044 27.09 15.044 C 26.491 15.044 26.006 15.525 26.006 16.119 C 26.006 16.712 25.521 17.193 24.923 17.193 C 24.324 17.193 23.839 17.674 23.839 18.268 L 23.839 20.417 C 23.839 21.01 23.354 21.491 22.756 21.491 C 22.469 21.493 22.194 21.38 21.991 21.178 C 21.788 20.977 21.673 20.703 21.672 20.417 L 21.672 18.268 C 21.672 17.674 21.187 17.193 20.588 17.193 C 20.302 17.194 20.027 17.082 19.824 16.88 C 19.621 16.679 19.506 16.405 19.505 16.119 C 19.505 15.525 19.02 15.044 18.421 15.044 C 17.823 15.044 17.338 15.525 17.338 16.119 L 17.338 22.566 C 17.338 23.159 17.823 23.64 18.421 23.64 C 19.02 23.64 19.505 24.122 19.505 24.715 Z%22 fill=%22rgb(255, 255, 255)%22></path></svg>')" }} />
              <p className="relative h-auto w-full flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word] font-poly-trial text-[16px] font-normal leading-[120%] text-white">
                Fae is Gen Z’s AI best friend on iMessage - your dating coach, 2am therapist, red-flag detector, and whatever you need right now. Learn how we helped them deliver 85% Week 4 retention across hundreds of thousands of weekly messages.
              </p>
            </div>
            <div className="relative flex h-min w-full flex-none flex-row items-start content-start justify-start gap-[24px] overflow-clip">
              <div className="relative flex h-min w-min flex-none flex-row items-start content-start justify-center gap-[10px] overflow-clip">
                <div className="relative flex h-min w-min flex-none flex-col items-start content-start justify-end gap-[4px]">
                  <p className="relative flex-none whitespace-pre font-poly font-light leading-[90%] tracking-[-0.04em] text-white wght-600 text-[32px]">85%</p>
                  <p className="relative flex-none whitespace-pre font-poly text-[16px] font-light leading-[120%] text-[rgba(255,255,255,0.5)] wght-450">week 4 retention</p>
                </div>
                <div className="relative flex h-min w-min flex-none flex-col items-start content-start justify-end gap-[4px]">
                  <p className="relative flex-none whitespace-pre font-poly font-light leading-[90%] tracking-[-0.04em] text-white wght-600 text-[32px]">50k+</p>
                  <p className="relative flex-none whitespace-pre font-poly text-[16px] font-light leading-[120%] text-[rgba(255,255,255,0.5)] wght-450">followers</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative flex h-[1px] w-full flex-[1_0_0px] flex-col items-center content-center justify-start gap-[10px] overflow-hidden rounded-[8px] p-[16px_0_64px] [corner-shape:superellipse(1.1)] not-supports-[corner-shape:superellipse(2)]:rounded-[7.56px] bg-[#cbf2cb80]" data-appear="" style={{ "--appear-opacity": "0.001", "--appear-transform": "translateY(10px)", "--appear-name": "appear-opacity, appear-transform", "--appear-duration": "880ms", "--appear-easing": "linear(0, 0.0165 1.14%, 0.0553 2.27%, 0.1053 3.41%, 0.2699 6.82%, 0.3221 7.95%, 0.3714 9.09%, 0.4177 10.23%, 0.4609 11.36%, 0.501 12.5%, 0.5383 13.64%, 0.5729 14.77%, 0.605 15.91%, 0.6346 17.05%, 0.662 18.18%, 0.6874 19.32%, 0.7109 20.45%, 0.7326 21.59%, 0.7527 22.73%, 0.7713 23.86%, 0.7885 25%, 0.8044 26.14%, 0.8191 27.27%, 0.8327 28.41%, 0.8569 30.68%, 0.8776 32.95%, 0.8953 35.23%, 0.9105 37.5%, 0.9292 40.91%, 0.9394 43.18%, 0.9521 46.59%, 0.9621 50%, 0.97 53.41%, 0.9763 56.82%, 0.9827 61.36%, 0.9873 65.91%, 0.9907 70.45%, 0.9954 80.68%, 0.9973 88.64%, 0.9987 98.86%, 1)", "--appear-delay": "0ms", animation: "auto ease 0s 1 normal none running none" }}>
            <div className="relative aspect-[.485857] h-auto w-[161px] flex-none">
              <img alt="People chatting with S1 on iMessage using Photon" loading="lazy" decoding="async" className="object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/6qmgDuSKXeTToHtQLquWuLgDsg.webp" />
            </div>
          </div>
          <a href="https://fae.so" target="_blank" rel="noopener" aria-label="Fae" className="absolute top-0 right-[-1px] bottom-0 z-0 block w-[419px] flex-none overflow-clip bg-[#fff0] no-underline mix-blend-hard-light hover-reveal">
            <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true" className="absolute top-[8px] right-[8px] block aspect-square h-auto w-[36px] flex-none">
              <path d="M 8.5 8.5 L 8.5 0 L 0 0" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(255, 255, 255)" transform="translate(8.75 6.75)" />
              <path d="M 10.25 0 L 0 10.25" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(255, 255, 255)" transform="translate(6.75 7)" />
            </svg>
          </a>
        </div>
        <div className="relative flex h-full w-full flex-none place-self-start items-start overflow-clip rounded-[20px] bg-surface-card col-span-3 row-span-2 flex-col content-start justify-start gap-[8px] p-[12px] tablet:max-desktop:order-4 tablet:max-desktop:col-span-4 tablet:max-desktop:row-span-9 max-tablet:order-4 max-tablet:col-span-4 max-tablet:h-[525px]">
          <div className="absolute inset-0 z-0 flex-none overflow-clip [background:linear-gradient(#ffb5e9_0%,#ce1697_100%)]" />
          <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-center gap-[16px] overflow-clip p-[8px]">
            <div className="relative flex h-min w-full flex-none flex-col items-start content-start justify-center gap-[24px] overflow-clip">
              <div className="relative aspect-[2.97674] h-auto w-[64px] flex-none [filter:brightness(2)contrast(2)]">
                <img alt="Ditto logo" loading="lazy" decoding="async" className="object-fill object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/nFOYSKclHJ6TI8NVMwn6rTl24c.webp" />
              </div>
              <p className="relative h-auto w-full flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word] font-poly text-[16px] font-light leading-[120%] text-white wght-450">
                Ditto is an iMessage-based matchmaker agent for college students. Learn how we helped them connect 42,000+ users through iMessage.
              </p>
            </div>
            <div className="relative flex h-min w-full flex-none flex-row items-start content-start justify-start gap-[24px] overflow-clip">
              <div className="relative flex h-min w-min flex-none flex-col items-start content-start justify-center gap-[4px] overflow-clip">
                <p className="relative flex-none whitespace-pre font-poly font-light leading-[90%] tracking-[-0.04em] text-white wght-600 text-[31px]">210k+</p>
                <p className="relative flex-none whitespace-pre font-poly text-[16px] font-light leading-[120%] text-[rgba(255,255,255,0.5)] wght-300">active users</p>
              </div>
              <div className="relative flex h-min w-min flex-none flex-col items-start content-start justify-center gap-[4px] overflow-clip">
                <p className="relative flex-none whitespace-pre font-poly font-light leading-[90%] tracking-[-0.04em] text-white wght-600 text-[31px]">9M+</p>
                <p className="relative flex-none whitespace-pre font-poly text-[16px] font-light leading-[120%] text-[rgba(255,255,255,0.5)] wght-300">messages processed</p>
              </div>
            </div>
          </div>
          <div className="relative flex h-[1px] w-full flex-[1_0_0px] flex-col items-center content-center justify-start gap-[10px] overflow-hidden rounded-[8px] p-[16px_0_64px] [corner-shape:superellipse(1.1)] not-supports-[corner-shape:superellipse(2)]:rounded-[7.56px] bg-[#f2cbe780]" data-appear="" style={{ "--appear-opacity": "0.001", "--appear-transform": "translateY(10px)", "--appear-name": "appear-opacity, appear-transform", "--appear-duration": "880ms", "--appear-easing": "linear(0, 0.0165 1.14%, 0.0553 2.27%, 0.1053 3.41%, 0.2699 6.82%, 0.3221 7.95%, 0.3714 9.09%, 0.4177 10.23%, 0.4609 11.36%, 0.501 12.5%, 0.5383 13.64%, 0.5729 14.77%, 0.605 15.91%, 0.6346 17.05%, 0.662 18.18%, 0.6874 19.32%, 0.7109 20.45%, 0.7326 21.59%, 0.7527 22.73%, 0.7713 23.86%, 0.7885 25%, 0.8044 26.14%, 0.8191 27.27%, 0.8327 28.41%, 0.8569 30.68%, 0.8776 32.95%, 0.8953 35.23%, 0.9105 37.5%, 0.9292 40.91%, 0.9394 43.18%, 0.9521 46.59%, 0.9621 50%, 0.97 53.41%, 0.9763 56.82%, 0.9827 61.36%, 0.9873 65.91%, 0.9907 70.45%, 0.9954 80.68%, 0.9973 88.64%, 0.9987 98.86%, 1)", "--appear-delay": "0ms", animation: "auto ease 0s 1 normal none running none" }}>
            <div className="relative aspect-[.485857] h-auto w-[169px] flex-none">
              <img alt="People using ditto sending date invitation on iMessage using Photon" loading="lazy" decoding="async" className="object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/5xjYJHP099vgbBUA993nySXhB0.webp" />
            </div>
          </div>
          <a href="https://ditto.ai" target="_blank" rel="noopener" aria-label="Ditto" className="absolute top-0 right-[-1px] bottom-0 z-0 block w-[419px] flex-none overflow-clip bg-[#fff0] no-underline mix-blend-hard-light hover-reveal">
            <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true" className="absolute top-[8px] right-[8px] block aspect-square h-auto w-[36px] flex-none">
              <path d="M 8.5 8.5 L 8.5 0 L 0 0" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(255, 255, 255)" transform="translate(8.75 6.75)" />
              <path d="M 10.25 0 L 0 10.25" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(255, 255, 255)" transform="translate(6.75 7)" />
            </svg>
          </a>
        </div>
        <div className="relative flex h-full w-full flex-none place-self-start items-start overflow-clip rounded-[20px] bg-surface-card col-span-2 flex-row content-start justify-start gap-[8px] p-[12px] tablet:max-desktop:hidden max-tablet:order-2 max-tablet:h-[257px]">
          <div className="absolute inset-0 z-0 flex-none overflow-clip bg-[#4d4d4d33]" />
          <div className="relative flex h-full w-[1px] flex-[1_0_0px] flex-col items-start content-start justify-start gap-[32px] overflow-clip p-[4px]">
            <div className="relative flex h-[1px] w-full flex-[1_0_0px] flex-col items-start content-start justify-between overflow-clip">
              <div className="relative flex h-min w-min flex-none flex-row place-content-center items-center gap-[10px] overflow-clip p-[4px]">
                <div className="relative aspect-[1.29412] h-auto w-[48px] flex-none mix-blend-difference">
                  <img alt="" loading="lazy" decoding="async" className="object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/629pPYIaWV3gbh0FRUgPGLeCbvI.webp" />
                </div>
              </div>
              <p className="relative h-auto w-full flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word] font-poly text-[16px] font-light leading-[1.2em] text-ink wght-450">Runner is your always-on AI teammate that works across apps, files, meetings, and workflows.</p>
            </div>
          </div>
          <a href="https://runner.now" target="_blank" rel="noopener" aria-label="Runner" className="absolute top-0 right-[-1px] bottom-0 z-0 block w-[419px] flex-none overflow-clip bg-[#fff0] no-underline mix-blend-hard-light hover-reveal">
            <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true" className="absolute top-[8px] right-[8px] block aspect-square h-auto w-[36px] flex-none">
              <path d="M 8.5 8.5 L 8.5 0 L 0 0" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="var(--ink)" transform="translate(8.75 6.75)" />
              <path d="M 10.25 0 L 0 10.25" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="var(--ink)" transform="translate(6.75 7)" />
            </svg>
          </a>
        </div>
        <div className="relative flex h-full w-full flex-none place-self-start items-start overflow-clip rounded-[20px] bg-surface-card col-span-3 flex-row content-start justify-start gap-[8px] p-[12px] tablet:max-desktop:order-3 tablet:max-desktop:col-span-4 tablet:max-desktop:row-span-5 max-tablet:order-5 max-tablet:col-span-4 max-tablet:h-[257px]">
          <div className="absolute inset-0 z-0 flex-none overflow-clip bg-[#08ebc133]" />
          <div className="relative flex h-full w-[1px] flex-[1_0_0px] flex-col items-start content-start justify-between overflow-clip p-[4px]">
            <div className="relative flex h-[1px] w-full flex-[1_0_0px] flex-col items-start content-start justify-between overflow-clip">
              <div className="relative flex h-min w-min flex-none flex-col place-content-center items-center gap-[10px] overflow-clip p-[4px]">
                <div className="relative h-[28px] w-[62px] shrink-0" role="img" aria-label="Rho">
                  <Svg7 className="size-full" />
                </div>
              </div>
              <p className="relative h-auto w-full flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word] font-poly text-[16px] font-light leading-[120%] text-ink wght-450 tablet:max-desktop:text-[14px]">
                Rho is a financial platform for startups and growing businesses that brings banking, corporate cards, spend management, bill pay, and treasury into one place. Photon helps Rho bring its sales team and AI agents directly into iMessage and phone calls, supercharging sales productivity and the customer experience.
              </p>
            </div>
          </div>
          <a href="https://www.rho.co" target="_blank" rel="noopener" aria-label="Rho" className="absolute top-0 right-[-1px] bottom-0 z-0 block w-[419px] flex-none overflow-clip bg-[#fff0] no-underline hover-reveal">
            <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true" className="absolute top-[8px] right-[8px] block aspect-square h-auto w-[36px] flex-none">
              <path d="M 8.5 8.5 L 8.5 0 L 0 0" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(59, 227, 185)" transform="translate(8.75 6.75)" />
              <path d="M 10.25 0 L 0 10.25" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(59, 227, 185)" transform="translate(6.75 7)" />
            </svg>
          </a>
        </div>
        <div className="relative flex h-full w-full flex-none place-self-start items-start overflow-clip rounded-[20px] bg-surface-card col-span-2 flex-row content-start justify-start gap-[8px] p-[12px] tablet:max-desktop:order-5 tablet:max-desktop:col-span-5 tablet:max-desktop:row-span-4 max-tablet:order-6 max-tablet:col-span-4 max-tablet:h-[257px]">
          <div className="absolute inset-0 z-0 flex-none overflow-clip bg-[#2972c433] tablet:max-desktop:left-[-532px]" />
          <div className="relative flex h-full w-[1px] flex-[1_0_0px] flex-col items-start content-start justify-start gap-[32px] overflow-clip p-[4px]">
            <div className="relative flex h-[1px] w-full flex-[1_0_0px] flex-col items-start content-start justify-between overflow-clip">
              <div className="relative aspect-square h-auto w-[48px] flex-none">
                <img alt="" loading="lazy" decoding="async" className="object-contain object-center" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/framer/images/zqENkEmkMPJS3XujYkJwT2VkAyg.webp" />
              </div>
              <p className="relative h-auto w-full flex-none whitespace-pre-wrap [overflow-wrap:break-word] [word-break:break-word] font-poly-trial text-[16px] font-normal leading-[120%] text-ink">
                Flip is an AI financial assistant you text in iMessage to help you move money, pay people back, track your portfolio, manage subscriptions, and execute trades across connected accounts.
              </p>
            </div>
          </div>
          <a href="https://fliptexts.com" target="_blank" rel="noopener" aria-label="Flip" className="absolute top-0 right-[-1px] bottom-0 z-0 block w-[419px] flex-none overflow-clip bg-[#fff0] no-underline hover-reveal">
            <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true" className="absolute top-[8px] right-[8px] block aspect-square h-auto w-[36px] flex-none">
              <path d="M 8.5 8.5 L 8.5 0 L 0 0" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(67, 148, 240)" transform="translate(8.75 6.75)" />
              <path d="M 10.25 0 L 0 10.25" fill="transparent" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="rgb(67, 148, 240)" transform="translate(6.75 7)" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
