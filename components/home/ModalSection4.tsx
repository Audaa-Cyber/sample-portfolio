export default function ModalSection4() {
  return (
    <div
      id="w-node-_9b9aa005-6f57-3772-6b5f-8d246b775514-aff75e3c"
      className="modal-wrapper [border:2px_solid_var(--primary-light)] shadow-[0_0_20px_-5px_var(--primary-light)] [-webkit-backdrop-filter:blur(5px)] [backdrop-filter:blur(5px)] bg-[color:#3e342e00] [background-image:linear-gradient(225deg,_#a8b8ed47,_#4a516d4a)] rounded-[5px] flex-col justify-start items-start flex [grid-area:span_1_/_span_2_/_span_1_/_span_2] [justify-self:center] min-[1440px]:shadow-[0_2px_30px_-10px_var(--primary-light)] min-[1440px]:[-webkit-backdrop-filter:blur(8px)] min-[1440px]:[backdrop-filter:blur(8px)] min-[1440px]:[grid-area:span_1_/_span_1_/_span_1_/_span_1] min-[1440px]:[justify-self:center] max-[992px]:col-[1_/_-1]! max-[992px]:w-full! max-[992px]:block! min-[991px]:max-[1441px]:block! min-[991px]:max-[1441px]:grow-0! min-[991px]:max-[1441px]:shrink-0! min-[991px]:max-[1441px]:basis-auto! min-[991px]:max-[1441px]:w-full! min-[991px]:max-[1441px]:max-w-full! min-[991px]:max-[1441px]:col-[2] min-[991px]:max-[1441px]:row-[1]"
    >
      <div className="modal-body p-5 flex-col grow-0 shrink basis-auto justify-between items-start flex relative [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! max-[992px]:p-6 max-[768px]:p-6 max-[480px]:p-5">
        <div className="container-width-medium w-full max-w-192 ml-auto mr-auto relative [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!">
          <div className="div-block-9 [grid-column-gap:15px] [grid-row-gap:15px] justify-between mb-5 flex [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! max-[992px]:mb-2.5 max-[768px]:mb-2.5 max-[480px]:flex-col max-[480px]:flex-nowrap max-[480px]:block">
            <h1 className="heading-jumbo my-0 mx-auto text-[color:var(--primary-light)] [text-shadow:3px_2px_0_var(--dark-accent-2)] grow shrink basis-[0%] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:1.35rem] font-[600] leading-[.9] uppercase [word-break:break-all] max-[992px]:text-[length:1.25rem] max-[480px]:leading-[1.1]">
              2. Get Some $Sui
            </h1>
          </div>
          <div className="paragraph text-[color:var(--primary-light)] [text-shadow:1px_1px_1px_var(--dark-accent-2)] mb-2.5 [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:1.15rem] font-[300] leading-[1.35] max-[768px]:text-[length:1rem] max-[480px]:text-[length:.95rem] max-[480px]:leading-[1.5]">
            {
              "Have $SUI in your wallet to switch to $LOFI. If you don't have any $SUI, don't worry. We recommend using the "
            }
            <a
              href="https://simpleswap.io/?ref=ffb4d01e3d7a"
              target="_blank"
              className="[font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
            >
              SimpleSwap.io
            </a>
            {
              " widget below to swap for $SUI or swap any cryptocurrency diretly into $LOFI. You just need a Sui wallet address."
            }
          </div>
          <div className="[font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!">
            <div
              className={
                "w-embed before:content-[\"_\"] before:table before:[grid-column-start:1] before:[grid-row-start:1] before:[grid-column-end:2] before:[grid-row-end:2] after:content-[\"_\"] after:table after:[grid-column-start:1] after:[grid-row-start:1] after:[grid-column-end:2] after:[grid-row-end:2] after:[clear:both] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
              }
            >
              <iframe
                id="simpleswap-frame"
                name="SimpleSwap Widget"
                width="100%"
                height="350"
                src="https://simpleswap.io/widget/385f9130-695a-4949-a919-6cce096b4251"
                frameBorder="0"
                allow="cross-origin-isolated"
                className="[font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
