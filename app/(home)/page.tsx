import PageMotion from "@/components/interactions/PageMotion";
import Navigation2 from "@/components/layout/Navigation2";
import AboutScrollSection from "@/components/home/AboutScrollSection";
import HeroSection from "@/components/home/HeroSection";
import HowToBuyScrollSection from "@/components/home/HowToBuyScrollSection";
import HomeNavSection from "@/components/home/HomeNavSection";
import HomeNavSection2 from "@/components/home/HomeNavSection2";
import HomeNavSection3 from "@/components/home/HomeNavSection3";
import TokenomicsScrollSection from "@/components/home/TokenomicsScrollSection";
import MerchScrollToSection from "@/components/home/MerchScrollToSection";
import Footer from "@/components/layout/Footer";
import ModalSection15 from "@/components/home/ModalSection15";

export default function Home() {
  return (
    <>
      <PageMotion />
      <div
        id="hero"
        className="overlay overflow-hidden inset-[0%] z-[9999999] opacity-[.5] pointer-events-none! [mix-blend-mode:overlay] bg-[color:#fff0] [background-repeat:repeat] [background-size:auto] flex-col flex-nowrap justify-center items-center w-full max-w-full h-full min-h-auto flex fixed min-[1440px]:max-w-full min-[1440px]:opacity-[.4] min-[1440px]:w-full min-[1440px]:h-full min-[1440px]:fixed"
      />
      <div
        data-w-id="95e5c0ac-4002-4019-f7c9-1c54bca5633e"
        style={{ display: "none" } as React.CSSProperties}
        className="preloader overflow-clip inset-[0%] z-[9999] [grid-column-gap:16px] [grid-row-gap:16px] grid-rows-[auto_auto] grid-cols-[1fr_1fr] [grid-auto-columns:1fr] hidden fixed"
        data-hidden="loader"
      >
        <div className="preloader-wrapper-2 overflow-clip z-[2] justify-center items-center w-full h-full flex relative">
          <div className="preloader-logo-wrapper-2 overflow-hidden">
            <img
              style={
                {
                  WebkitTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  MozTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  msTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  transform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                } as React.CSSProperties
              }
              data-w-id="95e5c0ac-4002-4019-f7c9-1c54bca56341"
              alt=""
              src="/home/yetihead-lofi-cutout-logo.png"
              loading="lazy"
              className="preloader-logo-2 h-[10rem]"
            />
          </div>
        </div>
        <div className="w-layout-grid inset-[0%] [grid-row-gap:0px] [grid-column-gap:0px] grid-rows-[auto_auto] grid-cols-[1fr] [grid-auto-columns:1fr] grid z-[1] w-full h-full absolute">
          <div className="preloader-overflow overflow-hidden w-full h-full [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!">
            <div
              data-w-id="95e5c0ac-4002-4019-f7c9-1c54bca56344"
              style={
                {
                  WebkitTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  MozTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  msTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  transform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                } as React.CSSProperties
              }
              className="top-preloader bg-[color:var(--blue-primary)] w-full h-full [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
            />
          </div>
          <div className="preloader-overflow overflow-hidden w-full h-full [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!">
            <div
              data-w-id="95e5c0ac-4002-4019-f7c9-1c54bca56346"
              style={
                {
                  WebkitTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  MozTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  msTransform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  transform: "translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                } as React.CSSProperties
              }
              className="bottom-preloader bg-[color:var(--blue-primary)] w-full h-full [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
            />
          </div>
        </div>
      </div>
      <div className="div-block-23 min-[1440px]:overflow-clip">
        <Navigation2 />
      </div>
      <div
        id="HomeTopScroll"
        className="page-home-top-scroll overflow-clip inset-[0%] z-[501] [grid-column-gap:16px] [grid-row-gap:16px] bg-[color:#fffef9] grid-rows-[auto_auto] grid-cols-[1fr_1fr] [grid-auto-columns:1fr] h-[100vh] block relative max-[768px]:h-auto max-[768px]:pb-0 max-[480px]:overflow-clip max-[480px]:h-[100svh]"
      >
        <div className="div-block-11 w-full h-full min-[1440px]:overflow-clip min-[1440px]:justify-center min-[1440px]:items-stretch min-[1440px]:w-full min-[1440px]:h-full min-[1440px]:flex max-[992px]:overflow-clip">
          <div
            data-w-id="6a7221e1-5bc1-08c1-f90e-729a560db1f2"
            className="preloader-wrapper animate-gradient py-[2rem] px-0 z-[2] bg-[color:#14201c00] [border-top:2px_#717370] [border-bottom:2px_#717370] flex-col flex-nowrap justify-between items-stretch w-full h-full flex relative [background-image:radial-gradient(circle,_#659cc3a6,_#a8b8ed66_17%,_#659cc396_33%,_#c8dcf7d9_54%,_#a8b8ed99_74%,_#659cc3bf)] opacity-[1] [-webkit-transform:translateZ(0)] [-moz-transform:translateZ(0)] [-ms-transform:translateZ(0)] [-o-transform:translateZ(0)] [transform:translateZ(0)] [-webkit-backface-visibility:hidden] [-moz-backface-visibility:hidden] [-ms-backface-visibility:hidden] [backface-visibility:hidden] [will-change:background-position] [-webkit-perspective:1000] [-moz-perspective:1000] [-ms-perspective:1000] [perspective:1000] [transition:none]! [background-size:1500%_auto] [animation:textGradient_16s_linear_infinite_alternate] min-[1440px]:items-stretch min-[1440px]:pb-[2rem] min-[1440px]:[background-image:radial-gradient(circle,_#a8b8edbd,_#c8dcf7ad_18%,_#659cc37d_39%,_#c8dcf791_60%,_#c8dcf7c2_80%,_#6d9abc96_100%,_#c8dcf7bf_100%,_#a8b8edb8_100%,_#679cc3b0_100%,_#a8b8edb0)] min-[1440px]:w-full min-[1440px]:h-full max-[992px]:overflow-clip max-[768px]:items-stretch max-[768px]:pb-[2rem] max-[480px]:pr-[1rem] max-[480px]:pb-[4rem] max-[480px]:pl-[1rem] max-[769px]:[animation-duration:24s]!"
            style={{ display: "none" } as React.CSSProperties}
            data-hidden="loader"
          >
            <div className="spaceholder flex-col flex-nowrap justify-center items-center h-25 mt-0 mb-0 flex relative top-30 right-[0%] bottom-auto left-[0%] min-[1440px]:mt-[1rem] min-[1440px]:top-25 max-[992px]:h-[75px] max-[992px]:top-25 max-[768px]:h-0 max-[768px]:mt-[2rem] max-[768px]:top-20 max-[480px]:h-0 max-[480px]:mt-[.25rem] max-[480px]:top-10">
              <img
                src="/home/wordmark-larger-webupdate.png"
                loading="lazy"
                sizes="(max-width: 1020px) 100vw, 1020px"
                srcSet="/home/wordmark-larger-webupdate-p-500.png 500w, /home/wordmark-larger-webupdate-p-800.png 800w, /home/wordmark-larger-webupdate.png 1020w"
                alt=""
                className="heading-6 text-[color:var(--primary-light)] [text-shadow:12px_4px_0_var(--dark-accent-2)] w-[35rem] mb-2.5 [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:15rem] font-[700] relative max-[992px]:w-[32rem] max-[992px]:text-[length:12rem] max-[768px]:w-[28rem] max-[768px]:text-[length:10rem] max-[480px]:w-[15rem] max-[480px]:text-[length:35vw] max-[480px]:top-[1.5rem]"
              />
            </div>
            <div className="preloader-logo-wrapper overflow-visible self-center relative top-[-10%] right-[0%] bottom-[8%] left-[0%] min-[1440px]:top-auto max-[992px]:w-[115%] max-[992px]:top-auto max-[992px]:bottom-[0%] max-[768px]:flex-col max-[768px]:flex-nowrap max-[768px]:grow max-[768px]:shrink max-[768px]:basis-[0%] max-[768px]:justify-center max-[768px]:items-stretch max-[768px]:w-[125%] max-[768px]:mt-[2rem] max-[768px]:flex max-[768px]:relative max-[768px]:top-[0%] max-[480px]:grow max-[480px]:shrink max-[480px]:basis-[0%] max-[480px]:justify-center max-[480px]:w-[162%] max-[480px]:flex max-[480px]:top-[-2%]">
              <img
                sizes="(max-width: 2000px) 100vw, 2000px"
                srcSet="/home/home-4.png 500w, /home/home-5.png 800w, /home/home-6.png 1080w, /home/home-7.png 2000w"
                alt=""
                src="/home/home-7.png"
                loading="lazy"
                className="preloader-logo overflow-visible h-auto w-[130vw] ml-auto mr-auto block relative top-[15%] bottom-auto min-[1440px]:w-full min-[1440px]:relative min-[1440px]:top-[7%] min-[1440px]:bottom-[0%] max-[992px]:h-auto max-[992px]:[border-bottom:5px_solid_var(--darkprimary)] max-[992px]:w-[90%] max-[992px]:top-[0%] max-[992px]:bottom-auto max-[768px]:inline-flex max-[768px]:justify-center max-[768px]:items-center max-[768px]:mt-20 max-[768px]:top-[0%] max-[480px]:mt-0 max-[480px]:top-[8%]"
              />
            </div>
            <div className="div-block-15 justify-between items-center flex absolute top-auto right-[0%] bottom-[6%] left-[0%] min-[1440px]:max-w-450 min-[1440px]:ml-auto min-[1440px]:mr-auto min-[1440px]:absolute min-[1440px]:top-auto min-[1440px]:right-[0%] min-[1440px]:bottom-[10%] min-[1440px]:left-[0%] max-[992px]:[grid-column-gap:35px] max-[992px]:[grid-row-gap:35px] max-[992px]:flex-col-reverse max-[992px]:flex-nowrap max-[992px]:relative max-[992px]:bottom-[0%] max-[768px]:[grid-column-gap:60px] max-[768px]:[grid-row-gap:60px] max-[768px]:flex-col max-[768px]:flex-nowrap max-[768px]:mt-5 max-[768px]:mb-5 max-[768px]:bottom-[0%] max-[480px]:[grid-column-gap:35px] max-[480px]:[grid-row-gap:35px] max-[480px]:mt-15 max-[480px]:mb-0 max-[480px]:bottom-[5%]">
              <div className="smiconflex z-[3] [grid-column-gap:20px] [grid-row-gap:20px] justify-center items-center flex relative left-[5%] max-[992px]:left-[0%] max-[768px]:left-auto max-[480px]:[grid-column-gap:15px] max-[480px]:[grid-row-gap:15px]">
                <div className="left [transition:all_.25s] [transform:rotate(-3deg)] hover:[transform:none]">
                  <a
                    href="https://dexscreener.com/sui/0xd6918afa64d432b84b48088d165b0dda0b7459463a7d66365f7ff890cae22d2d"
                    target="_blank"
                    className="button-link left p-[.5rem] m-0 max-w-full block [grid-column-gap:.5rem] [grid-row-gap:.5rem] text-[color:#003e5b] uppercase [border:0_solid_#16221e] [border-top:5px_solid_#717370] rounded-[5px] justify-center items-center text-[length:1.25rem] font-[300] [transition:all_.25s] w-auto [border-top-color:#16221e] bg-[color:#232d4100] [-webkit-backdrop-filter:blur(5px)] [backdrop-filter:blur(5px)] [mix-blend-mode:normal] [border-top-style:none] self-center duration-[.35s] [transition-timing-function:ease] relative bottom-auto [transform:none] shadow-[0_0_5px_4px_var(--mid-accent-1)] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! hover:text-[color:#717370] hover:border-[color:#717370] hover:[border-top-left-radius:50px] hover:[border-top-right-radius:50px] hover:bg-[color:var(--darkprimary)] hover:rounded-[5px] hover:[transform:rotate(0)] hover:shadow-[none] min-[1440px]:mb-0 min-[1440px]:w-auto min-[1440px]:mt-0 min-[1440px]:[border-top-color:#16221e] min-[1440px]:self-center min-[1440px]:pb-[.5rem] min-[1440px]:relative min-[1440px]:bottom-[5%] min-[1440px]:[-webkit-backdrop-filter:blur(5px)] min-[1440px]:[backdrop-filter:blur(5px)] max-[992px]:p-[.5rem] max-[992px]:w-auto max-[992px]:ml-auto max-[992px]:mb-0 max-[992px]:mr-auto max-[992px]:bottom-[10%] max-[768px]:w-auto max-[768px]:ml-auto max-[768px]:mb-0 max-[768px]:bottom-[2%] max-[480px]:p-[.25rem] max-[480px]:w-full max-[480px]:mb-0 max-[480px]:bottom-[0%]"
                  >
                    <img
                      src="/footer/footer-1.png"
                      loading="lazy"
                      alt=""
                      className="smicon [filter:brightness(0%)_invert()_grayscale()] w-[35px] h-[35px] min-[1440px]:w-12.5 min-[1440px]:h-12.5 max-[480px]:w-[35px] max-[480px]:h-[35px]"
                    />
                  </a>
                </div>
                <div className="right [transition:all_.25s] [transform:rotate(6deg)] hover:[transform:none]">
                  <a
                    href="https://t.me/LofiOnSui"
                    target="_blank"
                    className="button-link left p-[.5rem] m-0 max-w-full block [grid-column-gap:.5rem] [grid-row-gap:.5rem] text-[color:#003e5b] uppercase [border:0_solid_#16221e] [border-top:5px_solid_#717370] rounded-[5px] justify-center items-center text-[length:1.25rem] font-[300] [transition:all_.25s] w-auto [border-top-color:#16221e] bg-[color:#232d4100] [-webkit-backdrop-filter:blur(5px)] [backdrop-filter:blur(5px)] [mix-blend-mode:normal] [border-top-style:none] self-center duration-[.35s] [transition-timing-function:ease] relative bottom-auto [transform:none] shadow-[0_0_5px_4px_var(--mid-accent-1)] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! hover:text-[color:#717370] hover:border-[color:#717370] hover:[border-top-left-radius:50px] hover:[border-top-right-radius:50px] hover:bg-[color:var(--darkprimary)] hover:rounded-[5px] hover:[transform:rotate(0)] hover:shadow-[none] min-[1440px]:mb-0 min-[1440px]:w-auto min-[1440px]:mt-0 min-[1440px]:[border-top-color:#16221e] min-[1440px]:self-center min-[1440px]:pb-[.5rem] min-[1440px]:relative min-[1440px]:bottom-[5%] min-[1440px]:[-webkit-backdrop-filter:blur(5px)] min-[1440px]:[backdrop-filter:blur(5px)] max-[992px]:p-[.5rem] max-[992px]:w-auto max-[992px]:ml-auto max-[992px]:mb-0 max-[992px]:mr-auto max-[992px]:bottom-[10%] max-[768px]:w-auto max-[768px]:ml-auto max-[768px]:mb-0 max-[768px]:bottom-[2%] max-[480px]:p-[.25rem] max-[480px]:w-full max-[480px]:mb-0 max-[480px]:bottom-[0%]"
                  >
                    <img
                      src="/modal-section10/telegram.png"
                      loading="lazy"
                      alt=""
                      className="smicon [filter:brightness(0%)_invert()_grayscale()] w-[35px] h-[35px] min-[1440px]:w-12.5 min-[1440px]:h-12.5 max-[480px]:w-[35px] max-[480px]:h-[35px]"
                    />
                  </a>
                </div>
                <div className="page-box [transition:all_.25s] [transform:rotate(-5deg)] hover:[transform:none]">
                  <a
                    href="https://x.com/lofitheyeti"
                    target="_blank"
                    className="button-link right p-[.5rem] m-0 max-w-full block [grid-column-gap:.5rem] [grid-row-gap:.5rem] text-[color:#003e5b] uppercase [border:0_solid_#16221e] [border-top:5px_solid_#717370] rounded-[5px] justify-center items-center text-[length:1.25rem] font-[300] [transition:all_.25s] w-auto [border-top-color:#16221e] bg-[color:#232d4100] [-webkit-backdrop-filter:blur(5px)] [backdrop-filter:blur(5px)] [mix-blend-mode:normal] [border-top-style:none] self-center duration-[.35s] [transition-timing-function:ease] relative bottom-auto [transform:none] shadow-[0_0_5px_4px_var(--mid-accent-1)] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! hover:text-[color:#717370] hover:border-[color:#717370] hover:[border-top-left-radius:50px] hover:[border-top-right-radius:50px] hover:bg-[color:var(--darkprimary)] hover:rounded-[5px] hover:[transform:rotate(0)] hover:shadow-[none] min-[1440px]:mb-0 min-[1440px]:w-auto min-[1440px]:mt-0 min-[1440px]:[border-top-color:#16221e] min-[1440px]:self-center min-[1440px]:pb-[.5rem] min-[1440px]:relative min-[1440px]:bottom-[5%] min-[1440px]:[-webkit-backdrop-filter:blur(5px)] min-[1440px]:[backdrop-filter:blur(5px)] max-[992px]:p-[.5rem] max-[992px]:w-auto max-[992px]:ml-auto max-[992px]:mb-0 max-[992px]:mr-auto max-[992px]:bottom-[10%] max-[768px]:w-auto max-[768px]:ml-auto max-[768px]:mb-0 max-[768px]:bottom-[2%] max-[480px]:p-[.25rem] max-[480px]:w-full max-[480px]:mb-0 max-[480px]:bottom-[0%]"
                  >
                    <img
                      src="/modal-section10/png-transparent-twitter-x-logo.png"
                      loading="lazy"
                      alt=""
                      className="smicon [filter:brightness(0%)_invert()_grayscale()] w-[35px] h-[35px] min-[1440px]:w-12.5 min-[1440px]:h-12.5 max-[480px]:w-[35px] max-[480px]:h-[35px]"
                    />
                  </a>
                </div>
                <div className="right [transition:all_.25s] [transform:rotate(6deg)] hover:[transform:none]">
                  <a
                    href="https://www.tiktok.com/@lofitheyeti"
                    target="_blank"
                    className="button-link p-[.5rem] m-0 max-w-full block [grid-column-gap:.5rem] [grid-row-gap:.5rem] text-[color:#003e5b] uppercase [border:0_solid_#16221e] [border-top:5px_solid_#717370] rounded-[5px] justify-center items-center text-[length:1.25rem] font-[300] [transition:all_.25s] w-auto [border-top-color:#16221e] bg-[color:#232d4100] [-webkit-backdrop-filter:blur(5px)] [backdrop-filter:blur(5px)] [mix-blend-mode:normal] [border-top-style:none] self-center duration-[.35s] [transition-timing-function:ease] relative bottom-auto [transform:none] shadow-[0_0_5px_4px_var(--mid-accent-1)] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! hover:text-[color:#717370] hover:border-[color:#717370] hover:[border-top-left-radius:50px] hover:[border-top-right-radius:50px] hover:bg-[color:var(--darkprimary)] hover:rounded-[5px] hover:[transform:rotate(0)] hover:shadow-[none] min-[1440px]:mb-0 min-[1440px]:w-auto min-[1440px]:mt-0 min-[1440px]:[border-top-color:#16221e] min-[1440px]:self-center min-[1440px]:pb-[.5rem] min-[1440px]:relative min-[1440px]:bottom-[5%] min-[1440px]:[-webkit-backdrop-filter:blur(5px)] min-[1440px]:[backdrop-filter:blur(5px)] max-[992px]:p-[.5rem] max-[992px]:w-auto max-[992px]:ml-auto max-[992px]:mb-0 max-[992px]:mr-auto max-[992px]:bottom-[10%] max-[768px]:w-auto max-[768px]:ml-auto max-[768px]:mb-0 max-[768px]:bottom-[2%] max-[480px]:p-[.25rem] max-[480px]:w-full max-[480px]:mb-0 max-[480px]:bottom-[0%]"
                  >
                    <img
                      src="/modal-section10/tiktok.png"
                      loading="lazy"
                      alt=""
                      className="smicon [filter:brightness(0%)_invert()_grayscale()] w-[35px] h-[35px] min-[1440px]:w-12.5 min-[1440px]:h-12.5 max-[480px]:w-[35px] max-[480px]:h-[35px]"
                    />
                  </a>
                </div>
                <div className="page-box [transition:all_.25s] [transform:rotate(-5deg)] hover:[transform:none]">
                  <a
                    href="https://www.instagram.com/lofitheyeti"
                    target="_blank"
                    className="button-link p-[.5rem] m-0 max-w-full block [grid-column-gap:.5rem] [grid-row-gap:.5rem] text-[color:#003e5b] uppercase [border:0_solid_#16221e] [border-top:5px_solid_#717370] rounded-[5px] justify-center items-center text-[length:1.25rem] font-[300] [transition:all_.25s] w-auto [border-top-color:#16221e] bg-[color:#232d4100] [-webkit-backdrop-filter:blur(5px)] [backdrop-filter:blur(5px)] [mix-blend-mode:normal] [border-top-style:none] self-center duration-[.35s] [transition-timing-function:ease] relative bottom-auto [transform:none] shadow-[0_0_5px_4px_var(--mid-accent-1)] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! hover:text-[color:#717370] hover:border-[color:#717370] hover:[border-top-left-radius:50px] hover:[border-top-right-radius:50px] hover:bg-[color:var(--darkprimary)] hover:rounded-[5px] hover:[transform:rotate(0)] hover:shadow-[none] min-[1440px]:mb-0 min-[1440px]:w-auto min-[1440px]:mt-0 min-[1440px]:[border-top-color:#16221e] min-[1440px]:self-center min-[1440px]:pb-[.5rem] min-[1440px]:relative min-[1440px]:bottom-[5%] min-[1440px]:[-webkit-backdrop-filter:blur(5px)] min-[1440px]:[backdrop-filter:blur(5px)] max-[992px]:p-[.5rem] max-[992px]:w-auto max-[992px]:ml-auto max-[992px]:mb-0 max-[992px]:mr-auto max-[992px]:bottom-[10%] max-[768px]:w-auto max-[768px]:ml-auto max-[768px]:mb-0 max-[768px]:bottom-[2%] max-[480px]:p-[.25rem] max-[480px]:w-full max-[480px]:mb-0 max-[480px]:bottom-[0%]"
                  >
                    <img
                      src="/modal-section10/modal-section10-3.png"
                      loading="lazy"
                      alt=""
                      className="smicon [filter:brightness(0%)_invert()_grayscale()] w-[35px] h-[35px] min-[1440px]:w-12.5 min-[1440px]:h-12.5 max-[480px]:w-[35px] max-[480px]:h-[35px]"
                    />
                  </a>
                </div>
              </div>
              <div className="div-block-16 opacity-[.7] text-center [text-shadow:3px_2px_0_var(--dark-accent-2)] relative right-[5%] max-[992px]:right-[0%] max-[768px]:right-auto">
                <div className="text-block-11 text-[color:var(--primary-light)] [mix-blend-mode:normal] [font-family:Gluten,_Impact,_sans-serif] text-[length:3.35rem] font-[300] leading-[.8] relative right-auto [transform:rotate(10deg)] min-[1440px]:text-[length:4rem] max-[992px]:text-[length:3rem] max-[480px]:text-[length:2.5rem]">
                  {"Your Favorite "}
                  <br />
                  Yeti on Sui
                </div>
              </div>
            </div>
            <div className="div-block-24 bg-[color:var(--dark-accent-1)] absolute top-auto right-[0%] bottom-[0%] left-[0%] max-[768px]:z-[-1] max-[768px]:bg-[color:var(--dark-accent-1)] max-[768px]:h-[35svh] max-[768px]:absolute max-[768px]:top-auto max-[768px]:right-[0%] max-[768px]:bottom-[0%] max-[768px]:left-[0%] max-[480px]:h-[42svh]" />
          </div>
          <div className="div-block-12 inset-[0%] absolute">
            <img
              sizes="(max-width: 2000px) 100vw, 2000px"
              srcSet="/home/home-9.jpg 500w, /home/home-10.jpg 800w, /home/home-11.jpg 1080w, /home/home-12.jpg 1600w, /home/backgroundimage-topscreen-iceplatformsbg-webformat.jpg 2000w"
              alt=""
              src="/home/backgroundimage-topscreen-iceplatformsbg-webformat.jpg"
              className="image-6 overflow-clip inset-[0%] aspect-[auto] object-cover object-[50%_50%] w-full max-w-[none] h-full static max-[992px]:object-cover"
            />
          </div>
        </div>
      </div>
      <div className="marquee overflow-hidden z-[499] [grid-column-gap:1rem] bg-[color:var(--darkprimary)] w-full mb-0 pt-[1rem] pb-0 flex relative bottom-[0%] max-[480px]:z-[499] max-[480px]:pt-[.5rem] max-[480px]:pb-[.5rem]">
        <div className="marquee-content scroll [grid-column-gap:1rem] grow-0 shrink-0 basis-auto justify-around min-w-full flex [-webkit-transform:translateZ(0)] [-moz-transform:translateZ(0)] [-ms-transform:translateZ(0)] [-o-transform:translateZ(0)] [transform:translateZ(0)] [-webkit-backface-visibility:hidden] [-moz-backface-visibility:hidden] [-ms-backface-visibility:hidden] [backface-visibility:hidden] [will-change:transform] [transition:none]! [animation:scroll_10s_linear_infinite] max-[769px]:[animation-duration:15s]!">
          <div className="text-block-12 [background-image:linear-gradient(45deg,_var(--blue-accent-darkest),_var(--blue-primary)_21%,_var(--mid-accent-1)_38%,_var(--primary-light)_55%,_var(--blue-primary)_74%,_var(--dark-accent-2)_100%,_white)] text-[color:var(--mid-accent-1)] uppercase [-webkit-text-fill-color:transparent] [-webkit-background-clip:text] [background-clip:text] [font-family:Gluten,_Impact,_sans-serif] text-[length:5.25vw] font-[700] leading-[1]">
            {"We Are All Lofi. We Are All Lofi. "}
          </div>
        </div>
        <div className="marquee-content scroll [grid-column-gap:1rem] grow-0 shrink-0 basis-auto justify-around min-w-full flex [-webkit-transform:translateZ(0)] [-moz-transform:translateZ(0)] [-ms-transform:translateZ(0)] [-o-transform:translateZ(0)] [transform:translateZ(0)] [-webkit-backface-visibility:hidden] [-moz-backface-visibility:hidden] [-ms-backface-visibility:hidden] [backface-visibility:hidden] [will-change:transform] [transition:none]! [animation:scroll_10s_linear_infinite] max-[769px]:[animation-duration:15s]!">
          <div className="text-block-12 [background-image:linear-gradient(45deg,_var(--blue-accent-darkest),_var(--blue-primary)_21%,_var(--mid-accent-1)_38%,_var(--primary-light)_55%,_var(--blue-primary)_74%,_var(--dark-accent-2)_100%,_white)] text-[color:var(--mid-accent-1)] uppercase [-webkit-text-fill-color:transparent] [-webkit-background-clip:text] [background-clip:text] [font-family:Gluten,_Impact,_sans-serif] text-[length:5.25vw] font-[700] leading-[1]">
            {"We Are All Lofi. We Are All Lofi. "}
          </div>
        </div>
      </div>
      <AboutScrollSection />
      <HeroSection />
      <HowToBuyScrollSection />
      <HomeNavSection />
      <HomeNavSection2 />
      <HomeNavSection3 />
      <div className="marquee overflow-hidden z-[499] [grid-column-gap:1rem] bg-[color:var(--darkprimary)] w-full mb-0 pt-[1rem] pb-0 flex relative bottom-[0%] max-[480px]:z-[499] max-[480px]:pt-[.5rem] max-[480px]:pb-[.5rem]">
        <div className="marquee-content scroll [grid-column-gap:1rem] grow-0 shrink-0 basis-auto justify-around min-w-full flex [-webkit-transform:translateZ(0)] [-moz-transform:translateZ(0)] [-ms-transform:translateZ(0)] [-o-transform:translateZ(0)] [transform:translateZ(0)] [-webkit-backface-visibility:hidden] [-moz-backface-visibility:hidden] [-ms-backface-visibility:hidden] [backface-visibility:hidden] [will-change:transform] [transition:none]! [animation:scroll_10s_linear_infinite] max-[769px]:[animation-duration:15s]!">
          <div className="text-block-12 _2 [background-image:linear-gradient(45deg,_var(--blue-accent-darkest),_var(--blue-primary)_21%,_var(--mid-accent-1)_38%,_var(--primary-light)_55%,_var(--blue-primary)_74%,_var(--dark-accent-2)_100%,_white)] text-[color:var(--mid-accent-1)] uppercase [-webkit-text-fill-color:transparent] [-webkit-background-clip:text] [background-clip:text] [font-family:Gluten,_Impact,_sans-serif] text-[length:5.25vw] font-[700] leading-[1] min-[1440px]:ml-2.5">
            Join Us Today. Build Tomorrow.
          </div>
        </div>
        <div className="marquee-content scroll [grid-column-gap:1rem] grow-0 shrink-0 basis-auto justify-around min-w-full flex [-webkit-transform:translateZ(0)] [-moz-transform:translateZ(0)] [-ms-transform:translateZ(0)] [-o-transform:translateZ(0)] [transform:translateZ(0)] [-webkit-backface-visibility:hidden] [-moz-backface-visibility:hidden] [-ms-backface-visibility:hidden] [backface-visibility:hidden] [will-change:transform] [transition:none]! [animation:scroll_10s_linear_infinite] max-[769px]:[animation-duration:15s]!">
          <div className="text-block-12 _2 [background-image:linear-gradient(45deg,_var(--blue-accent-darkest),_var(--blue-primary)_21%,_var(--mid-accent-1)_38%,_var(--primary-light)_55%,_var(--blue-primary)_74%,_var(--dark-accent-2)_100%,_white)] text-[color:var(--mid-accent-1)] uppercase [-webkit-text-fill-color:transparent] [-webkit-background-clip:text] [background-clip:text] [font-family:Gluten,_Impact,_sans-serif] text-[length:5.25vw] font-[700] leading-[1] min-[1440px]:ml-2.5">
            Join Us Today. Build Tomorrow.
          </div>
        </div>
      </div>
      <TokenomicsScrollSection />
      <MerchScrollToSection />
      <Footer />
      <div
        className={
          'w-embed before:content-["_"] before:table before:[grid-column-start:1] before:[grid-row-start:1] before:[grid-column-end:2] before:[grid-row-end:2] after:content-["_"] after:table after:[grid-column-start:1] after:[grid-row-start:1] after:[grid-column-end:2] after:[grid-row-end:2] after:[clear:both]'
        }
      />
      <div
        className={
          'w-embed before:content-["_"] before:table before:[grid-column-start:1] before:[grid-row-start:1] before:[grid-column-end:2] before:[grid-row-end:2] after:content-["_"] after:table after:[grid-column-start:1] after:[grid-row-start:1] after:[grid-column-end:2] after:[grid-row-end:2] after:[clear:both]'
        }
      />
      <div
        style={{ opacity: "0" } as React.CSSProperties}
        className="modalwrapper inset-[0%] z-[100000] bg-[color:#000000bf] flex-col justify-center items-center hidden fixed min-[1440px]:hidden max-[992px]:items-center max-[992px]:hidden max-[768px]:hidden max-[480px]:hidden"
      >
        <ModalSection15 />
        <div
          data-w-id="d0005b6c-eee8-acf9-eb8d-63e12db76952"
          className="closearea inset-[0%] z-[0] fixed [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
        />
      </div>
      <div className="lofi-dashboard-corner fixed bottom-6 right-6 z-[9999] max-w-[calc(100vw_-_48px)] max-[769px]:bottom-5 max-[769px]:right-5 max-[1025px]:min-[769px]:bottom-5.5 max-[1025px]:min-[769px]:right-5.5">
        <button
          className="get-lofi-button gap-3 overflow-hidden py-3 px-5 flex items-center [background:#a8b8ed] text-[color:#1a1a2e] [border:none] rounded-[28px] [font-family:'Gluten',_Impact,_sans-serif] text-[length:16px] font-[600] cursor-pointer [transition:all_0.3s_cubic-bezier(0.4,_0,_0.2,_1)] shadow-[0_4px_16px_rgba(168,_184,_237,_0.3),_0_2px_8px_rgba(0,_0,_0,_0.1)] relative before:inset-0 before:content-[''] before:absolute before:[background:linear-gradient(135deg,_rgba(255,_255,_255,_0.1)_0%,_rgba(255,_255,_255,_0.05)_50%,_rgba(0,_0,_0,_0.05)_100%)] before:opacity-[0] before:[transition:opacity_0.3s_ease] before:pointer-events-none hover:[background:#b5c4f2] hover:[transform:translateY(-2px)] hover:shadow-[0_6px_24px_rgba(168,_184,_237,_0.4),_0_4px_12px_rgba(0,_0,_0,_0.15)] hover:before:opacity-[1] active:[transform:translateY(0px)] active:shadow-[0_2px_8px_rgba(168,_184,_237,_0.3),_0_1px_4px_rgba(0,_0,_0,_0.1)] max-[769px]:gap-2.5 max-[769px]:py-2.5 max-[769px]:px-4 max-[769px]:rounded-[24px] max-[1025px]:min-[769px]:py-[13px] max-[1025px]:min-[769px]:px-5.5 max-[1025px]:min-[769px]:text-[length:15px]"
          id="get-lofi-corner-btn"
          data-lofi-open="swap"
        >
          <div className="icon-container flex items-center justify-center w-7 h-7 [background:rgba(255,_255,_255,_0.25)] [backdrop-filter:blur(10px)] rounded-[14px] [border:1px_solid_rgba(255,_255,_255,_0.18)] shadow-[0_2px_8px_rgba(26,_26,_46,_0.1)] [transition:all_0.3s_ease] max-[769px]:w-6 max-[769px]:h-6 max-[769px]:rounded-[12px]">
            <img
              src="/navigation2/swapiconmain.png"
              alt="Swap"
              className="swap-icon w-4 h-4 [transition:transform_0.3s_ease] object-contain [filter:brightness(0.2)_contrast(1.2)] max-[769px]:w-3.5 max-[769px]:h-3.5"
            />
          </div>
          <span className="button-text text-[length:16px] font-[600] tracking-[0.5px] max-[769px]:text-[length:14px]">
            Get LOFI
          </span>
        </button>
      </div>
    </>
  );
}
