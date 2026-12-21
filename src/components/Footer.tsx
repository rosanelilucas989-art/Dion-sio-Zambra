import { BrandCubeLogo } from './Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070709] border-t border-white/[0.08] pt-[34px] pb-[28px] px-4 sm:px-6 text-center">
      <div className="max-w-[760px] mx-auto">
        <div className="flex items-center justify-center gap-2 font-display font-extrabold text-[1.1rem] tracking-[-0.01em]">
          <BrandCubeLogo />
          <span>
            <span className="text-white">Arte</span>
            <span className="text-[#FF7A1A]">Papel 3D</span>
          </span>
        </div>

        <p className="mt-2 mb-0 text-[0.82rem] text-[#9EA2AE]">
          Menos pantallas, más creatividad en familia.
        </p>

        <nav aria-label="Enlaces del pie de página" className="mt-[18px] flex justify-center flex-wrap gap-x-[22px] gap-y-2">
          <a
            href="#topo"
            className="text-[#D4D7E0] hover:text-[#FF7A1A] hover:underline no-underline text-[0.8rem] font-semibold transition-colors"
          >
            Términos de Uso
          </a>
          <a
            href="#topo"
            className="text-[#D4D7E0] hover:text-[#FF7A1A] hover:underline no-underline text-[0.8rem] font-semibold transition-colors"
          >
            Política de Privacidad
          </a>
          <a
            href="#topo"
            className="text-[#D4D7E0] hover:text-[#FF7A1A] hover:underline no-underline text-[0.8rem] font-semibold transition-colors"
          >
            Contacto
          </a>
        </nav>

        <p className="mt-5 pt-[18px] border-t border-white/[0.08] max-w-[640px] mx-auto text-[0.72rem] leading-[1.65] text-[#7D8291]">
          Este sitio no está afiliado a Facebook ni a ninguna entidad de Facebook. Una vez que sales
          de Facebook, la responsabilidad no es de ellos, sino de nuestro sitio.
        </p>

        <p className="mt-2.5 mb-0 text-[0.72rem] text-[#7D8291]">
          © {currentYear} ArtePapel 3D. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
