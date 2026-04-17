import { useState, useMemo } from 'react';

import img1 from '../../../assets/about_images/Hatha_shilpa.jpeg'
import img2 from '../../../assets/about_images/KUDLU_THEERTHA FALLS.jpeg';
import img3 from '../../../assets/about_images/Karkala Shri Gomateshwara Statue.jpeg';
import img4 from '../../../assets/about_images/ST.LAWRENCE MINOR BASILICA.jpeg';
import img5 from '../../../assets/about_images/STELLA MARIS CHURCH.jpeg';
import img6 from '../../../assets/about_images/delta_beach.jpeg';
import img7 from '../../../assets/about_images/kapubeach.jpeg'
import img8 from '../../../assets/about_images/krishna-temple-udupi.jpeg'
import img9 from '../../../assets/about_images/mattubeach2.webp'
import img10 from '../../../assets/about_images/st_mary_island.jpeg'
import img11 from '../../../assets/about_images/varanga_jain_temple.jpeg'

type Category = 'All' | 'Heritage' | 'Lifestyle' | 'Nature' | 'Transit' | 'Education' | 'Shopping';

interface Place {
    title: string;
    thumbnail: string;
    description: string;
    category: Exclude<Category, 'All'>;
    distance: string;
}

const TAG_STYLES: Record<string, { bg: string; text: string }> = {
    Heritage: { bg: 'bg-amber-100', text: 'text-amber-800' },
    Lifestyle: { bg: 'bg-blue-100', text: 'text-blue-800' },
    Nature: { bg: 'bg-green-100', text: 'text-green-800' },
    Transit: { bg: 'bg-slate-100', text: 'text-slate-700' },
    Education: { bg: 'bg-purple-100', text: 'text-purple-800' },
    Shopping: { bg: 'bg-rose-100', text: 'text-rose-800' },
};

// ── Data ─────────────────────────────────────────────────────────────────────
const ALL_PLACES: Place[] = [
    {
        title: 'Hatha Shilpa',
        thumbnail: img1,
        description: 'A heritage crafts museum preserving traditional Karnataka art forms, sculptures, and artisan craftsmanship.',
        category: 'Heritage',
        distance: '5 km',
    },
    {
        title: 'Kudlu Theertha Falls',
        thumbnail: img2,
        description: 'A serene hidden waterfall nestled in lush Western Ghats greenery — perfect for a nature retreat.',
        category: 'Nature',
        distance: '18 km',
    },
    {
        title: 'Karkala Gomateshwara Statue',
        thumbnail: img3,
        description: 'A magnificent 42-ft monolithic statue of Lord Bahubali, one of the tallest Jain statues in India.',
        category: 'Heritage',
        distance: '35 km',
    },
    {
        title: 'St. Lawrence Minor Basilica',
        thumbnail: img4,
        description: 'A stunning neo-Gothic Catholic basilica in Attur, famed for its grand architecture and annual feast.',
        category: 'Heritage',
        distance: '22 km',
    },
    {
        title: 'Stella Maris Church',
        thumbnail: img5,
        description: 'A historic coastal church dedicated to Our Lady, Star of the Sea — a beloved landmark for devotees.',
        category: 'Heritage',
        distance: '14 km',
    },
    {
        title: 'Delta Beach',
        thumbnail: img6,
        description: 'A tranquil, lesser-known beach where the river meets the Arabian Sea, ideal for peaceful sunsets.',
        category: 'Nature',
        distance: '9 km',
    },
    {
        title: 'Kapu Beach',
        thumbnail: img7,
        description: 'A scenic beach flanked by a 19th-century lighthouse, offering breathtaking views and golden sands.',
        category: 'Nature',
        distance: '12 km',
    },
    {
        title: 'Krishna Temple Udupi',
        thumbnail: img8,
        description: 'The legendary 13th-century Sri Krishna Matha — spiritual heart of Udupi and a major pilgrimage centre.',
        category: 'Heritage',
        distance: '6 km',
    },
    {
        title: 'Mattu Beach',
        thumbnail: img9,
        description: 'A pristine, unspoiled beach near Udupi fringed by coconut groves — a favourite getaway for locals.',
        category: 'Nature',
        distance: '10 km',
    },
    {
        title: "St. Mary's Islands",
        thumbnail: img10,
        description: 'Unique basalt rock formations on a cluster of islands, accessible by boat — a geological wonder.',
        category: 'Nature',
        distance: '16 km',
    },
    {
        title: 'Varanga Jain Temple',
        thumbnail: img11,
        description: 'A beautiful 1000-year-old Jain temple set on a lake island, renowned for its peaceful atmosphere.',
        category: 'Heritage',
        distance: '28 km',
    },
];
// ─────────────────────────────────────────────────────────────────────────────

