"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Home, ArrowRight, Clock, Users, Filter, Star } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const mockRecipes = [
  {
    id: "1",
    name: "کوکو سبزی",
    image: "/kuku-sabzi-persian-herb-frittata.jpg",
    time: "30 دقیقه",
    difficulty: "آسان",
    servings: "4 نفر",
    match: 95,
    category: "صبحانه",
    diet: "گیاهی",
    rating: 4.8,
    ingredients: ["تخم مرغ", "جعفری", "گشنیز", "شوید", "تره", "گردو"],
  },
  {
    id: "2",
    name: "قیمه بادمجان",
    image: "/gheymeh-bademjan-persian-eggplant-stew.jpg",
    time: "45 دقیقه",
    difficulty: "متوسط",
    servings: "6 نفر",
    match: 88,
    category: "ناهار",
    diet: "سنتی",
    rating: 4.9,
    ingredients: ["گوشت چرخ کرده", "بادمجان", "پیاز", "رب گوجه", "زردچوبه", "سیب زمینی"],
  },
  {
    id: "3",
    name: "کتلت",
    image: "/kotlet-persian-cutlet.jpg",
    time: "20 دقیقه",
    difficulty: "آسان",
    servings: "4 نفر",
    match: 92,
    category: "شام",
    diet: "سنتی",
    rating: 4.7,
    ingredients: ["گوشت چرخ کرده", "سیب زمینی", "تخم مرغ", "پیاز", "زردچوبه"],
  },
  {
    id: "4",
    name: "آش رشته",
    image: "/ash-reshteh-persian-noodle-soup.jpg",
    time: "60 دقیقه",
    difficulty: "متوسط",
    servings: "8 نفر",
    match: 85,
    category: "ناهار",
    diet: "گیاهی",
    rating: 4.9,
    ingredients: ["رشته", "عدس", "نخود", "لوبیا", "جعفری", "گشنیز", "شوید", "اسفناج"],
  },
  {
    id: "5",
    name: "قورمه سبزی",
    image: "/beautiful-persian-food-dish-ghormeh-sabzi.jpg",
    time: "90 دقیقه",
    difficulty: "متوسط",
    servings: "6 نفر",
    match: 90,
    category: "ناهار",
    diet: "سنتی",
    rating: 4.9,
    ingredients: ["گوشت گوسفند", "لوبیا قرمز", "جعفری", "گشنیز", "تره", "لیمو عمانی"],
  },
  {
    id: "6",
    name: "سالاد شیرازی",
    image: "/placeholder.svg?height=300&width=400",
    time: "10 دقیقه",
    difficulty: "آسان",
    servings: "4 نفر",
    match: 78,
    category: "میان‌وعده",
    diet: "رژیمی",
    rating: 4.6,
    ingredients: ["گوجه فرنگی", "خیار", "پیاز", "لیمو"],
  },
]

function SuggestionsContent() {
  const searchParams = useSearchParams()
  const ingredientsParam = searchParams.get("ingredients")
  const selectedIngredients = ingredientsParam ? ingredientsParam.split(",") : []

  const [mealFilter, setMealFilter] = useState<string>("all")
  const [dietFilter, setDietFilter] = useState<string>("all")
  const [timeFilter, setTimeFilter] = useState<string>("all")

  const filteredRecipes = mockRecipes.filter((recipe) => {
    if (mealFilter !== "all" && recipe.category !== mealFilter) return false
    if (dietFilter !== "all" && recipe.diet !== dietFilter) return false
    if (timeFilter !== "all") {
      const time = Number.parseInt(recipe.time)
      if (timeFilter === "quick" && time > 30) return false
      if (timeFilter === "medium" && (time <= 30 || time > 60)) return false
      if (timeFilter === "long" && time <= 60) return false
    }
    return true
  })

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChefHat className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">FooodHosh</span>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/ingredients">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <ArrowRight className="h-4 w-4" />
                  بازگشت به مواد
                </Button>
              </Link>
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <Home className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">پیشنهادهای غذا برای شما</h1>
          <p className="text-lg text-muted-foreground mb-4">
            بر اساس {selectedIngredients.length} ماده غذایی انتخاب شده، {filteredRecipes.length} غذا پیدا کردیم
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedIngredients.slice(0, 5).map((ingredient) => (
              <Badge key={ingredient} variant="secondary">
                {ingredient}
              </Badge>
            ))}
            {selectedIngredients.length > 5 && (
              <Badge variant="outline">+{selectedIngredients.length - 5} مورد دیگر</Badge>
            )}
          </div>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h2 className="font-semibold">فیلترها</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">نوع وعده</label>
              <Select value={mealFilter} onValueChange={setMealFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="همه" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">همه</SelectItem>
                  <SelectItem value="صبحانه">صبحانه</SelectItem>
                  <SelectItem value="ناهار">ناهار</SelectItem>
                  <SelectItem value="شام">شام</SelectItem>
                  <SelectItem value="میان‌وعده">میان‌وعده</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">رژیم غذایی</label>
              <Select value={dietFilter} onValueChange={setDietFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="همه" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">همه</SelectItem>
                  <SelectItem value="گیاهی">گیاهی</SelectItem>
                  <SelectItem value="رژیمی">رژیمی</SelectItem>
                  <SelectItem value="سنتی">سنتی</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">زمان آماده‌سازی</label>
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="همه" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">همه</SelectItem>
                  <SelectItem value="quick">سریع (کمتر از 30 دقیقه)</SelectItem>
                  <SelectItem value="medium">متوسط (30-60 دقیقه)</SelectItem>
                  <SelectItem value="long">طولانی (بیش از 60 دقیقه)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Recipes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <Link key={recipe.id} href={`/recipe/${recipe.id}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer h-full">
                <div className="relative h-56">
                  <img
                    src={recipe.image || "/placeholder.svg"}
                    alt={recipe.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 flex gap-2">
                    <Badge className="bg-primary text-primary-foreground">{recipe.match}% تطابق</Badge>
                    <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 ml-1" />
                      {recipe.rating}
                    </Badge>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <h3 className="text-white font-bold text-xl">{recipe.name}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{recipe.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{recipe.servings}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {recipe.difficulty}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {recipe.category}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {recipe.diet}
                    </Badge>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredRecipes.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-lg text-muted-foreground mb-4">با فیلترهای انتخابی هیچ غذایی یافت نشد</p>
            <Button
              onClick={() => {
                setMealFilter("all")
                setDietFilter("all")
                setTimeFilter("all")
              }}
            >
              حذف فیلترها
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}

export default function SuggestionsPage() {
  return (
    <Suspense fallback={<div>در حال بارگذاری...</div>}>
      <SuggestionsContent />
    </Suspense>
  )
}
