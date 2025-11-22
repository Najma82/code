import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Home, ArrowRight, Clock, Users, Star, Lock, CheckCircle2, XCircle, TrendingUp } from "lucide-react"

const mockRecipes: Record<string, any> = {
  "1": {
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
    reviews: 245,
    description: "کوکو سبزی یکی از غذاهای سنتی و محبوب ایرانی است که با ترکیب سبزیجات معطر و تخم‌مرغ تهیه می‌شود.",
    ingredients: [
      { name: "تخم مرغ", amount: "6 عدد", available: true },
      { name: "جعفری", amount: "1 پیمانه", available: true },
      { name: "گشنیز", amount: "1 پیمانه", available: true },
      { name: "شوید", amount: "1 پیمانه", available: true },
      { name: "تره", amount: "½ پیمانه", available: true },
      { name: "گردو", amount: "½ پیمانه", available: false },
      { name: "نمک و فلفل", amount: "به مقدار لازم", available: true },
    ],
  },
  "2": {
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
    reviews: 412,
    description: "خورش قیمه بادمجان یکی از خوشمزه‌ترین خورش‌های ایرانی است که با گوشت، بادمجان و نخود تهیه می‌شود.",
    ingredients: [
      { name: "گوشت چرخ کرده", amount: "500 گرم", available: true },
      { name: "بادمجان", amount: "3 عدد", available: true },
      { name: "پیاز", amount: "2 عدد", available: true },
      { name: "رب گوجه", amount: "3 قاشق", available: true },
      { name: "زردچوبه", amount: "1 قاشق", available: true },
      { name: "سیب زمینی", amount: "2 عدد", available: true },
      { name: "نخود", amount: "1 پیمانه", available: false },
    ],
  },
}

export default function RecipePage({ params }: { params: { id: string } }) {
  const recipe = mockRecipes[params.id] || mockRecipes["1"]

  const availableIngredients = recipe.ingredients.filter((i: any) => i.available).length
  const totalIngredients = recipe.ingredients.length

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
              <Link href="/suggestions">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <ArrowRight className="h-4 w-4" />
                  بازگشت به پیشنهادها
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
        {/* Recipe Header */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src={recipe.image || "/placeholder.svg"}
              alt={recipe.name}
              className="w-full h-full object-cover min-h-[400px]"
            />
            <div className="absolute top-4 right-4 flex gap-2">
              <Badge className="bg-primary text-primary-foreground text-base px-4 py-2">{recipe.match}% تطابق</Badge>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="secondary">{recipe.category}</Badge>
              <Badge variant="outline">{recipe.diet}</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{recipe.name}</h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{recipe.description}</p>

            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-bold text-lg">{recipe.rating}</span>
                <span className="text-sm text-muted-foreground">({recipe.reviews} نظر)</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 text-center">
                <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">زمان</p>
                <p className="font-bold">{recipe.time}</p>
              </Card>
              <Card className="p-4 text-center">
                <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">تعداد</p>
                <p className="font-bold">{recipe.servings}</p>
              </Card>
              <Card className="p-4 text-center">
                <TrendingUp className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">سختی</p>
                <p className="font-bold">{recipe.difficulty}</p>
              </Card>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">مواد لازم</h2>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">مواد موجود</span>
                  <span className="text-sm font-bold">
                    {availableIngredients} از {totalIngredients}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${(availableIngredients / totalIngredients) * 100}%` }}
                  />
                </div>
              </div>
              <ul className="space-y-3">
                {recipe.ingredients.map((ingredient: any, index: number) => (
                  <li key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      {ingredient.available ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                      <span className={ingredient.available ? "" : "text-muted-foreground"}>{ingredient.name}</span>
                    </div>
                    <span className="text-muted-foreground">{ingredient.amount}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Premium Section */}
            <Card className="p-6 mt-6 bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Lock className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">دستور پخت کامل در نسخه پرمیوم</h3>
                  <p className="text-muted-foreground mb-4">
                    با ارتقا به نسخه پرمیوم، دسترسی کامل به دستور پخت گام‌به‌گام، آموزش‌های ویدیویی و نکات حرفه‌ای آشپزی
                    داشته باشید
                  </p>
                  <Link href="/premium">
                    <Button className="gap-2">
                      <Star className="h-4 w-4" />
                      ارتقا به پرمیوم
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>

          {/* Similar Recipes Sidebar */}
          <div>
            <h3 className="text-xl font-bold mb-4">غذاهای مشابه</h3>
            <div className="space-y-4">
              {Object.values(mockRecipes)
                .filter((r: any) => r.id !== recipe.id)
                .slice(0, 3)
                .map((similar: any) => (
                  <Link key={similar.id} href={`/recipe/${similar.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="flex gap-3">
                        <img
                          src={similar.image || "/placeholder.svg"}
                          alt={similar.name}
                          className="w-24 h-24 object-cover"
                        />
                        <div className="flex-1 p-3">
                          <h4 className="font-bold mb-1">{similar.name}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{similar.time}</span>
                          </div>
                          <Badge variant="secondary" className="mt-2 text-xs">
                            {similar.match}% تطابق
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
