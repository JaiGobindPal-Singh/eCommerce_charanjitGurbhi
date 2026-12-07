import { BadgeCheck, Leaf, PackageCheck } from 'lucide-react';
import HeroBanner from '../components/HeroBanner.jsx';
import HomepageBestSellers from '../components/HomepageBestSellers.jsx';
import HomepageCategory from '../components/HomepageCategory.jsx';
import heroBanner from '../assets/heroBanner.webp';
import promiseBanner from '../assets/promise.webp';
import leftGoldenStyler from '../assets/leftGolden.svg';
import advertisement from '../assets/advertisement.webp';
import rightGoldenStyler from '../assets/rightGolden.svg';
import companyLogo from '../assets/companyLogo.png';
import zaikaLogo from '../assets/zaikaLogo.png';
import fssaiLogo from '../assets/fssaiLogo.png';
import msmeLogo from '../assets/msmeLogo.png';
import gstLogo from '../assets/gstLogo.png';
import processBanner from '../assets/processBanner.webp';

function SectionHeading({ title, subtitle }) {
    return (
        <div className="flex flex-col items-center gap-2 text-center">
            {subtitle && (
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-light-textcolor">
                    {subtitle}
                </p>
            )}
            <div className="flex items-center justify-center gap-3 sm:gap-5">
                <img src={leftGoldenStyler} className="h-9 w-9 object-contain sm:h-12 sm:w-12" alt="" />
                <h2 className="text-2xl font-bold text-dark-textcolor sm:text-3xl">{title}</h2>
                <img src={rightGoldenStyler} className="h-9 w-9 object-contain sm:h-12 sm:w-12" alt="" />
            </div>
        </div>
    );
}

function Homepage() {
    return (
        <main id="homepage-main" className="min-h-screen w-full overflow-x-hidden text-dark-textcolor">
            <HeroBanner img={heroBanner} loading="eager" fetchPriority="high" />

            <section className="border-b border-dark-textcolor/10 bg-white/50 px-4 py-5 sm:py-6">
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-8">
                    <div className="flex items-center justify-center gap-3">
                        <Leaf className="h-6 w-6 shrink-0 text-light-textcolor" aria-hidden="true" />
                        <p className="text-sm font-semibold sm:text-base">Made with care, rooted in tradition</p>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                        <BadgeCheck className="h-6 w-6 shrink-0 text-light-textcolor" aria-hidden="true" />
                        <p className="text-sm font-semibold sm:text-base">Quality you can trust</p>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                        <PackageCheck className="h-6 w-6 shrink-0 text-light-textcolor" aria-hidden="true" />
                        <p className="text-sm font-semibold sm:text-base">Carefully packed for your home</p>
                    </div>
                </div>
            </section>

            <HomepageCategory />
            <HomepageBestSellers />

            {advertisement && <HeroBanner img={advertisement} />}

            <section className="px-4 py-12 sm:px-6 sm:py-16">
                <div className="mx-auto flex max-w-7xl flex-col items-center gap-7">
                    <SectionHeading title="Why Choose Us" subtitle="Goodness in every detail" />
                    <img
                        src={processBanner}
                        alt="Our process, from careful preparation to your home"
                        loading="lazy"
                        className="w-full rounded-2xl object-cover shadow-lg shadow-dark-textcolor/10"
                    />
                </div>
            </section>

            <section className="border-y border-dark-textcolor/10 bg-white/40 px-4 py-10 sm:px-6 sm:py-14">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-8">
                    <div className="flex flex-col items-center justify-center gap-6">
                        <SectionHeading title="Our Brands" />
                        <div className="flex w-full items-center justify-center gap-5 rounded-2xl bg-white/75 px-5 py-6 sm:gap-10">
                            <img
                                loading="lazy"
                                className="max-h-32 w-2/5 object-contain sm:max-h-40"
                                src={companyLogo}
                                alt="Company brand"
                            />
                            <img
                                loading="lazy"
                                className="max-h-32 w-2/5 object-contain sm:max-h-40"
                                src={zaikaLogo}
                                alt="Zaika brand"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-6">
                        <SectionHeading title="Trusted & Registered" />
                        <div className="flex min-h-40 w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl bg-white/75 px-5 py-6 sm:gap-x-10">
                            <img loading="lazy" className="h-20 w-24 object-contain sm:h-24 sm:w-28" src={fssaiLogo} alt="FSSAI registered" />
                            <img loading="lazy" className="h-20 w-24 object-contain sm:h-24 sm:w-28" src={msmeLogo} alt="MSME registered" />
                            <img loading="lazy" className="h-20 w-24 object-contain sm:h-24 sm:w-28" src={gstLogo} alt="GST registered" />
                        </div>
                    </div>
                </div>
            </section>

            <HeroBanner img={promiseBanner} />
        </main>
    );
}

export default Homepage;
