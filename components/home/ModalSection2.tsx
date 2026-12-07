export default function ModalSection2() {
  return (
    <div
      className="modal-wrapper [border:2px_solid_var(--primary-light)] shadow-[0_0_20px_-5px_var(--primary-light)] [-webkit-backdrop-filter:blur(5px)] [backdrop-filter:blur(5px)] bg-[color:#3e342e00] [background-image:linear-gradient(225deg,_#a8b8ed47,_#4a516d4a)] rounded-[5px] flex-col justify-start items-start flex min-[1440px]:shadow-[0_2px_30px_-10px_var(--primary-light)] min-[1440px]:[-webkit-backdrop-filter:blur(8px)] min-[1440px]:[backdrop-filter:blur(8px)] hover:[transform:translateY(-2px)] hover:shadow-[0_15px_40px_rgba(0,_0,_0,_0.4),_0_0_60px_rgba(138,_138,_237,_0.2)]"
      style={
        {
          background: "linear-gradient(135deg, rgba(31, 38, 79, 0.95) 0%, rgba(79, 118, 255, 0.15) 100%)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(138, 138, 237, 0.3)",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3), 0 0 40px rgba(138, 138, 237, 0.1)",
          padding: "0",
          margin: "0",
          transition: "all 0.3s ease",
          overflow: "hidden",
        } as React.CSSProperties
      }
    >
      <div
        className="modal-body p-5 flex-col grow-0 shrink basis-auto justify-between items-start flex relative [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! max-[992px]:p-6 max-[768px]:p-6 max-[480px]:p-5 max-[769px]:py-5! max-[769px]:px-4! max-[481px]:py-4! max-[481px]:px-3!"
        style={{ padding: "32px 36px" } as React.CSSProperties}
      >
        <div
          style={
            {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "24px",
              gap: "40px",
            } as React.CSSProperties
          }
          className="[font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
        >
          <h3
            className="heading-jumbo my-0 mx-auto text-[color:var(--primary-light)] [text-shadow:3px_2px_0_var(--dark-accent-2)] grow shrink basis-[0%] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:1.35rem] font-[600] leading-[.9] uppercase [word-break:break-all] max-[992px]:text-[length:1.25rem] max-[480px]:leading-[1.1] max-[769px]:text-[length:1.1rem]! max-[769px]:whitespace-normal! max-[481px]:text-[length:0.95rem]!"
            style={
              {
                margin: "0",
                fontSize: "1.5rem",
                background: "linear-gradient(135deg, #ffffff 0%, #a8b8ed 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                wordWrap: "normal",
                wordBreak: "normal",
                whiteSpace: "nowrap",
              } as React.CSSProperties
            }
          >
            Mystic Yetis NFTs
          </h3>
          <a
            href="https://mysticyetissui.lofitheyeti.com/"
            target="_blank"
            className="button blue overflow-hidden py-4 px-6 [border:4px_solid_var(--darkprimary)] bg-[color:var(--mid-accent-1)] text-[color:var(--darkprimary)] [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! text-[length:2rem] font-[700] [transition:all_0.2s_cubic-bezier(0.4,_0,_0.2,_1)] [transform:translateZ(0)] [will-change:transform,_box-shadow] relative hover:bg-[color:var(--darkprimary)] hover:shadow-[0_4px_12px_rgba(168,_184,_237,_0.2)] hover:text-[color:var(--primary-light)] hover:[transform:translateY(-2px)] max-[992px]:py-3 max-[992px]:px-5 max-[768px]:py-3 max-[768px]:px-4.5 max-[768px]:text-[length:1.8rem] max-[768px]:leading-[2.2rem] active:[transform:translateY(0)] active:duration-[0.1s] before:content-[''] before:absolute before:top-[50%] before:left-[50%] before:w-0 before:h-0 before:rounded-[50%] before:[background:rgba(255,_255,_255,_0.3)] before:[transform:translate(-50%,_-50%)] before:[transition:width_0.6s,_height_0.6s] active:before:w-75 active:before:h-75 max-[769px]:py-1.5! max-[769px]:px-4! max-[769px]:text-[length:0.8rem]! max-[481px]:py-[5px]! max-[481px]:px-3! max-[481px]:text-[length:0.75rem]! max-[481px]:rounded-[12px]!"
            style={
              {
                padding: "10px 24px",
                fontSize: "0.9rem",
                margin: "0",
                background: "linear-gradient(135deg, #4F76FF 0%, #8A8AED 100%)",
                border: "none",
                borderRadius: "15px",
                transition: "all 0.3s ease",
                textDecoration: "none",
                display: "inline-block",
                flexShrink: "0",
              } as React.CSSProperties
            }
          >
            {" Buy Now "}
          </a>
        </div>
        <div
          className="nft-grid [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! min-[1000px]:max-[1441px]:gap-4! min-[1000px]:max-[1441px]:grid-cols-[1fr]! max-[769px]:gap-2! max-[769px]:grid-cols-[repeat(3,_1fr)]! max-[481px]:gap-1.5! max-[481px]:grid-cols-[repeat(3,_1fr)]!"
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "24px",
              marginTop: "4px",
            } as React.CSSProperties
          }
        >
          <div
            className="nft-item [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! rounded-[12px] min-[1000px]:max-[1441px]:my-0! min-[1000px]:max-[1441px]:mx-auto! min-[1000px]:max-[1441px]:max-w-112.5! max-[769px]:border-[length:1px]! max-[481px]:rounded-[8px]!"
            style={
              {
                position: "relative",
                overflow: "hidden",
                borderRadius: "12px",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                background: "rgba(255, 255, 255, 0.05)",
                transition: "all 0.3s ease",
                cursor: "pointer",
              } as React.CSSProperties
            }
          >
            <img
              src={
                "https://img.tradeport.gg/?url=https%3A%2F%2Fwalrus.tusky.io%2F8Ju3b0UARYOjIiZXNfHMqTdp655fqfnT-pu-VtQwNds&profile=2dee0596-42f7-46e7-a197-d40da2991c22&mime-type=image"
              }
              alt="Mystic Yeti #1"
              style={{ width: "100%", height: "auto", display: "block" } as React.CSSProperties}
              className="[font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
            />
          </div>
          <div
            className="nft-item [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! rounded-[12px] min-[1000px]:max-[1441px]:my-0! min-[1000px]:max-[1441px]:mx-auto! min-[1000px]:max-[1441px]:max-w-112.5! max-[769px]:border-[length:1px]! max-[481px]:rounded-[8px]!"
            style={
              {
                position: "relative",
                overflow: "hidden",
                borderRadius: "12px",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                background: "rgba(255, 255, 255, 0.05)",
                transition: "all 0.3s ease",
                cursor: "pointer",
              } as React.CSSProperties
            }
          >
            <img
              src={
                "https://img.tradeport.gg/?url=https%3A%2F%2Fwalrus.tusky.io%2F86mVGLI1Kv1_2URt4_ZFHq88lJw_eew2KUjjKpLJ1s0&profile=2dee0596-42f7-46e7-a197-d40da2991c22&mime-type=image"
              }
              alt="Mystic Yeti #2"
              style={{ width: "100%", height: "auto", display: "block" } as React.CSSProperties}
              className="[font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
            />
          </div>
          <div
            className="nft-item [font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]! rounded-[12px] min-[1000px]:max-[1441px]:my-0! min-[1000px]:max-[1441px]:mx-auto! min-[1000px]:max-[1441px]:max-w-112.5! max-[769px]:border-[length:1px]! max-[481px]:rounded-[8px]!"
            style={
              {
                position: "relative",
                overflow: "hidden",
                borderRadius: "12px",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                background: "rgba(255, 255, 255, 0.05)",
                transition: "all 0.3s ease",
                cursor: "pointer",
              } as React.CSSProperties
            }
          >
            <img
              src={
                "https://img.tradeport.gg/?url=https%3A%2F%2Fwalrus.tusky.io%2FK_GL68vp4dnh_ZNRg8tLKuCdrveaJ24iNw5x1nlM0Eo&profile=2dee0596-42f7-46e7-a197-d40da2991c22&mime-type=image"
              }
              alt="Mystic Yeti #3"
              style={{ width: "100%", height: "auto", display: "block" } as React.CSSProperties}
              className="[font-family:'Gluten',_'Impact',_'Arial_Black',_sans-serif]!"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
