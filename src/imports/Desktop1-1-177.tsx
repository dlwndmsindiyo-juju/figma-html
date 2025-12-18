import svgPaths from "./svg-5vjedk3zg1";
import imgFrame3 from "figma:asset/2dfdc334e8f0d0a134e728929d916d1fbbe4e30f.png";
import imgFrame4 from "figma:asset/75c55ed8dc310e8963a6df7b5808a5259f102974.png";
import imgFrame5 from "figma:asset/8a0a751113664ecf7649c34396633b12138b19ae.png";
import imgFrame6 from "figma:asset/1acd369168139770fde805ad189b7487805c7aab.png";
import imgFrame7 from "figma:asset/83b30c5d2c4026dcb9dec290b0ec0ed7d24854c2.png";
import imgFrame8 from "figma:asset/4132c003955a9d12f4859c4b9a96c1d2e2e73ae3.png";
import imgRectangle1 from "figma:asset/118e29c3dd2a3b11581e08a55884c197ad9eeac1.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[80px] items-center justify-center leading-[normal] not-italic overflow-clip relative shrink-0 w-full">
      <p className="font-['Inter:Bold',sans-serif] font-bold min-w-full relative shrink-0 text-[40px] text-black text-center w-[min-content]">SERVICE</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#575555] text-[16px] text-nowrap">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
    </div>
  );
}

function MdiCart() {
  return (
    <div className="relative shrink-0 size-[50px]" data-name="mdi:cart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="mdi:cart">
          <path d={svgPaths.p6178500} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#ffc800] content-stretch flex items-center p-[55px] relative rounded-[80px] shrink-0 size-[160px]">
      <MdiCart />
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center min-w-[320px] relative shrink-0 w-[368px]">
      <Frame2 />
      <Frame1 />
    </div>
  );
}

function MaterialSymbolsNoteRounded() {
  return (
    <div className="absolute left-[5px] size-[40px] top-[5px]" data-name="material-symbols:note-rounded">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="material-symbols:note-rounded">
          <path d={svgPaths.p13686f80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function MdiCart1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="mdi:cart">
      <MaterialSymbolsNoteRounded />
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-[#ffc800] content-stretch flex items-center p-[55px] relative rounded-[80px] shrink-0 size-[160px]">
      <MdiCart1 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[20px] grow items-center min-h-px min-w-[320px] relative shrink-0">
      <Frame8 />
      <Frame10 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[8.33%]" data-name="Group">
      <div className="absolute inset-[-3%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
          <g id="Group">
            <path d={svgPaths.p152ef00} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p2a700280} fill="var(--fill-0, black)" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[8.33%]" data-name="Group">
      <Group />
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-[8.33%]" data-name="Mask group">
      <Group2 />
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d="M0 0H40V40H0V0Z" fill="var(--fill-0, black)" id="Vector" />
      </svg>
    </div>
  );
}

function IconParkSolidSetting() {
  return (
    <div className="absolute left-[5px] overflow-clip size-[40px] top-[5px]" data-name="icon-park-solid:setting">
      <MaskGroup />
    </div>
  );
}

function MdiCart2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="mdi:cart">
      <IconParkSolidSetting />
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[#ffc800] content-stretch flex items-center p-[55px] relative rounded-[80px] shrink-0 size-[160px]">
      <MdiCart2 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[20px] grow items-center min-h-px min-w-[320px] relative shrink-0">
      <Frame11 />
      <Frame14 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-center flex flex-wrap gap-[98px] items-center relative shrink-0 w-full">
      <Frame3 />
      <Frame4 />
      <Frame5 />
    </div>
  );
}

function Service() {
  return (
    <div className="content-stretch flex flex-col gap-[70px] items-start px-0 py-[100px] relative shrink-0 w-[1300px]" data-name="SERVICE">
      <Frame />
      <Frame6 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[80px] items-center justify-center leading-[normal] not-italic overflow-clip relative shrink-0 w-full">
      <p className="font-['Inter:Bold',sans-serif] font-bold min-w-full relative shrink-0 text-[40px] text-black text-center w-[min-content]">ABOUT</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#575555] text-[16px] text-nowrap">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
    </div>
  );
}

