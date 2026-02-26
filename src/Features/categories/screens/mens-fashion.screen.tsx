import CategoryScreenLayout from "../components/CategoryScreenLayout"
import { CATEGORY_CONFIGS } from "../Config/categories.config"
import { Product } from "@/Features/Products/types/Products.types"
import { Subcategory } from "../types/Subcategory.type"

interface MensFashionScreenProps {
    products: Product[]
    subcategories: Subcategory[]
}

export default function MensFashionScreen({ products, subcategories }: MensFashionScreenProps) {
    const config = CATEGORY_CONFIGS['mens-fashion']
    
    return (
        <CategoryScreenLayout 
            config={config}
            products={products}
            subcategories={subcategories}
        />
    )
}