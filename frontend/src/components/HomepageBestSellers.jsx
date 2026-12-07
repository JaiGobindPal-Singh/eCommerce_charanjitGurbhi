import { ArrowUpRight, IndianRupee } from 'lucide-react';
import { useEffect, useState } from 'react';
import SkeletonLoading from './SkeletonLoading.jsx';
import { fetchProducts } from '../utils/productUtils.js';
import { useNavigate } from 'react-router-dom';

function ProductCard({ product, onClick, isLoading }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={isLoading}
            className="group flex w-full flex-col overflow-hidden rounded-2xl border border-dark-textcolor/10 bg-white/80 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-light-textcolor/30 hover:shadow-lg hover:shadow-dark-textcolor/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-textcolor disabled:cursor-default"
        >
            <div className="relative aspect-square w-full overflow-hidden bg-main-background">
                {isLoading ? (
                    <SkeletonLoading className="h-full w-full" />
                ) : (
                    <>
                        <img
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            src={product?.imageUrl}
                            alt={product?.name || "Product"}
                            loading="lazy"
                        />
                        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-main-background text-dark-textcolor shadow-sm transition group-hover:bg-light-textcolor group-hover:text-white">
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </span>
                    </>
                )}
            </div>
            <div className="flex w-full flex-1 flex-col gap-2 p-3 sm:p-4">
                <span className="line-clamp-2 min-h-12 text-sm font-bold capitalize text-dark-textcolor sm:text-base">
                    {isLoading ? <SkeletonLoading /> : product?.name || "Product"}
                </span>
                <span className="flex items-center gap-2">
                    {isLoading ? (
                        <SkeletonLoading className="w-24" />
                    ) : (
                        <>
                            <span className="flex items-center font-bold text-light-textcolor">
                                <IndianRupee size={16} aria-hidden="true" />
                                {product?.price ?? "--"}
                            </span>
                            {product?.comparePrice && (
                                <span className="text-xs text-dark-textcolor/50 line-through">
                                    <span className="sr-only">Was </span>₹{product.comparePrice}
                                </span>
                            )}
                        </>
                    )}
                </span>
            </div>
        </button>
    );
}

export default function HomepageBestSellers() {
    const [isLoading, setIsLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchProducts(1).then((ps) => {
            setProducts(Array.isArray(ps) ? ps : []);
            setIsLoading(false);
        });
    }, []);

    return (
        <section className="px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-col items-center gap-2 text-center sm:mb-10">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-light-textcolor">Loved by our customers</p>
                    <h2 className="text-2xl font-bold text-dark-textcolor sm:text-3xl">Best Sellers</h2>
                    <p className="max-w-xl text-sm text-dark-textcolor/70 sm:text-base">Discover a few of the favorites everyone keeps coming back for.</p>
                </div>
                {products.length > 0 || isLoading ? (
                    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                        {isLoading
                            ? [0, 1, 2, 3].map((item) => <ProductCard key={item} isLoading />)
                            : products.slice(0, 4).map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onClick={() => navigate('/products')}
                                />
                            ))}
                    </div>
                ) : (
                    <p className="py-8 text-center text-sm text-dark-textcolor/70">Our best sellers will be available soon.</p>
                )}
            </div>
        </section>
    )
}
