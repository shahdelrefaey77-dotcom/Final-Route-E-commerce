import CategoryScreenLayout from "../components/CategoryScreenLayout"
import { CATEGORY_CONFIGS } from "../Config/categories.config"
import { Product } from "@/Features/Products/types/Products.types"
import { Subcategory } from "../types/Subcategory.type"

interface WomensFashionScreenProps {
    products: Product[]
    subcategories: Subcategory[]
}

export default function WomensFashionScreen({ products, subcategories }: WomensFashionScreenProps) {
    const config = CATEGORY_CONFIGS['womens-fashion']
    
    return (
        <CategoryScreenLayout 
            config={config}
            products={products}
            subcategories={subcategories}
        />
    )
}