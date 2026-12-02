import Image from "next/image";
import signPostImage from "../logos/road-sign.png";
import Link from "next/link";

export default function SpringHero() {
  return (
    <section className="relative overflow-hidden bg-brand-blue px-6 pb-15 hero-md:px-5 3xl:px-16! min-h-140">
      <div className="relative z-20 -mx-6 hero-md:-mx-5 3xl:-mx-16! flex flex-col items-center justify-center gap-4 bg-brand-yellow px-4 py-2 text-center sm:px-8">
        <h2 className="font-slab text-2xl font-extrabold uppercase leading-tight text-brand-dark sm:text-3xl lg:text-4xl">
          Save the date: Spring 2027!
        </h2>
      </div>
      <div className="relative pt-0 hero-md:pt-15">
        <div className="relative z-0 mx-auto mt-5 block w-40 hero-md:absolute hero-md:mt-0 hero-md:mx-0 hero-md:top-15 hero-md:right-48 hero-md:w-72 3xl:top-55! 3xl:left-30! 3xl:right-auto!">
          <Image
            src="/logos/wc-seal.png"
            loading="eager"
            alt="Washoe County seal"
            width={598}
            height={598}
            className="h-62 w-auto object-contain"
          />
        </div>
        <div className="hidden hero-md:absolute hero-md:top-57 hero-md:-right-16 hero-md:z-0 hero-md:block hero-md:w-72">
          <Image
            src={signPostImage}
            alt="Signpost pointing to industries hiring: health care, education, mining, skilled trades, manufacturing, logistics, hospitality, government"
            className="h-auto w-full"
            loading="eager"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl text-center hero-md:mx-0 hero-md:text-left 3xl:mx-auto! 3xl:text-center!">
          <div className="mx-auto max-w-2xl hero-md:mx-0 3xl:mx-auto!">
            <p className="font-slab font-bold text-2xl text-white sm:text-3xl mb-2">
              Washoe County Job Fair
            </p>
            <p className="font-slab text-2xl text-white sm:text-3xl">
              Northern Nevada&rsquo;s Largest
            </p>

            <div className="mt-4 inline-block bg-brand-dark px-4 py-3">
              <h1 className="font-slab text-3xl font-bold lg:text-5xl md:text-4xl">
                <span className="text-brand-yellow underline">NO</span>
                <span className="text-brand-yellow">-COST </span>
                <span className="text-white">CAREER FAIR</span>
              </h1>
            </div>

            <p className="mt-6 text-xl font-bold text-brand-yellow sm:text-2xl lg:text-3xl">
              COMING SPRING 2027{" "}
              <span className="font-normal">| Date &amp; venue announced soon</span>
            </p>

            <p className="mt-6 text-2xl leading-relaxed text-brand-light">
              Our fall fair connected job seekers with 90+ employers and
              3,600+ openings. This spring, we&rsquo;re back with 
              employers hiring on the spot.
            </p>

            <h2 className="mt-6 text-2xl font-bold text-brand-yellow sm:text-2xl">
              Your next chapter starts this spring!{" "}
              {/* <span className="font-bold italic text-brand-yellow">
                Be the first to know.
              </span> */}
            </h2>

            <div>
              <h3 className="mt-6 text-lg font-bold text-brand-light sm:text-xl lg:text-2xl">
                For more information, contact:
              </h3>
              <span className="text-lg text-brand-light sm:text-lg lg:text-xl block pt-2">
                <a
                  href="tel:+17752849660"
                  className="underline"
                  aria-label="Call 775-284-9660"
                >
                  775-284-9660
                </a>{" "}
                <span aria-hidden="true">|</span>{" "}
                <a
                  href="mailto:biz-hub@detr.nv.gov"
                  className="underline"
                  aria-label="Email biz-hub@detr.nv.gov"
                >
                  biz-hub@detr.nv.gov
                </a>
              </span>
            </div>
            {/* <Link
              className="mt-12 inline-block px-8 py-4 cursor-pointer rounded-full font-slab text-lg font-bold text-brand-dark bg-brand-yellow transition-colors hover:bg-white sm:text-xl lg:text-2xl"
              target="_blank"
              rel="noopener noreferrer"
              href="https://wcjf.eventbrite.com/"
            >
              Get Event Updates
              <span className="sr-only"> (opens in a new tab)</span>
            </Link> */}
            {/* <p className="mt-4 text-lg text-brand-light sm:text-xl">
              Hiring?{" "}
              <a
                href="mailto:biz-hub@detr.nv.gov?subject=Spring%202027%20Career%20Fair%20-%20Employer%20Booth%20Interest"
                className="font-bold text-brand-yellow underline"
              >
                Reserve your employer booth
              </a>
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
}
