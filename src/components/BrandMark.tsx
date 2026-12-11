import logo from '../../logo/logo.png';

export function BrandMark() {
  return (
    <span className="brand-mark inline-flex h-11 w-[4.25rem] shrink-0 items-center justify-center rounded-xl border border-white/80 bg-white p-1.5 shadow-[0_2px_4px_rgba(10,28,46,0.12),0_8px_16px_rgba(10,28,46,0.12)] transition-transform duration-300 hover:-translate-y-0.5 hover:rotate-1 motion-reduce:transform-none motion-reduce:transition-none">
      <img
        src={logo}
        alt="Kiran Plastic Moulding logo"
        className="h-full w-full rounded-md object-contain"
      />
    </span>
  );
}
