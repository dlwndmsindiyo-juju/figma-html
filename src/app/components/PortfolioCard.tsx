interface PortfolioCardProps {
  image: string;
  title?: string;
  description?: string;
}

export function PortfolioCard({ image, title = "SERVICE", description = "LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM" }: PortfolioCardProps) {
  return (
    <div className="flex flex-col gap-[20px] items-center w-full max-w-[368px]">
      <div className="flex h-[320px] items-start relative w-full overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#ffc800] inset-0" />
          <img alt={title} className="absolute max-w-none object-cover size-full object-center" src={image} />
        </div>
      </div>
      <div className="h-[151px] w-full">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="flex flex-col gap-[10px] items-center justify-center px-[20px] py-0 size-full text-center">
            <p className="text-[25px] text-black">{title}</p>
            <p className="text-[#575555] text-[15px] leading-[1.6]">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