function MdiCart3() {
  return (
    <div className="relative shrink-0 size-[50px]" data-name="mdi:cart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="mdi:cart">
          <path d={svgPaths.p6178500} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-[#ffc800] content-stretch flex items-center p-[55px] relative rounded-[80px] shrink-0 size-[160px]">
      <MdiCart3 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center min-w-[320px] relative shrink-0 w-[368px]">
      <Frame16 />
      <Frame17 />
    </div>
  );
}

function MaterialSymbolsNoteRounded1() {
  return (
    <div className="absolute left-[5px] size-[40px] top-[5px]" data-name="material-symbols:note-rounded">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="material-symbols:note-rounded">
          <path d={svgPaths.p13686f80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function MdiCart4() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="mdi:cart">
      <MaterialSymbolsNoteRounded1 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="bg-[#ffc800] content-stretch flex items-center p-[55px] relative rounded-[80px] shrink-0 size-[160px]">
      <MdiCart4 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[20px] grow items-center min-h-px min-w-[320px] relative shrink-0">
      <Frame19 />
      <Frame20 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[8.33%]" data-name="Group">
      <div className="absolute inset-[-3%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
          <g id="Group">
            <path d={svgPaths.p152ef00} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p2a700280} fill="var(--fill-0, black)" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[8.33%]" data-name="Group">
      <Group3 />
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="absolute contents inset-[8.33%]" data-name="Mask group">
      <Group4 />
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d="M0 0H40V40H0V0Z" fill="var(--fill-0, black)" id="Vector" />
      </svg>
    </div>
  );
}

function IconParkSolidSetting1() {
  return (
    <div className="absolute left-[5px] overflow-clip size-[40px] top-[5px]" data-name="icon-park-solid:setting">
      <MaskGroup1 />
    </div>
  );
}

function MdiCart5() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="mdi:cart">
      <IconParkSolidSetting1 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-[#ffc800] content-stretch flex items-center p-[55px] relative rounded-[80px] shrink-0 size-[160px]">
      <MdiCart5 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[20px] grow items-center min-h-px min-w-[320px] relative shrink-0">
      <Frame22 />
      <Frame23 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-center flex flex-wrap gap-[98px] items-center relative shrink-0 w-full">
      <Frame18 />
      <Frame21 />
      <Frame24 />
    </div>
  );
}

function About() {
  return (
    <div className="content-stretch flex flex-col gap-[70px] items-start px-0 py-[100px] relative shrink-0 w-[1300px]" data-name="ABOUT">
      <Frame15 />
      <Frame25 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[80px] items-center justify-center leading-[normal] not-italic overflow-clip relative shrink-0 w-full">
      <p className="font-['Inter:Bold',sans-serif] font-bold min-w-full relative shrink-0 text-[40px] text-black text-center w-[min-content]">PORTFOLIO</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#575555] text-[16px] text-nowrap">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
    </div>
  );
}

function MdiCart6() {
  return <div className="shrink-0 size-[50px]" data-name="mdi:cart" />;
}

function Frame27() {
  return (
    <div className="content-stretch flex h-[320px] items-start relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#ffc800] inset-0" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgFrame3} />
      </div>
      <MdiCart6 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center min-w-[320px] relative shrink-0 w-[368px]">
      <Frame27 />
      <Frame28 />
    </div>
  );
}

function MdiCart7() {
  return <div className="shrink-0 size-[50px]" data-name="mdi:cart" />;
}

function Frame30() {
  return (
    <div className="content-stretch flex h-[320px] items-start relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#ffc800] inset-0" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgFrame4} />
      </div>
      <MdiCart7 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center min-w-[320px] relative shrink-0 w-[368px]">
      <Frame30 />
      <Frame31 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-[320px] relative shrink-0">
      <Frame32 />
    </div>
  );
}

function MdiCart8() {
  return <div className="shrink-0 size-[50px]" data-name="mdi:cart" />;
}

function Frame34() {
  return (
    <div className="content-stretch flex h-[320px] items-start relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#ffc800] inset-0" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgFrame5} />
      </div>
      <MdiCart8 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center min-w-[320px] relative shrink-0 w-[368px]">
      <Frame34 />
      <Frame35 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col items-center min-w-[320px] relative shrink-0 w-full">
      <Frame36 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-[320px] relative shrink-0">
      <Frame37 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-center flex flex-wrap gap-[98px] items-center relative shrink-0 w-full">
      <Frame29 />
      <Frame33 />
      <Frame38 />
    </div>
  );
}

