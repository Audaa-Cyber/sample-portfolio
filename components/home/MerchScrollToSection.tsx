import ModalSection14 from "@/components/home/ModalSection14";

export default function MerchScrollToSection() {
  return (
    <div
      id="MerchScrollToSection"
      className="section hero-section overflow-hidden [background-image:linear-gradient(180deg,_#2f5476_1%,_#6188d6_36%,_var(--grey-primary)_92%)] [border-bottom:4px_solid_#000] pt-0 pb-0 relative [background-position:0_0,_50%] [background-repeat:repeat,_no-repeat] [background-size:auto,_cover] [background-attachment:scroll,_scroll] [border-bottom-style:none] min-h-[100svh] justify-center items-center flex min-[1440px]:overflow-visible min-[1440px]:[background-position:0_0,_50%_100%] min-[1440px]:[background-repeat:repeat,_no-repeat] min-[1440px]:[background-size:auto,_cover] min-[1440px]:[background-attachment:scroll,_scroll] min-[1440px]:min-h-[100svh] min-[1440px]:pt-0 max-[992px]:overflow-visible max-[992px]:pt-[4rem] max-[992px]:pb-[4rem] max-[992px]:[background-position:0_0,_100%] max-[992px]:[background-repeat:repeat,_no-repeat] max-[992px]:[background-size:auto,_auto] max-[992px]:[background-attachment:scroll,_scroll] max-[992px]:min-h-auto max-[480px]:overflow-clip max-[480px]:pt-[2rem] max-[480px]:[background-image:linear-gradient(180deg,_#33597f,_var(--grey-primary)_51%)] max-[480px]:pb-[2rem]"
    >
      <div className="container addmargin w-[95vw] max-w-350 ml-auto mr-auto mt-[10rem] mb-[8rem] max-[992px]:w-[95vw] max-[992px]:mt-[2rem] max-[992px]:mb-[4rem] max-[480px]:w-[95vw]">
        <div className="grid-hero _2 merch [grid-column-gap:30px] [grid-row-gap:30px] grid-rows-[auto] grid-cols-[1fr_1fr] [grid-auto-columns:1fr] items-center [justify-items:stretch] mb-0 grid min-[1440px]:relative min-[1440px]:top-10 max-[992px]:[grid-row-gap:20px] max-[992px]:grid-cols-[1fr_1fr] max-[992px]:[grid-auto-flow:row] max-[992px]:[grid-column-gap:20px] max-[992px]:flex max-[768px]:[grid-row-gap:80px] max-[768px]:flex-col max-[768px]:flex-nowrap max-[768px]:flex max-[480px]:flex-col max-[480px]:flex-nowrap max-[480px]:flex">
          <div
            id="w-node-f6ae28c3-04a0-604a-53fa-2b2e602963eb-aff75e3c"
            className="hero-image-wrapper merch relative [grid-area:span_4_/_span_1_/_span_4_/_span_1] [align-self:start] [justify-self:center] min-[1440px]:w-auto min-[1440px]:static max-[768px]:ml-auto max-[768px]:mr-auto max-[480px]:w-full max-[480px]:bottom-0 max-[992px]:[grid-area:span_3_/_span_2_/_span_3_/_span_2] max-[992px]:[align-self:start] max-[992px]:[justify-self:center]"
          >
            <h1 className="heading-jumbo merch text-[color:var(--primary-light)] [text-shadow:3px_2px_0_var(--dark-accent-2)] grow shrink basis-[0%] mt-0 mr-auto mb-5 ml-auto [font-family:Gluten,_Impact,_sans-serif] text-[length:5rem] font-[400] leading-[.9] text-center uppercase max-[992px]:text-[length:3rem] max-[768px]:text-[length:5rem] max-[480px]:text-[length:2rem] max-[480px]:leading-[1.1]">
              Lofi Merch Now Available
            </h1>
            <img
              src="/merch-scroll-to/lofinewgear2.jpg"
              alt=""
              sizes="(max-width: 1280px) 100vw, 1280px"
              srcSet="/merch-scroll-to/lofinewgear2-p-500.jpg 500w, /merch-scroll-to/lofinewgear2-p-800.jpg 800w, /merch-scroll-to/lofinewgear2-p-1080.jpg 1080w, /merch-scroll-to/lofinewgear2.jpg 1280w"
              loading="lazy"
              className="gifmerch [border:2px_solid_var(--darkprimary)] rounded-[5px] w-[50svw] max-w-full max-[768px]:w-auto max-[768px]:block max-[480px]:w-full"
            />
            <div className="ascendwrapper overflow-hidden bg-[color:#fff0] [border:1px_#000] rounded-[30%] flex-row flex-nowrap justify-center items-center w-auto h-auto flex absolute top-[-50%] left-[0%] max-[992px]:pointer-events-none max-[992px]:flex" />
          </div>
          <ModalSection14 />
        </div>
      </div>
    </div>
  );
}
