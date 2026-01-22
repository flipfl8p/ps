import Image from "next/image"

export function HeroImage() {
  return (
    <div className="relative w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-[3/2] overflow-hidden rounded-xl bg-card">
      <Image
        src="/images/iphone-14-cracked-screen.jpg"
        alt="iPhone 14 with cracked screen requiring replacement"
        fill
        className="object-cover"
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
      />
    </div>
  )
}
