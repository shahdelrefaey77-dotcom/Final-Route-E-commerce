'use client'

import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowLeft, faBoxOpen, faFilter, faTags, faXmark, faXmarkCircle } from "@fortawesome/free-solid-svg-icons"
import ProductCard from "@/Features/Products/components/ProductCard"
import { Product } from "@/Features/Products/types/Products.types"
import { Brand } from "../type/brand.types"

interface BrandScreenProps {
    brand: Brand
    products: Product[]
}

export default function BrandScreen({ brand, products }: BrandScreenProps) {

    return (
        <section className="min-h-screen bg-gray-50">


            <div className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
                <div className="container mx-auto px-4 py-10 sm:py-14">
                    <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
                    <Link className="hover:text-white transition-colors" href="/">Home</Link>
                    <span className="text-white/40">/</span>
                    <Link className="hover:text-white transition-colors" href="/brands">Brands</Link>
                    <span className="text-white/40">/</span><span className="text-white font-medium">{brand.name}</span>
                    </nav>
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
                        <img  src={brand.image}
                                alt={brand.name} className="w-10 h-10 object-contain" /></div>
                        <div><h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Canon</h1><p className="text-white/80 mt-1">Shop Canon products</p>
                        </div>
                        </div>
                        </div>
                        </div>


            <div className="container mx-auto px-4 py-8">
                
                {/* Results count */}
                <div className="mb-6 flex items-center gap-3 flex-wrap">
                    <span className="flex items-center gap-2 text-sm text-gray-600">
                    <FontAwesomeIcon icon={faFilter}/>
                     Active Filters:</span>
                    <Link className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-100 text-violet-700 text-sm font-medium hover:bg-violet-200 transition-colors" href="/products">
                    <FontAwesomeIcon icon={faTags} className=" text-xs"/>
                    {brand.name}
                    <FontAwesomeIcon icon={faXmark} className="text-xs"/>
                    </Link>
                    <Link className="text-sm text-gray-500 hover:text-gray-700 underline" href="/products">Clear all</Link></div>
                {/* Products Grid */}
                <main>
                    {products.length > 0 ? (
                        <div className="grid gap-4 sm:gap-6 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                            {products.map(product => (
                                <ProductCard key={product._id} info={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                            <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <FontAwesomeIcon icon={faBoxOpen} className="h-10 w-10 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                No products found
                            </h3>
                        </div>
                    )}
                </main>

            </div>
        </section>
    )
}