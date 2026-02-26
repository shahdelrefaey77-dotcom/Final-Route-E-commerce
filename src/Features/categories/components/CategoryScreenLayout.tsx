'use client'

import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBoxOpen, faFilter } from "@fortawesome/free-solid-svg-icons"
import ProductCard from "@/Features/Products/components/ProductCard"
import { Product } from "@/Features/Products/types/Products.types"
import { Subcategory } from "../types/Subcategory.type"
import { CategoryConfig } from "../Config/categories.config"
import { fa } from "zod/v4/locales"

interface CategoryScreenLayoutProps {
    config: CategoryConfig
    products: Product[]
    subcategories: Subcategory[]
}

type ViewMode = 'grid' | 'list'

export default function CategoryScreenLayout({ 
    config, 
    products
}: CategoryScreenLayoutProps) {

    const viewMode: ViewMode = 'grid'

    return (
        <section className="min-h-screen bg-gray-50">
            
            {/* Hero Banner */}
  {/* Static Hero Banner */}
<div className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
    <div className="container mx-auto px-4 py-10 sm:py-14">
        
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
                Home
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">
                {config.name}
            </span>
        </nav>

        <div className="flex items-center gap-5">
            
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
                <FontAwesomeIcon 
                    icon={config.icon} 
                    className="text-3xl"
                />
            </div>

            {/* Title */}
            <div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                    {config.name}
                </h1>
                <p className="text-white/80 mt-1">
                    {config.description}
                </p>
            </div>

        </div>
    </div>
    
</div>



            <div className="container mx-auto px-4 py-8">   
                <div className="mb-6 flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-2 text-sm text-gray-600">
                <FontAwesomeIcon icon={faFilter}/>
                Active Filters:</span>
                <Link className="text-sm text-gray-500 hover:text-gray-700 underline" href="/products">Clear all</Link>
                </div>    
                <div className="mb-6 text-sm text-gray-500">Showing {products.length} products</div>      
                <div className="flex gap-6">
                    
                    {/* Products Grid */}
                    <main className="flex-1">
                        {products.length > 0 ? (
                            <div className={`grid gap-4 sm:gap-6 ${
                                viewMode === 'grid' 
                                    ? 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4' 
                                    : 'grid-cols-1'
                            }`}>
                                {products.map(product => (
                                    <ProductCard key={product._id} info={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="container mx-auto px-4 py-8">
                                <div className="text-center py-20">
                                    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
                                        <FontAwesomeIcon icon={faBoxOpen} className="text-3xl text-gray-400"/>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                                        No Products Found
                                    </h3>
                                    <p className="text-gray-500 mb-6">
                                        No products available in this category.
                                    </p>
                                    <Link 
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors" 
                                        href="/products"
                                    >
                                        View All Products
                                    </Link>
                                </div>
                            </div>
                        )}
                    </main>

                </div>
            </div>
        </section>
    )
}