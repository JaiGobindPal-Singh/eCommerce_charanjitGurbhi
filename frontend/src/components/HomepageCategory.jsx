import { useEffect, useState } from "react";
import { getCategories } from "../utils/categoryUtils";
import { useNavigate } from "react-router-dom";
import SkeletonLoading from "./SkeletonLoading";
import { ArrowUpRight } from "lucide-react";

function CategoryCard({ title, image, onClick, isLoading }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={isLoading}
            className="group flex w-full flex-col overflow-hidden rounded-2xl border border-dark-textcolor/10 bg-white/75 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-light-textcolor/30 hover:shadow-lg hover:shadow-dark-textcolor/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-textcolor disabled:cursor-default"
        >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-main-background">
                {isLoading ? (
                    <SkeletonLoading className="h-full w-full" />
                ) : (
                    <>
                        <img
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            src={image}
                            alt=""
                            loading="lazy"
                        />
                        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-main-background text-dark-textcolor shadow-sm transition group-hover:bg-light-textcolor group-hover:text-white">
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </span>
                    </>
                )}
            </div>
            <div className="flex min-h-16 w-full items-center justify-between gap-2 px-4 py-3">
                <span className="text-base font-bold capitalize text-dark-textcolor sm:text-lg">
                    {isLoading ? <SkeletonLoading className="w-28" /> : title}
                </span>
                {!isLoading && <span className="h-1 w-6 rounded-full bg-light-textcolor/50" aria-hidden="true" />}
            </div>
        </button>
    );
}

export default function HomepageCategory() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        getCategories().then((cats) => {
            if (isMounted) {
                setCategories(Array.isArray(cats) ? cats : []);
                setIsLoading(false);
            }
        });
        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section className="bg-section-background px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-col items-center gap-2 text-center sm:mb-10">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-light-textcolor">A little something for everyone</p>
                    <h2 className="text-2xl font-bold text-dark-textcolor sm:text-3xl">Shop by Category</h2>
                    <p className="max-w-xl text-sm text-dark-textcolor/70 sm:text-base">Explore the flavors and favorites made for your everyday moments.</p>
                </div>
                {categories.length > 0 || isLoading ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                        {isLoading
                            ? [0, 1, 2, 3].map((item) => <CategoryCard key={item} isLoading />)
                            : categories.slice(0, 4).map((cat) => (
                                <CategoryCard
                                    key={cat.id}
                                    title={cat.name}
                                    image={cat.iconUrl}
                                    onClick={() => navigate(`/products?search=${encodeURIComponent(cat.name)}`)}
                                />
                            ))}
                    </div>
                ) : (
                    <p className="py-8 text-center text-sm text-dark-textcolor/70">Categories will be available soon.</p>
                )}
            </div>
        </section>
    )
}
