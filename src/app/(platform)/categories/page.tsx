import AllCategoriesScreen from "@/Features/categories/screens/allCategories"
import getCategories from "@/Features/categories/server/categories.action"

export default async function CategoriesPage() {
    const response = await getCategories()
    const categories = response.data

    return <AllCategoriesScreen categories={categories} />
}