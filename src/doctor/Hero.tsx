import { useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import nishaniImg from '../assets/images/nishani.jpg';

// HERO_IMAGE_PLACEHOLDER: replace the photo and alt text here once the lifestyle image is ready.
const HERO_IMAGE_PLACEHOLDER = {
  src: nishaniImg,
  alt: 'Miss Nishani Amerasinghe - Consultant Ophthalmologist',
};

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  // One-time entrance: each .hero-animate block fades up in turn.
  useEffect(() => {
    const timer = setTimeout(() => {
      containerRef.current?.querySelectorAll('.hero-animate').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 120);
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // "Discover more" goes to whichever section follows the hero.
  const discover = (e: React.MouseEvent) => {
    const next = containerRef.current?.nextElementSibling;
    if (next) {
      e.preventDefault();
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden dw-hero-bg pt-28 md:pt-44 pb-14 sm:pb-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <h1 className="hero-animate reveal font-normal tracking-normal leading-[1.08] text-[44px] sm:text-[60px] xl:text-[72px] mb-5">
              <span className="block text-brand-dark">Because your</span>
              <span className="block text-brand-primary">vision matters</span>
            </h1>

            <h2 className="hero-animate reveal stagger-1 font-normal tracking-normal leading-snug text-[24px] sm:text-[30px] text-brand-dark mb-5">
              Precision eye care, delivered with expertise.
            </h2>

            <p className="hero-animate reveal stagger-2 font-light text-brand-dark text-base sm:text-lg leading-[1.75] mb-8 sm:mb-10 max-w-lg">
              Personalised eye care centred around you, with clear advice and specialist support to help you make
              informed decisions about your vision.
            </p>

            <div className="hero-animate reveal stagger-3 flex flex-wrap gap-3 sm:gap-4">
              <a href="#appointment" className="btn-primary hero-btn text-sm sm:text-base py-3 px-4 sm:py-3.5 sm:px-8">
                Book Appointment
                <ArrowRight size={16} />
              </a>
              <a href="#services" className="btn-secondary hero-btn text-sm sm:text-base py-3 px-4 sm:py-3.5 sm:px-8">
                Explore Services
                <ArrowRight size={16} />
              </a>
            </div>

          </div>

          {/* Portrait */}
          <div className="relative mt-2 lg:mt-0">
            <div className="hero-animate reveal-scale relative w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[540px] mx-auto">
              <div className="relative w-full h-[390px] sm:h-[490px] lg:h-[540px] p-5">
                <div className="relative w-full h-full">
                  {/* sage shape (up-left) and thin teal frame (down-right), both behind the photo */}
                  <div className="absolute inset-0 -translate-x-4 -translate-y-4 rounded-[2rem] bg-[#a5b387]" aria-hidden="true" />
                  <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border-2 border-brand-primary" aria-hidden="true" />

                  <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
                    <img
                      src={HERO_IMAGE_PLACEHOLDER.src}
                      alt={HERO_IMAGE_PLACEHOLDER.alt}
                      className="w-full h-full object-cover object-[center_24%]"
                    />
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-10 sm:mt-14">
          <a href="#about" onClick={discover} className="hero-discover flex flex-col items-center gap-2">
            <span className="text-xs font-semibold uppercase">Discover More</span>
            <ChevronDown size={20} className="animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
