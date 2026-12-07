import ModalSection from "@/components/home/ModalSection";

export default function AboutScrollSection() {
  return (
    <div
      id="AboutScroll"
      className="section hero-section overflow-hidden [background-image:linear-gradient(180deg,_var(--darkprimary),_#1e1b19_44%,_var(--blue-primary))] [border-bottom:4px_solid_#000] pt-0 pb-0 relative [background-position:0_0,_50%] [background-repeat:repeat,_no-repeat] [background-size:auto,_cover] [background-attachment:scroll,_scroll] [border-bottom-style:none] min-h-[100svh] min-[1440px]:overflow-visible min-[1440px]:[background-position:0_0,_50%_100%] min-[1440px]:[background-repeat:repeat,_no-repeat] min-[1440px]:[background-size:auto,_cover] min-[1440px]:[background-attachment:scroll,_scroll] min-[1440px]:min-h-[100svh] min-[1440px]:pt-0 max-[992px]:overflow-visible max-[992px]:pt-37.5 max-[992px]:[background-position:0_0,_100%] max-[992px]:[background-repeat:repeat,_no-repeat] max-[992px]:[background-size:auto,_auto] max-[992px]:[background-attachment:scroll,_scroll] max-[480px]:overflow-clip max-[480px]:pt-15"
    >
      <div className="container w-[95vw] max-w-350 ml-auto mr-auto min-[1440px]:mt-0 max-[992px]:w-[95vw] max-[480px]:w-[95vw]">
        <div className="grid-hero [grid-column-gap:30px] [grid-row-gap:30px] grid-rows-[auto] grid-cols-[1fr_1fr] [grid-auto-columns:1fr] items-center [justify-items:stretch] mb-0 grid min-[1440px]:relative min-[1440px]:top-10 max-[992px]:[grid-row-gap:30px] max-[992px]:grid-cols-[1fr] max-[992px]:[grid-auto-flow:row] max-[768px]:[grid-row-gap:80px] max-[768px]:flex-col max-[768px]:flex-nowrap max-[768px]:flex max-[480px]:flex-col max-[480px]:flex-nowrap max-[480px]:block">
          <ModalSection />
          <div
            id="w-node-_2fb4acda-b349-983e-c03a-bb4a412195e6-aff75e3c"
            className="hero-image-wrapper relative [justify-self:center] min-[1440px]:w-auto min-[1440px]:static max-[768px]:ml-auto max-[768px]:mr-auto max-[480px]:w-full max-[480px]:bottom-0"
          >
            <img
              src="/about-scroll/lofi-section2-animationcutout-car.png"
              alt=""
              data-w-id="d82f9f6e-0269-0fc0-07f6-5c473ddc4a75"
              sizes="(max-width: 950px) 100vw, 950px"
              srcSet="/about-scroll/lofi-section2-animationcutout-car-p-500.png 500w, /about-scroll/lofi-section2-animationcutout-car.png 950w"
              className="topimage text-[color:var(--darkprimary)] w-auto [transition:all_.35s] relative top-[22rem] min-[1440px]:w-[65rem] min-[1440px]:max-w-[none] min-[1440px]:block min-[1440px]:top-[12rem] min-[1440px]:left-0 max-[992px]:max-w-200 max-[992px]:top-[-10rem] max-[992px]:left-[15rem] max-[480px]:max-w-full max-[480px]:top-[-8rem] max-[480px]:left-[10rem]"
            />
            <div className="ascendwrapper overflow-hidden bg-[color:#fff0] [border:1px_#000] rounded-[30%] flex-row flex-nowrap justify-center items-center w-auto h-auto flex absolute top-[-50%] left-[0%] max-[992px]:pointer-events-none max-[992px]:flex" />
          </div>
        </div>
      </div>
    </div>
  );
}
