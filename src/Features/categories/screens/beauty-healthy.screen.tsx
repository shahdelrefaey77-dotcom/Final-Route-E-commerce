import CategoryScreenLayout from "../components/CategoryScreenLayout"
import { CATEGORY_CONFIGS } from "../Config/categories.config"
import { Product } from "@/Features/Products/types/Products.types"
import { Subcategory } from "../types/Subcategory.type"

interface BeautyHealthyScreenProps {
    products: Product[]
    subcategories: Subcategory[]
}

export default function BeautyHealthyScreen({ products, subcategories }: BeautyHealthyScreenProps) {
    const config = CATEGORY_CONFIGS['beauty-healthy']
    
    return (
        <CategoryScreenLayout 
            config={config}
            products={products}
            subcategories={subcategories}
        />
    )
}