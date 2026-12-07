import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Left - Logo */}
          <div>
            <Image
              src="/logo-kulp-blanco.png"
              alt="Kulp Logo"
              width={120}
              height={120}
              className="opacity-95"
            />
          </div>

          {/* Social links */}
          <div className="flex items-center gap-7 md:translate-y-2">
            <a
              href="https://www.instagram.com/kulp_web/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Kulp"
              className="text-white/60 hover:text-white/70 transition-colors duration-300"
            >
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://x.com/Kulp_Web"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kulp en Twitter/X"
              className="text-white/60 hover:text-white/70 transition-colors duration-300"
            >
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
              </svg>
            </a>
          </div>

          {/* Right - Copyright */}
          <div className="md:translate-y-2">
            <p className="text-xs font-light text-white/40">
              © {year} Kulp | Chile 🇨🇱
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}