const CATEGORIES: Category[] = ['All', 'Heritage', 'Nature', 'Lifestyle', 'Shopping', 'Transit', 'Education'];

// ── Single Card ───────────────────────────────────────────────────────────────
interface PlaceCardProps {
    place: Place;
    tall?: boolean;
    wide?: boolean;
}

const PlaceCard = ({ place, tall = false, wide = false }: PlaceCardProps) => {
    const [hovered, setHovered] = useState(false);
    const tag = TAG_STYLES[place.category] ?? TAG_STYLES.Heritage;
    const prominent = tall && wide;

    return (
        <div
            className={[
                'relative overflow-hidden rounded-2xl cursor-pointer',
                wide ? 'lg:col-span-2' : '',
                tall ? 'row-span-2' : '',
            ].join(' ')}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <img
                src={place.thumbnail}
                alt={place.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
                style={{ transform: hovered ? 'scale(1.07)' : 'scale(1)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

            {/* Distance pill */}
            <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm border border-white/20 text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                {place.distance}
            </div>

            {/* Text */}
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <span className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full mb-2 ${tag.bg} ${tag.text}`}>
                    {place.category}
                </span>
                <h3 className={`font-semibold text-white leading-tight mb-1 transition-all duration-300 ${prominent ? 'text-xl sm:text-2xl' : 'text-sm sm:text-base'}`}>
                    {place.title}
                </h3>
                <p
                    className="text-white/70 text-xs leading-relaxed overflow-hidden transition-all duration-400"
                    style={{
                        maxHeight: hovered || prominent ? '72px' : '0px',
                        opacity: hovered || prominent ? 1 : 0,
                    }}
                >
                    {place.description}
                </p>
                {prominent && (
                    <div
                        className="mt-3 h-px bg-white/50 transition-all duration-500"
                        style={{ width: hovered ? '72px' : '36px' }}
                    />
                )}
            </div>
        </div>
    );
};

// ── Main Component ────────────────────────────────────────────────────────────
const NearByPlaces = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('All');

    const filtered = useMemo(
        () => activeCategory === 'All'
            ? ALL_PLACES
            : ALL_PLACES.filter((p) => p.category === activeCategory),
        [activeCategory]
    );

    const visibleCategories = CATEGORIES.filter(
        (c) => c === 'All' || ALL_PLACES.some((p) => p.category === c)
    );

    return (
        <section className="py-16 md:py-24 bg-stone-50">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-primary font-semibold mb-2">
                            Explore the surroundings
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight">
                            Nearby{' '}
                            <span className="font-semibold italic text-primary">Places</span>
                        </h2>
                    </div>
                    <p className="text-sm text-stone-400 max-w-xs sm:text-right">
                        {ALL_PLACES.length} handpicked destinations, all within reach.
                    </p>
                </div>

                {/* Filter tabs */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {visibleCategories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${activeCategory === cat
                                ? 'bg-primary text-white border-primary'
                                : 'bg-white text-stone-600 border-stone-200 hover:border-primary hover:text-primary'
                                }`}
                        >
                            {cat}
                            {cat !== 'All' && (
                                <span className={`ml-1.5 text-[11px] ${activeCategory === cat ? 'text-white/70' : 'text-stone-400'}`}>
                                    {ALL_PLACES.filter((p) => p.category === cat).length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {filtered.length === 0 ? (
                    <div className="flex items-center justify-center h-48 rounded-2xl border border-dashed border-stone-300 text-stone-400 text-sm">
                        No places in this category yet.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[260px] sm:auto-rows-[220px] gap-4">
                        {filtered.map((place, i) => (
                            <PlaceCard
                                key={place.title}
                                place={place}
                                tall={i === 0}
                                wide={i === 0}
                            />
                        ))}
                    </div>
                )}

                {/* Footer */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 border-t border-stone-200">
                    <p className="text-stone-400 text-sm">
                        Showing{' '}
                        <span className="font-medium text-stone-700">{filtered.length}</span>
                        {' '}of{' '}
                        <span className="font-medium text-stone-700">{ALL_PLACES.length}</span> places
                    </p>
                    {activeCategory !== 'All' && (
                        <button
                            onClick={() => setActiveCategory('All')}
                            className="text-sm text-primary underline underline-offset-2 hover:opacity-70 transition-opacity"
                        >
                            View all places
                        </button>
                    )}
                </div>

            </div>
        </section>
    );
};

export default NearByPlaces;