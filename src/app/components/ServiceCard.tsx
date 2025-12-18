import svgPaths from "../../imports/svg-5vjedk3zg1";

type IconType = 'cart' | 'note' | 'settings';

interface ServiceCardProps {
  icon: IconType;
  title?: string;
  description?: string;
}

function CartIcon() {
  return (
    <svg className="block size-[50px]" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
      <path d={svgPaths.p6178500} fill="black" />
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg className="block size-[40px]" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
      <path d={svgPaths.p13686f80} fill="black" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg className="block size-[40px]" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
      <g>
        <path d={svgPaths.p152ef00} fill="white" stroke="white" strokeLinejoin="round" strokeWidth="2" />
        <path d={svgPaths.p2a700280} fill="black" stroke="black" strokeLinejoin="round" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function ServiceCard({ icon, title = "SERVICE", description = "LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET" }: ServiceCardProps) {
  return (
    <div className="flex flex-col gap-[20px] items-center w-full max-w-[368px]">
      <div className="bg-[#ffc800] flex items-center justify-center p-[55px] rounded-[80px] size-[160px]">
        {icon === 'cart' && <CartIcon />}
        {icon === 'note' && <NoteIcon />}
        {icon === 'settings' && <SettingsIcon />}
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