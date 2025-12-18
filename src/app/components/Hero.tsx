import imgRectangle1 from "figma:asset/118e29c3dd2a3b11581e08a55884c197ad9eeac1.png";

export function Hero() {
  return (
    <section className="h-[860px] relative w-full">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#d9d9d9] inset-0" />
        <img 
          alt="Hero background" 
          className="absolute max-w-none object-cover size-full object-center" 
          src={imgRectangle1} 
        />
      </div>
    </section>
  );
}
