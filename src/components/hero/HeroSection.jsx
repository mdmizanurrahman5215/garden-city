
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/effect-fade";

function HeroSection({
  slides = [],
  stats = [],
  autoplayDelay = 5500,
  showStats = true,
  showControls = true,
  showPagination = true,
  showScrollIndicator = true,
}) {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrevious = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const handlePagination = (index) => {
    swiperRef.current?.slideToLoop(index);
  };

  const handleScroll = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  if (!slides?.length) return null;

  const activeSlide = slides?.[activeIndex] ?? slides?.[0];

  return (
    <section className="relative isolate min-h-[750px] h-[100svh] w-full overflow-hidden bg-background text-white">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1200}
        loop={slides.length > 1}
        autoplay={
          slides.length > 1
            ? {
                delay: autoplayDelay,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="absolute inset-0 h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide?.id ?? index}>
            <div className="relative h-full w-full">
              <img
                src={slide?.image}
                alt={slide?.title ?? "Asmi Garden City"}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-black/35" />

              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10" />

              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col justify-center px-5 pb-20 pt-28 sm:px-8 lg:px-12">
          <div
            key={activeSlide?.id}
            className="pointer-events-auto max-w-3xl animate-[fadeIn_700ms_ease-out]"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-accent sm:w-14" />

              <p className="text-xs font-semibold tracking-[0.22em] text-white sm:text-sm sm:tracking-[0.28em]">
                {activeSlide?.eyebrow}
              </p>
            </div>

            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.15] text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {activeSlide?.title}
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8 lg:text-lg">
              {activeSlide?.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to={activeSlide?.primaryAction?.to ?? "/properties"}
                className="group inline-flex min-h-12 items-center justify-center gap-3 bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-primary-hover sm:px-8"
              >
                {activeSlide?.primaryAction?.label ?? "Explore Properties"}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to={activeSlide?.secondaryAction?.to ?? "/about"}
                className="inline-flex min-h-12 items-center justify-center border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-accent hover:bg-white/10 sm:px-8"
              >
                {activeSlide?.secondaryAction?.label ?? "Discover More"}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-5 right-5 z-20 mx-auto flex max-w-[1440px] items-end justify-between sm:left-8 sm:right-8 lg:left-12 lg:right-12">
        {showStats ? (
          <div className="hidden gap-10 md:flex lg:gap-16">
            {stats?.map((stat) => (
              <div key={stat?.id}>
                <p className="font-display text-3xl font-semibold text-white lg:text-4xl">
                  {stat?.value}
                </p>

                <p className="mt-2 text-xs tracking-wide text-white/70 lg:text-sm">
                  {stat?.label}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div />
        )}

        <div className="ml-auto flex items-center gap-5">
          {showPagination && slides.length > 1 && (
            <div className="flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide?.id ?? index}
                  type="button"
                  onClick={() => handlePagination(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-1 transition-all duration-300 ${
                    activeIndex === index
                      ? "w-10 bg-accent"
                      : "w-5 bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          )}

          {showControls && slides.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors hover:border-accent hover:bg-accent"
              >
                <ArrowLeft size={19} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors hover:border-accent hover:bg-accent"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          )}
        </div>
      </div>

      {showScrollIndicator && (
        <button
          type="button"
          onClick={handleScroll}
          aria-label="Scroll to next section"
          className="absolute bottom-28 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition-colors hover:text-accent lg:flex"
        >
          <span className="text-[10px] font-medium tracking-[0.25em]">
            SCROLL TO EXPLORE
          </span>

          <ArrowDown size={18} className="animate-bounce" />
        </button>
      )}
    </section>
  );
}

export default HeroSection;
