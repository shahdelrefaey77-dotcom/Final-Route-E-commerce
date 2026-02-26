import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faLayerGroup, faArrowRight, faBoxesStacked } from "@fortawesome/free-solid-svg-icons"
import { Category } from "../types/Category.response.type"

interface AllCategoriesScreenProps {
    categories: Category[]
}

export default function AllCategoriesScreen({ categories }: AllCategoriesScreenProps) {
    return (
        <section className="min-h-screen bg-gray-50">
       <div className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <div className="container mx-auto px-4 py-12 sm:py-16">
            <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link className="hover:text-white transition-colors" href="/">Home</Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">Categories</span>
            </nav>
            <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
                <FontAwesomeIcon icon={faLayerGroup} className="text-3xl"/>
                </div>
                <div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">All Categories</h1>
                <p className="text-white/80 mt-1">Browse our wide range of product categories</p>
                </div>
                </div>
                </div>
                </div>

                <div className="container mx-auto px-4 py-10">
                    
                {/* Categories Grid */}
                {categories.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                        {categories.map((category) => (
                            <Link
                            key={category._id}
                           href={`/shop?category=${category._id}`}
                            className="group"
                            >
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-green-200 hover:-translate-y-1">
                                    {/* Image Container */}
                                    <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={category.image}
                                                alt={category.name}
                                                fill
                                                className="object-contain transition-transform duration-300 group-hover:scale-110"
                                                />
                                        </div>
                                        <div className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 transition-colors duration-300"></div>
                                    </div>
                                    
                                    <div className="p-3 sm:p-4 text-center border-t border-gray-100">
                                        <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate group-hover:text-green-600 transition-colors">
                                            {category.name}
                                        </h3>
                                        <p className="text-xs text-gray-400 mt-1 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                           view subcategories
                                            <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                        <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FontAwesomeIcon icon={faLayerGroup} className="h-10 w-10 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No categories found</h3>
                        <p className="text-gray-500 mb-4">Categories will appear here once available</p>
                    </div>
                )}

                </div>
        </section>
    )
}