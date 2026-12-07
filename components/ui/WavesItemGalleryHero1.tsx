export type WavesItemGalleryHero1Props = {
  image: string;
  imageSrcSet: string;
  image2: string;
  imageSrcSet2: string;
  image22: string;
  imageSrcSet22: string;
};

export default function WavesItemGalleryHero1({
  image,
  imageSrcSet,
  image2,
  imageSrcSet2,
  image22,
  imageSrcSet22,
}: WavesItemGalleryHero1Props) {
  return (
    <div className="waves-item-gallery-hero-1 [grid-column-gap:20px] [grid-row-gap:20px] flex-col justify-center items-center flex">
      <div className="waves-image-wrap-hero-1 overflow-hidden rounded-[5px] w-full h-102.5 max-[992px]:w-42.5 max-[992px]:h-80 max-[768px]:w-[195px] max-[480px]:w-[46vw]">
        <img
          src={image}
          loading="lazy"
          srcSet={imageSrcSet}
          sizes="(max-width: 1080px) 100vw, 1080px"
          alt=""
          className="waves-image-hero-1 [border:2px_solid_var(--primary-light)] object-cover rounded-[5px] w-full h-full max-[992px]:object-cover max-[992px]:object-[50%_50%]"
        />
      </div>
      <div className="waves-image-wrap-hero-1 overflow-hidden rounded-[5px] w-full h-102.5 max-[992px]:w-42.5 max-[992px]:h-80 max-[768px]:w-[195px] max-[480px]:w-[46vw]">
        <img
          src={image2}
          loading="lazy"
          srcSet={imageSrcSet2}
          sizes="(max-width: 1080px) 100vw, 1080px"
          alt=""
          className="waves-image-hero-1 [border:2px_solid_var(--primary-light)] object-cover rounded-[5px] w-full h-full max-[992px]:object-cover max-[992px]:object-[50%_50%]"
        />
      </div>
      <div className="waves-image-wrap-hero-1 overflow-hidden rounded-[5px] w-full h-102.5 max-[992px]:w-42.5 max-[992px]:h-80 max-[768px]:w-[195px] max-[480px]:w-[46vw]">
        <img
          src={image22}
          loading="lazy"
          srcSet={imageSrcSet22}
          sizes="(max-width: 1080px) 100vw, 1080px"
          alt=""
          className="waves-image-hero-1 [border:2px_solid_var(--primary-light)] object-cover rounded-[5px] w-full h-full max-[992px]:object-cover max-[992px]:object-[50%_50%]"
        />
      </div>
    </div>
  );
}