function MdiCart9() {
  return <div className="shrink-0 size-[50px]" data-name="mdi:cart" />;
}

function Frame40() {
  return (
    <div className="content-stretch flex h-[320px] items-start relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#ffc800] inset-0" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgFrame6} />
      </div>
      <MdiCart9 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center min-w-[320px] relative shrink-0 w-[368px]">
      <Frame40 />
      <Frame41 />
    </div>
  );
}

function MdiCart10() {
  return <div className="shrink-0 size-[50px]" data-name="mdi:cart" />;
}

function Frame43() {
  return (
    <div className="content-stretch flex h-[320px] items-start relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#ffc800] inset-0" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgFrame7} />
      </div>
      <MdiCart10 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center min-w-[320px] relative shrink-0 w-[368px]">
      <Frame43 />
      <Frame44 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-[320px] relative shrink-0">
      <Frame45 />
    </div>
  );
}

function MdiCart11() {
  return <div className="shrink-0 size-[50px]" data-name="mdi:cart" />;
}

function Frame47() {
  return (
    <div className="content-stretch flex h-[320px] items-start relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#ffc800] inset-0" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgFrame8} />
      </div>
      <MdiCart11 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="h-[151px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[0] not-italic px-[20px] py-0 relative size-full text-center">
          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[25px] text-black w-full">
            <p className="leading-[normal]">SERVICE</p>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#575555] text-[15px] w-full">
            <p className="leading-[1.6]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMETLOREM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center min-w-[320px] relative shrink-0 w-[368px]">
      <Frame47 />
      <Frame48 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col items-center min-w-[320px] relative shrink-0 w-full">
      <Frame49 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-[320px] relative shrink-0">
      <Frame50 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-center flex flex-wrap gap-[98px] items-center relative shrink-0 w-full">
      <Frame42 />
      <Frame46 />
      <Frame51 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-col gap-[70px] items-start relative shrink-0 w-full">
      <Frame39 />
      <Frame7 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[70px] items-start px-0 py-[100px] relative shrink-0 w-[1300px]">
      <Frame26 />
      <Frame52 />
    </div>
  );
}

function Portfolio() {
  return (
    <div className="bg-[#d9d9d9] relative shrink-0 w-full" data-name="PORTFOLIO">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[100px] relative w-full">
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[80px] items-center justify-center leading-[normal] not-italic overflow-clip relative shrink-0 text-white w-full">
      <p className="font-['Inter:Bold',sans-serif] font-bold min-w-full relative shrink-0 text-[40px] text-center w-[min-content]">CONTACT US</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[16px] w-[437px]">LOREM IPSUM DOLOR AMETLOREM IPSUM DOLOR AMET</p>
    </div>
  );
}

function ContactUs() {
  return (
    <div className="bg-[#808080] content-stretch flex flex-col h-[1156px] items-center px-0 py-[100px] relative shrink-0 w-full" data-name="CONTACT US">
      <Frame53 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <ContactUs />
    </div>
  );
}

function Group1() {
  return (
    <div className="cursor-pointer font-['Inter:Regular',sans-serif] font-normal grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] not-italic place-items-start relative shrink-0 text-[20px] text-left text-nowrap text-white">
      <button className="[grid-area:1_/_1] block ml-0 mt-0 relative">
        <p className="leading-[normal] text-nowrap">ABOUT</p>
      </button>
      <button className="[grid-area:1_/_1] block ml-[112px] mt-0 relative">
        <p className="leading-[normal] text-nowrap">PORTFOLIO</p>
      </button>
      <button className="[grid-area:1_/_1] block ml-[267px] mt-0 relative">
        <p className="leading-[normal] text-nowrap">CONTACT US</p>
      </button>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[325px] top-[42px] w-[1270px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[20px] text-nowrap text-white">FIGMA</p>
      <Group1 />
    </div>
  );
}

export default function Desktop() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-name="Desktop - 1">
      <div className="h-[860px] relative shrink-0 w-full">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#d9d9d9] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgRectangle1} />
        </div>
      </div>
      <Service />
      <About />
      <Portfolio />
      <Frame13 />
      <Frame12 />
    </div>
  );
}