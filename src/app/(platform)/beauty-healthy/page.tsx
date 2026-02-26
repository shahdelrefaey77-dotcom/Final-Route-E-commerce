import BeautyHealthyScreen from "@/Features/categories/screens/beauty-healthy.screen"
import { getProductsByCategory } from "@/Features/Products/server/products.action"
import { getSubcategoriesByCategory } from "@/Features/categories/server/subcategories.action"
import { CATEGORY_IDS } from "@/Features/categories/Config/categories.config"

export const metadata = {
    title: "Beauty & Health | E-Commerce",
    description: "Find premium skincare, makeup, and health products",
}

export default async function BeautyHealthyPage() {
    const categoryId = CATEGORY_IDS.BEAUTY_HEALTHY
    
    const [productsResponse, subcategoriesResponse] = await Promise.all([
        getProductsByCategory(categoryId),
        getSubcategoriesByCategory(categoryId)
    ])
    
    return (
        <BeautyHealthyScreen 
            products={productsResponse.data} 
            subcategories={subcategoriesResponse.data || []} 
        />
    )
}