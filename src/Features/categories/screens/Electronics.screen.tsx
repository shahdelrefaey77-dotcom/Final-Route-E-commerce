import CategoryScreenLayout from "../components/CategoryScreenLayout"
import { CATEGORY_CONFIGS } from "../Config/categories.config"
import { Product } from "@/Features/Products/types/Products.types"
import { Subcategory } from "../types/Subcategory.type"

interface ElectronicsScreenProps {
    products: Product[]
    subcategories: Subcategory[]
}

export default function ElectronicsScreen({ products, subcategories }: ElectronicsScreenProps) {
    const config = CATEGORY_CONFIGS['electronics']
    
    return (
        <CategoryScreenLayout 
            config={config}
            products={products}
            subcategories={subcategories}
        />
    )
}