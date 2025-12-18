interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeader({ title, subtitle = "LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET", light = false }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-[10px] items-center justify-center w-full">
      <h2 className={`text-[40px] text-center ${light ? 'text-white' : 'text-black'}`}>
        {title}
      </h2>
      <p className={`text-[16px] text-center ${light ? 'text-white' : 'text-[#575555]'}`}>
        {subtitle}
      </p>
    </div>
  );
}
