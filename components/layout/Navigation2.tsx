import NavigationItems2 from "@/components/layout/NavigationItems2";

export default function Navigation2() {
  return (
    <div
      data-collapse="medium"
      data-animation="default"
      data-duration="400"
      data-easing="ease"
      data-easing2="ease"
      role="banner"
      className={
        'navigation-2 w-nav py-[5px] px-[1rem] fixed [background:#dddddd] z-[1000] [-webkit-backdrop-filter:blur(15px)] [backdrop-filter:blur(15px)] bg-[color:#a0d8ff87] [background-image:linear-gradient(#96c5ff4d,_#d5f3ff66)] [border-bottom:2px_solid_#eff8ff] items-center flex top-[0%] right-[0%] bottom-auto left-[0%] before:content-["_"] before:table before:[grid-column-start:1] before:[grid-row-start:1] before:[grid-column-end:2] before:[grid-row-end:2] after:content-["_"] after:table after:[grid-column-start:1] after:[grid-row-start:1] after:[grid-column-end:2] after:[grid-row-end:2] after:[clear:both] min-[1440px]:pl-[4rem] min-[1440px]:pr-[4rem] max-[992px]:py-2.5 max-[992px]:px-10 max-[768px]:p-2.5 max-[480px]:py-[5px] max-[480px]:px-[15px]'
      }
      {...{ bind: "18638a64-158e-82a5-ef35-2151b27a4e25" }}
    >
      <div className="navigation-wrap-2 grow shrink basis-[0%] justify-between items-center flex relative w-full min-[1440px]:max-w-462.5 min-[1440px]:ml-auto min-[1440px]:mr-auto max-[992px]:bg-[color:#a0d8ff00]">
        <a
          href="#"
          className="logo-link-2 max-[768px]:pl-0 relative [float:left] no-underline text-[color:#333333] z-[1] hover:opacity-[.8] active:opacity-[.7]"
        >
          <img
            width="108"
            src="/navigation2/lofiheader-footer-final.png"
            alt=""
            className="logo-image-2 w-37.5 [transition:all_.25s] block hover:[transform:translate(0,_-2px)] min-[1440px]:w-55 max-[992px]:w-37.5 max-[480px]:w-25"
          />
        </a>
        <div className="menu-2 inset-[0%] z-[0] flex-col flex-nowrap justify-center items-center flex relative grow shrink basis-[0%] max-w-[calc(100%_-_300px)] max-[992px]:ml-7.5 max-[992px]:static max-[480px]:ml-[15px] max-[769px]:max-w-[calc(100%_-_200px)]">
          <NavigationItems2 />
          <div className="menu-button-3 w-nav-button p-4.5 relative [float:right] text-[length:24px] hidden cursor-pointer [-webkit-tap-highlight-color:rgba(0,_0,_0,_0)] [tap-highlight-color:rgba(0,_0,_0,_0)] select-none focus:[outline:0] max-[992px]:p-0 max-[480px]:grow-0 max-[480px]:shrink-0 max-[480px]:basis-auto">
            <img
              width="22"
              src="/navigation2/menuicon.svg"
              alt=""
              className="menu-icon-2 max-[992px]:w-10 max-[992px]:block max-[768px]:w-[35px] max-[480px]:w-[25px]"
            />
          </div>
          <a
            href="https://mysticyetissui.lofitheyeti.com/"
            target="_blank"
            className="button blue overflow-hidden py-[5px] px-5 max-w-full inline-block [border:2px_none_var(--primary-light)] bg-[color:var(--mid-accent-1)] text-[color:var(--dark-accent-1)] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:1.5rem] font-[400] [transition:all_0.2s_cubic-bezier(0.4,_0,_0.2,_1)] shadow-[none] text-center tracking-[1px] [-webkit-text-stroke-width:0px] uppercase rounded-[5px] grow-0 shrink-0 basis-auto self-center min-w-auto leading-[1] no-underline border-solid border-[length:2px] border-[color:var(--dark-accent-1)] mb-[5px] [transform:translateZ(0)] [will-change:transform,_box-shadow] relative hover:text-[color:var(--primary-light)] hover:border-[color:var(--primary-light)] hover:[transform:translateY(-2px)] min-[1440px]:text-[length:1rem] max-[992px]:mt-2.5 max-[992px]:hidden max-[480px]:hover:bg-[color:var(--primary-light)] active:[transform:translateY(0)] active:duration-[0.1s] before:content-[''] before:absolute before:top-[50%] before:left-[50%] before:w-0 before:h-0 before:[background:rgba(255,_255,_255,_0.3)] before:[transform:translate(-50%,_-50%)] before:[transition:width_0.6s,_height_0.6s] active:before:w-75 active:before:h-75"
          >
            <div className="text-block-10 [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:1.15rem] font-[300] leading-[1] inline max-[992px]:text-[length:1.1rem]">
              Mystic Yetis NFTs
            </div>
          </a>
        </div>
        <div className="wallet-actions-container gap-2 flex items-center ml-auto shrink-0">
          <button
            id="nav-swap-button"
            className={
              "nav-swap-icon-btn gap-[1px] overflow-visible p-1 [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! hidden! flex-col items-center justify-center w-12 h-12 bg-[color:var(--dark-accent-1)] [border:2px_solid_var(--dark-accent-1)] rounded-[5px] cursor-pointer [transition:all_0.35s] relative opacity-[0] [transform:scale(0.8)] [vertical-align:middle] [animation-name:none]! [animation-duration:0s]! [animation-fill-mode:none]! [transition-property:transform,_opacity]! duration-[0.35s]! max-[769px]:p-[3px] max-[769px]:w-10.5 max-[769px]:h-10.5 max-[769px]:ml-1.5 max-[481px]:p-[3px] max-[481px]:w-10 max-[481px]:h-10 max-[481px]:ml-[5px] active:[transform:none]! active:bg-[color:var(--dark-accent-1)]! active:border-[color:var(--dark-accent-1)]! active:shadow-[none]! focus:[transform:none]! focus:bg-[color:var(--dark-accent-1)]! focus:border-[color:var(--dark-accent-1)]! focus:shadow-[none]! before:hidden! before:content-[\"\"]! before:[animation-name:none]! before:[animation-duration:0s]! before:[animation-fill-mode:none]! before:[transition-property:transform,_opacity]! before:duration-[0.35s]! before:invisible! before:w-0! before:h-0! before:absolute! before:pointer-events-none! after:hidden! after:content-[\"\"]! after:[animation-name:none]! after:[animation-duration:0s]! after:[animation-fill-mode:none]! after:[transition-property:transform,_opacity]! after:duration-[0.35s]! after:invisible! after:w-0! after:h-0! after:absolute! after:pointer-events-none!"
            }
            data-lofi-open="swap"
            style={{ display: "none" } as React.CSSProperties}
          >
            <span
              className={
                "nav-swap-text p-0 m-0 [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:7px]! font-[600] text-[color:var(--primary-light)]! uppercase tracking-[0] leading-[1] block! whitespace-nowrap [animation-name:none]! [animation-duration:0s]! [animation-fill-mode:none]! [transition-property:transform,_opacity]! duration-[0.35s]! visible! opacity-[1]! [text-indent:0]! before:hidden! before:[animation-name:none]! before:[animation-duration:0s]! before:[animation-fill-mode:none]! before:[transition-property:transform,_opacity]! before:duration-[0.35s]! before:content-[\"\"]! before:invisible! before:w-0! before:h-0! before:absolute! before:pointer-events-none! after:hidden! after:[animation-name:none]! after:[animation-duration:0s]! after:[animation-fill-mode:none]! after:[transition-property:transform,_opacity]! after:duration-[0.35s]! after:content-[\"\"]! after:invisible! after:w-0! after:h-0! after:absolute! after:pointer-events-none!"
              }
            >
              SWAP
            </span>
            <img
              src="/navigation2/swapiconmain.png"
              alt="Swap"
              className="nav-swap-icon [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! [filter:brightness(60%)] w-5 h-5 block mt-0 [transition:transform_0.35s] [animation-name:none]! [animation-duration:0s]! [animation-fill-mode:none]! [transition-property:transform,_opacity]! duration-[0.35s]! max-[769px]:w-4.5 max-[769px]:h-4.5 max-[481px]:w-[17px] max-[481px]:h-[17px] before:[animation-name:none]! before:[animation-duration:0s]! before:[animation-fill-mode:none]! before:[transition-property:transform,_opacity]! before:duration-[0.35s]! after:[animation-name:none]! after:[animation-duration:0s]! after:[animation-fill-mode:none]! after:[transition-property:transform,_opacity]! after:duration-[0.35s]!"
            />
          </button>
          <a
            id="btn-wallet-connect"
            href="https://mysticyetissui.lofitheyeti.com/"
            role="button"
            className="button-wallet-connect max-w-full inline-block [border:2px_solid_var(--blue-accent-darkest)] bg-[color:var(--blue-accent-darkest)] text-[color:var(--primary-light)] rounded-[5px] pt-3 pr-5 pb-2.5 pl-5 [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:1rem] font-[700] no-underline [transition:all_.35s] [vertical-align:middle] ml-0 hover:border-[color:var(--darkprimary)] hover:bg-[color:var(--darkprimary)] hover:shadow-[5px_5px_0_0_var(--mid-accent-1)] hover:text-[color:var(--primary-light)] max-[992px]:py-3 max-[992px]:px-5 max-[768px]:py-3 max-[768px]:px-4.5 max-[768px]:text-[length:1.8rem] max-[768px]:leading-[2.2rem] max-[480px]:pt-[7px] max-[480px]:pr-[7px] max-[480px]:pb-[5px] max-[480px]:pl-[7px]"
          >
            <div className="buttontext leading-[1.25rem] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! max-[768px]:text-[length:.85rem] max-[768px]:leading-[1rem] max-[480px]:text-center max-[480px]:text-[length:.75rem]">
              Connect Wallet
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
