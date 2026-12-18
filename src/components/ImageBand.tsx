import Image from "next/image";

const BAND_SRC =
  "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=2000&q=80";

export function ImageBand() {
  return (
    <div className="image-band">
      <Image
        src={BAND_SRC}
        alt="Glass office towers"
        fill
        sizes="100vw"
        className="object-cover object-[center_40%]"
      />
    </div>
  );
}
