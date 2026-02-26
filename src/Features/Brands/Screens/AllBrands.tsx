'use client'

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { 
    faTags, 
    faArrowRight, 
    faSearch,
    faStore,
    faGripVertical,
    faList
} from "@fortawesome/free-solid-svg-icons"
import { Brand } from "../type/brand.types"

interface AllBrandsScreenProps {
    brands: Brand[]
}

type ViewMode = 'grid' | 'list'

export default function AllBrandsScreen({ brands }: AllBrandsScreenProps) {
    const [searchQuery, setSearchQuery] = useState("")
    const [viewMode, setViewMode] = useState<ViewMode>('grid')

    // Filter brands based on search
    const filteredBrands = useMemo(() => {
        if (!searchQuery) return brands
        return brands.filter(brand => 
            brand.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
    }, [brands, searchQuery])

    return (
        <section className="min-h-screen bg-gray-50">
            {/* Header Banner */}
          <div className="bg-gradient-to-br from-violet-600 via-violet-500 to-purple-400 text-white">
            <div className="container mx-auto px-4 py-12 sm:py-16">
                <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
                <a className="hover:text-white transition-colors" href="/">Home</a>
                <span className="text-white/40">/</span><span className="text-white font-medium">Brands</span>
                </nav>
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
                    <FontAwesomeIcon icon={faTags} className=" text-3xl"/>
                 </div>
                 <div>
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Top Brands</h1>
                        <p className="text-white/80 mt-1">Shop from your favorite brands</p>
                        </div>
                        </div>
                        </div>
                        </div>
            <div className="container mx-auto px-4 py-8 sm:py-12">
            

                {/* Brands Grid/List */}
                {filteredBrands.length > 0 ? (
                    viewMode === 'grid' ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                            {filteredBrands.map((brand) => (
                                <Link
                                    key={brand._id}
                                    href={`/brands/${brand._id}`}
                                    className="group"
                                >
                                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-violet-200 hover:-translate-y-1">
                                        {/* Image Container */}
                                        <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
                                            <div className="relative w-full h-full">
                                                <Image
                                                    src={brand.image}
                                                    alt={brand.name}
                                                    fill
                                                    className="object-contain transition-transform duration-300 group-hover:scale-110"
                                                />
                                            </div>
                                            {/* Hover Overlay */}
                                            <div className="absolute inset-0 bg-violet-500/0 group-hover:bg-violet-500/10 transition-colors duration-300"></div>
                                        </div>
                                        
                                        {/* Brand Name */}
                                        <div className="p-3 sm:p-4 text-center border-t border-gray-100">
                                            <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate group-hover:text-violet-600 transition-colors">
                                                {brand.name}
                                            </h3>
                                            <p className="text-xs text-gray-400 mt-1 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                View Products
                                                <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        // List View
                        <div className="space-y-4">
                            {filteredBrands.map((brand) => (
                                <Link
                                    key={brand._id}
                                    href={`/brands/${brand._id}`}
                                    className="group block"
                                >
                                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-violet-200">
                                        <div className="flex items-center gap-4 p-4 sm:p-5">
                                            {/* Image */}
                                            <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl shrink-0 p-3">
                                                <Image
                                                    src={brand.image}
                                                    alt={brand.name}
                                                    fill
                                                    className="object-contain p-2"
                                                />
                                            </div>
                                            
                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-semibold text-gray-900 text-lg group-hover:text-violet-600 transition-colors">
                                                    {brand.name}
                                                </h3>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    View all products from {brand.name}
                                                </p>
                                            </div>
                                            
                                            {/* Arrow */}
                                            <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-violet-100 transition-colors shrink-0">
                                                <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4 text-gray-400 group-hover:text-violet-600 transition-colors" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )
                ) : (
                    /* Empty State */
                    <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                        <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FontAwesomeIcon icon={faTags} className="h-10 w-10 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No brands found</h3>
                        <p className="text-gray-500 mb-4">
                            {searchQuery 
                                ? `No brands match "${searchQuery}"`
                                : 'Brands will appear here once available'
                            }
                        </p>
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery("")}
                                className="px-5 py-2.5 bg-violet-500 text-white rounded-xl text-sm font-medium hover:bg-violet-600 transition-colors"
                            >
                                Clear Search
                            </button>
                        )}
                    </div>
                )}

                {/* Featured Brands Section */}
                {!searchQuery && brands.length > 4 && (
                    <div className="mt-12">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1.5 h-8 bg-gradient-to-b from-violet-400 to-purple-600 rounded-full"></div>
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                                Featured <span className="text-violet-600">Brands</span>
                            </h2>
                        </div>
                        
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            {brands.slice(0, 4).map((brand) => (
                                <Link
                                    key={`featured-${brand._id}`}
                                    href={`/brands/${brand._id}`}
                                    className="group"
                                >
                                    <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                                        <div className="h-16 w-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0">
                                            <Image
                                                src={brand.image}
                                                alt={brand.name}
                                                width={48}
                                                height={48}
                                                className="object-contain"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-white text-base truncate">
                                                {brand.name}
                                            </h3>
                                            <p className="text-violet-100 text-sm mt-0.5">
                                                Shop Now
                                            </p>
                                        </div>
                                        <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                            <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3 text-white" />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}