export default function ModalSection() {
  return (
    <div className="modal-wrapper [border:2px_solid_var(--primary-light)] shadow-[0_0_20px_-5px_var(--primary-light)] [-webkit-backdrop-filter:blur(5px)] [backdrop-filter:blur(5px)] bg-[color:#3e342e00] [background-image:linear-gradient(225deg,_#a8b8ed47,_#4a516d4a)] rounded-[5px] flex-col justify-start items-start flex min-[1440px]:shadow-[0_2px_30px_-10px_var(--primary-light)] min-[1440px]:[-webkit-backdrop-filter:blur(8px)] min-[1440px]:[backdrop-filter:blur(8px)]">
      <div className="modal-body p-5 flex-col grow-0 shrink basis-auto justify-between items-start flex relative [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! max-[992px]:p-6 max-[768px]:p-6 max-[480px]:p-5">
        <div className="container-width-medium w-full max-w-192 ml-auto mr-auto relative [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!">
          <div className="div-block-9 [grid-column-gap:15px] [grid-row-gap:15px] justify-between mb-5 flex [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! max-[992px]:mb-2.5 max-[768px]:mb-2.5 max-[480px]:flex-col max-[480px]:flex-nowrap max-[480px]:block">
            <h1 className="heading-jumbo my-0 mx-auto text-[color:var(--primary-light)] [text-shadow:3px_2px_0_var(--dark-accent-2)] grow shrink basis-[0%] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:1.35rem] font-[600] leading-[.9] uppercase [word-break:normal] max-[992px]:text-[length:1.25rem] max-[480px]:leading-[1.1] max-[480px]:[word-break:normal]">
              Embrace Your Inner Yeti
            </h1>
          </div>
          <div className="paragraph text-[color:var(--primary-light)] [text-shadow:1px_1px_1px_var(--dark-accent-2)] mb-2.5 [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:1.15rem] font-[300] leading-[1.35] max-[768px]:text-[length:1rem] max-[480px]:text-[length:.95rem] max-[480px]:leading-[1.5]">
            {
              "Born again in the 21st century, Lofi embodies optimism, courage, and vision for a better tomorrow. Lofi is not just an avatar for a new dawn in finance, but a movement. Lofi represents a collective mission to build a thriving, forward-thinking ecosystem on the "
            }
            <strong className="[font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!">Sui blockchain</strong>.
            Together, we are Lofi. Together, we are building the future. The future of decentralized finance is
            bright–build it with us.
          </div>
        </div>
      </div>
    </div>
  );
}
