import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChefHat, Calendar, Sparkles, TrendingUp, Star, Clock } from "lucide-react"

export default function HomePage() {
  const features = [
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "پیشنهاد غذا با هوش مصنوعی",
      description: "با هوش مصنوعی پیشرفته، بهترین غذاها را با مواد موجود در خانه‌تان کشف کنید",
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "برنامه غذایی هوشمند",
      description: "برنامه غذایی هفتگی شخصی‌سازی شده برای زندگی سالم‌تر",
    },
    {
      icon: <ChefHat className="h-8 w-8" />,
      title: "نسخه پرمیوم با آموزش ویدیویی",
      description: "آموزش گام‌به‌گام با ویدیوهای حرفه‌ای آشپزی",
    },
  ]

  const trendingFoods = [
    { name: "کوکو سبزی", time: "۳۰ دقیقه", rating: 4.8, image: "/kuku-sabzi-persian-herb-frittata.jpg" },
    { name: "قیمه بادمجان", time: "۴۵ دقیقه", rating: 4.9, image: "/gheymeh-bademjan-persian-eggplant-stew.jpg" },
    { name: "کتلت", time: "۲۰ دقیقه", rating: 4.7, image: "/kotlet-persian-cutlet.jpg" },
    { name: "آش رشته", time: "۶۰ دقیقه", rating: 4.9, image: "/ash-reshteh-persian-noodle-soup.jpg" },
  ]

  return (
    <div className="min-h-screen" dir="rtl">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChefHat className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">FooodHosh</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
                خانه
              </Link>
              <Link href="/about" className="text-foreground/80 hover:text-primary transition-colors">
                درباره ما
              </Link>
              <Link href="/login" className="text-foreground/80 hover:text-primary transition-colors">
                ورود
              </Link>
              <Link href="/premium">
                <Button variant="default" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  ارتقا به پرمیوم
                </Button>
              </Link>
            </div>
            <button className="md:hidden">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-accent/30 to-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <TrendingUp className="h-4 w-4" />
                هوش مصنوعی پیشرفته
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">غذا بساز، نه اسراف!</h1>
              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                کشف کن چه غذاهایی می‌تونی با مواد خونه‌ات درست کنی! با هوش مصنوعی FooodHosh، هیچ ماده غذایی هدر نمی‌ره.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/ingredients">
                  <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8">
                    شروع کن
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 bg-transparent">
                    بیشتر بدانید
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-10 w-10 rounded-full bg-muted border-2 border-background" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">+۱۰,۰۰۰ کاربر</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">۴.۹</span>
                  <span className="text-sm text-muted-foreground">(۲,۵۰۰ نظر)</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src="/beautiful-persian-food-dish-ghormeh-sabzi.jpg" alt="غذای خوشمزه" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl shadow-xl p-4 border">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <ChefHat className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">۱,۲۰۰+ دستور پخت</p>
                    <p className="text-sm text-muted-foreground">آماده برای شما</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">چرا FooodHosh؟</h2>
            <p className="text-lg text-muted-foreground text-balance">
              قابلیت‌های هوشمند برای آشپزی بهتر و زندگی سالم‌تر
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow border-2">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Foods Section */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">غذاهای محبوب امروز</h2>
              <p className="text-muted-foreground">پرطرفدارترین دستور پخت‌ها در FooodHosh</p>
            </div>
            <Link href="/suggestions">
              <Button variant="outline">مشاهده همه</Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingFoods.map((food, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative h-48">
                  <img src={food.image || "/placeholder.svg"} alt={food.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{food.rating}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2">{food.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{food.time}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
            <div className="relative p-12 md:p-16 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">آماده‌اید آشپزی را متحول کنید؟</h2>
              <p className="text-lg text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
                همین حالا مواد غذایی‌تان را وارد کنید و غذاهای شگفت‌انگیزی را کشف کنید
              </p>
              <Link href="/ingredients">
                <Button size="lg" className="text-lg h-14 px-8">
                  شروع کنید - رایگان است!
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">FooodHosh</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                پلتفرم هوشمند کشف و تهیه غذا با هوش مصنوعی
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">دسترسی سریع</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors">
                    صفحه اصلی
                  </Link>
                </li>
                <li>
                  <Link href="/ingredients" className="hover:text-primary transition-colors">
                    انتخاب مواد
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors">
                    درباره ما
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">حساب کاربری</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/login" className="hover:text-primary transition-colors">
                    ورود
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-primary transition-colors">
                    ثبت‌نام
                  </Link>
                </li>
                <li>
                  <Link href="/premium" className="hover:text-primary transition-colors">
                    نسخه پرمیوم
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">تماس با ما</h3>
              <p className="text-sm text-muted-foreground mb-4">info@fooodhosh.com</p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <span className="sr-only">اینستاگرام</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <span className="sr-only">تلگرام</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18.717-2.415 11.394-2.415 11.394-.096.412-.349.512-.703.318l-3.847-2.835-1.854 1.785c-.205.205-.377.377-.773.377l.276-3.914 7.136-6.446c.311-.277-.068-.431-.482-.154l-8.814 5.548-3.8-1.189c-.827-.258-.843-.827.172-1.225l14.872-5.733c.69-.258 1.294.154 1.069 1.225-.001 0-.001.001-.002.002z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© ۲۰۲۵ FooodHosh. تمامی حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
