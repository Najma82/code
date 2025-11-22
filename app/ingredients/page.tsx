"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Search, Home, ArrowRight, X } from "lucide-react"

const categories = [
  {
    id: "vegetables",
    name: "سبزیجات",
    icon: "🥦",
    color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    items: ["گوجه فرنگی", "پیاز", "سیب زمینی", "هویج", "بادمجان", "فلفل دلمه", "کدو", "کلم", "خیار", "کاهو"],
  },
  {
    id: "meat",
    name: "گوشت",
    icon: "🍖",
    color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    items: ["گوشت گوساله", "گوشت گوسفند", "مرغ", "گوشت چرخ کرده", "ران مرغ", "سینه مرغ"],
  },
  {
    id: "fish",
    name: "ماهی",
    icon: "🐟",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    items: ["ماهی قزل آلا", "ماهی تن", "میگو", "ماهی سفید"],
  },
  {
    id: "eggs",
    name: "تخم‌مرغ و لبنیات",
    icon: "🥚",
    color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    items: ["تخم مرغ", "شیر", "ماست", "پنیر", "خامه", "کره"],
  },
  {
    id: "bread",
    name: "نان و غلات",
    icon: "🍞",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    items: ["نان سنگک", "نان لواش", "برنج", "ماکارونی", "رشته", "بلغور"],
  },
  {
    id: "legumes",
    name: "حبوبات",
    icon: "🫘",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    items: ["عدس", "لوبیا چیتی", "لوبیا سفید", "لوبیا قرمز", "نخود", "ماش"],
  },
  {
    id: "herbs",
    name: "سبزی و چاشنی",
    icon: "🌿",
    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    items: ["جعفری", "گشنیز", "شوید", "تره", "نعنا", "ریحان", "اسفناج", "سیر", "زنجبیل"],
  },
  {
    id: "spices",
    name: "ادویه",
    icon: "🧂",
    color: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
    items: ["زعفران", "زردچوبه", "دارچین", "فلفل", "زیره", "گلپر", "هل"],
  },
  {
    id: "canned",
    name: "کنسروی",
    icon: "🥫",
    color: "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400",
    items: ["رب گوجه", "کنسرو قارچ", "کنسرو ذرت", "کنسرو نخود", "کنسرو لوبیا"],
  },
  {
    id: "nuts",
    name: "خشکبار",
    icon: "🥜",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    items: ["گردو", "بادام", "پسته", "مویز", "خرما", "کشمش"],
  },
]

export default function IngredientsPage() {
  const router = useRouter()
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const toggleIngredient = (ingredient: string) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient) ? prev.filter((item) => item !== ingredient) : [...prev, ingredient],
    )
  }

  const removeIngredient = (ingredient: string) => {
    setSelectedIngredients((prev) => prev.filter((item) => item !== ingredient))
  }

  const handleSubmit = () => {
    if (selectedIngredients.length > 0) {
      router.push(`/suggestions?ingredients=${selectedIngredients.join(",")}`)
    }
  }

  const filteredCategories = categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase())),
    }))
    .filter((category) => category.items.length > 0)

  const displayCategories = activeCategory
    ? filteredCategories.filter((cat) => cat.id === activeCategory)
    : filteredCategories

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
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">مواد غذایی خود را انتخاب کنید</h1>
          <p className="text-lg text-muted-foreground">
            از لیست زیر مواد موجود در خانه را انتخاب کنید تا بهترین غذاها را برایتان پیدا کنیم
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="جستجوی مواد غذایی..."
              className="pr-10 h-12 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          <Button
            variant={activeCategory === null ? "default" : "outline"}
            onClick={() => setActiveCategory(null)}
            className="gap-2"
          >
            همه دسته‌ها
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="gap-2"
            >
              <span>{category.icon}</span>
              {category.name}
            </Button>
          ))}
        </div>

        {/* Selected Ingredients Bar */}
        {selectedIngredients.length > 0 && (
          <Card className="p-4 mb-8 sticky top-20 z-40 bg-card/95 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm font-semibold mb-2">مواد انتخاب شده ({selectedIngredients.length})</p>
                <div className="flex flex-wrap gap-2">
                  {selectedIngredients.map((ingredient) => (
                    <Badge key={ingredient} variant="secondary" className="gap-1 pl-1 pr-3 py-1.5 text-sm">
                      {ingredient}
                      <button
                        onClick={() => removeIngredient(ingredient)}
                        className="hover:bg-muted-foreground/20 rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
              <Button onClick={handleSubmit} size="lg" className="shrink-0 gap-2">
                مشاهده پیشنهادها
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </Card>
        )}

        {/* Ingredients Grid */}
        <div className="space-y-8">
          {displayCategories.map((category) => (
            <div key={category.id}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{category.icon}</span>
                <h2 className="text-2xl font-bold">{category.name}</h2>
                <Badge variant="outline" className="mr-auto">
                  {category.items.length} مورد
                </Badge>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {category.items.map((item) => (
                  <button
                    key={item}
                    onClick={() => toggleIngredient(item)}
                    className={`
                      p-4 rounded-lg border-2 text-center font-medium transition-all
                      hover:scale-105 hover:shadow-md
                      ${
                        selectedIngredients.includes(item)
                          ? `${category.color} border-current shadow-md scale-105`
                          : "bg-card border-border hover:border-primary/50"
                      }
                    `}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {displayCategories.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-lg text-muted-foreground">موردی یافت نشد. لطفاً جستجوی دیگری امتحان کنید.</p>
          </Card>
        )}

        {/* Bottom CTA */}
        {selectedIngredients.length === 0 && (
          <Card className="mt-12 p-8 text-center bg-accent/50">
            <p className="text-lg text-muted-foreground">
              حداقل یک ماده غذایی انتخاب کنید تا بتوانیم غذاهایی برای شما پیشنهاد دهیم
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}
