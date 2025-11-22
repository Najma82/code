import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChefHat, Home, Check, X, Sparkles, Video, Calendar, BookOpen, Star } from "lucide-react"

const features = {
  free: [
    { name: "پیشنهاد غذا با هوش مصنوعی", available: true },
    { name: "جستجو در بیش از 1000 دستور پخت", available: true },
    { name: "نمایش مواد لازم", available: true },
    { name: "فیلترهای پیشرفته", available: true },
    { name: "دستور پخت کامل", available: false },
    { name: "آموزش‌های ویدیویی", available: false },
    { name: "برنامه غذایی هفتگی", available: false },
    { name: "ذخیره غذاهای مورد علاقه", available: false },
    { name: "نکات حرفه‌ای آشپزی", available: false },
    { name: "پشتیبانی اختصاصی", available: false },
  ],
  premium: [
    { name: "پیشنهاد غذا با هوش مصنوعی", available: true },
    { name: "جستجو در بیش از 1000 دستور پخت", available: true },
    { name: "نمایش مواد لازم", available: true },
    { name: "فیلترهای پیشرفته", available: true },
    { name: "دستور پخت کامل", available: true },
    { name: "آموزش‌های ویدیویی", available: true },
    { name: "برنامه غذایی هفتگی", available: true },
    { name: "ذخیره غذاهای مورد علاقه", available: true },
    { name: "نکات حرفه‌ای آشپزی", available: true },
    { name: "پشتیبانی اختصاصی", available: true },
  ],
}

const premiumBenefits = [
  {
    icon: <Video className="h-8 w-8" />,
    title: "آموزش‌های ویدیویی",
    description: "دسترسی به بیش از 500 ویدیوی آموزشی با کیفیت حرفه‌ای",
  },
  {
    icon: <Calendar className="h-8 w-8" />,
    title: "برنامه غذایی هوشمند",
    description: "تولید خودکار برنامه غذایی هفتگی بر اساس ترجیحات شما",
  },
  {
    icon: <BookOpen className="h-8 w-8" />,
    title: "دستور پخت کامل",
    description: "راهنمای گام‌به‌گام با نکات و ترفندهای حرفه‌ای",
  },
  {
    icon: <Star className="h-8 w-8" />,
    title: "ذخیره و سازماندهی",
    description: "ذخیره غذاهای مورد علاقه و دسته‌بندی آن‌ها",
  },
]

export default function PremiumPage() {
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

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            پیشنهاد ویژه
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">ارتقا به نسخه پرمیوم FooodHosh</h1>
          <p className="text-xl text-muted-foreground mb-8 text-balance max-w-3xl mx-auto">
            با نسخه پرمیوم، به تمامی امکانات پیشرفته دسترسی پیدا کنید و آشپزی را به سطح حرفه‌ای برسانید
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">فقط</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold">۹۹,۰۰۰</span>
                <span className="text-2xl text-muted-foreground">تومان / ماه</span>
              </div>
            </div>
          </div>
          <Button size="lg" className="mt-8 text-lg h-14 px-8 gap-2">
            <Sparkles className="h-5 w-5" />
            خرید اشتراک پرمیوم
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">مزایای نسخه پرمیوم</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {premiumBenefits.map((benefit, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">مقایسه امکانات</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Free Plan */}
            <Card className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">نسخه رایگان</h3>
                <p className="text-4xl font-bold">رایگان</p>
              </div>
              <ul className="space-y-3">
                {features.free.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    {feature.available ? (
                      <Check className="h-5 w-5 text-green-600 shrink-0" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground shrink-0" />
                    )}
                    <span className={feature.available ? "" : "text-muted-foreground"}>{feature.name}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full mt-8 bg-transparent" size="lg">
                نسخه فعلی
              </Button>
            </Card>

            {/* Premium Plan */}
            <Card className="p-8 border-2 border-primary relative overflow-hidden">
              <div className="absolute top-4 left-4">
                <Badge className="gap-1">
                  <Sparkles className="h-3 w-3" />
                  محبوب
                </Badge>
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">نسخه پرمیوم</h3>
                <p className="text-4xl font-bold mb-1">۹۹,۰۰۰ تومان</p>
                <p className="text-sm text-muted-foreground">در ماه</p>
              </div>
              <ul className="space-y-3">
                {features.premium.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-600 shrink-0" />
                    <span>{feature.name}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full mt-8 gap-2" size="lg">
                <Sparkles className="h-4 w-4" />
                خرید اشتراک
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
            <div className="relative p-12 md:p-16 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">آماده برای تجربه کامل؟</h2>
              <p className="text-lg text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
                با پرمیوم FooodHosh، دنیای جدیدی از آشپزی را تجربه کنید
              </p>
              <Button size="lg" className="text-lg h-14 px-8 gap-2">
                <Sparkles className="h-5 w-5" />
                شروع کنید
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
