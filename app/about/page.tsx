import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChefHat, Home, Target, Lightbulb, TrendingUp, Heart, Sparkles } from "lucide-react"

const teamMembers = [
  { name: "سارا احمدی", role: "بنیانگذار و مدیرعامل", avatar: "/placeholder.svg?height=200&width=200" },
  { name: "علی محمدی", role: "مدیر فنی", avatar: "/placeholder.svg?height=200&width=200" },
  { name: "مریم رضایی", role: "طراح تجربه کاربری", avatar: "/placeholder.svg?height=200&width=200" },
  { name: "حسین کریمی", role: "متخصص هوش مصنوعی", avatar: "/placeholder.svg?height=200&width=200" },
]

const values = [
  {
    icon: <Target className="h-8 w-8" />,
    title: "هدف ما",
    description: "کاهش اسراف غذایی و کمک به خانواده‌ها برای استفاده بهینه از مواد غذایی موجود",
  },
  {
    icon: <Lightbulb className="h-8 w-8" />,
    title: "نوآوری",
    description: "استفاده از هوش مصنوعی برای ایجاد تجربه‌ای شخصی‌سازی‌شده و هوشمند",
  },
  {
    icon: <Heart className="h-8 w-8" />,
    title: "اشتیاق",
    description: "عشق به غذای خوب و خوشمزه و کمک به مردم برای آشپزی بهتر",
  },
]

const stats = [
  { number: "10,000+", label: "کاربر فعال" },
  { number: "1,200+", label: "دستور پخت" },
  { number: "50,000+", label: "غذای پیشنهادی" },
  { number: "95%", label: "رضایت کاربران" },
]

export default function AboutPage() {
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
      <section className="py-16 md:py-24 bg-gradient-to-b from-accent/30 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">درباره FooodHosh</h1>
          <p className="text-xl text-muted-foreground mb-8 text-balance max-w-3xl mx-auto leading-relaxed">
            ما یک استارتاپ نوآور هستیم که با استفاده از هوش مصنوعی، به کاهش اسراف غذایی و بهبود تجربه آشپزی کمک می‌کنیم
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">مأموریت ما</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                هر روز میلیون‌ها تن مواد غذایی در سراسر جهان هدر می‌رود. ما معتقدیم که با استفاده هوشمندانه از فناوری،
                می‌توانیم به مردم کمک کنیم تا با مواد موجود در خانه، غذاهای خوشمزه و متنوعی بپزند.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                FooodHosh با ترکیب هوش مصنوعی پیشرفته و دانش آشپزی سنتی، پلتفرمی ایجاد کرده که نه‌تنها به کاهش اسراف کمک
                می‌کند، بلکه تجربه آشپزی را برای همه لذت‌بخش‌تر می‌سازد.
              </p>
            </div>
            <div className="relative">
              <img src="/placeholder.svg?height=500&width=600" alt="تیم FooodHosh" className="rounded-2xl shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">ارزش‌های ما</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">دستاوردهای ما</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <p className="text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">تیم ما</h2>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
            تیمی متشکل از افراد با استعداد و پرشور که به دنبال ایجاد تغییری مثبت در جهان هستند
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden text-center hover:shadow-lg transition-shadow">
                <img src={member.avatar || "/placeholder.svg"} alt={member.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
            <div className="relative p-12 md:p-16">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="h-10 w-10 text-primary" />
                <h2 className="text-3xl md:text-4xl font-bold">چشم‌انداز آینده</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                ما به دنبال گسترش FooodHosh به سراسر منطقه و ایجاد بزرگترین پلتفرم آشپزی هوشمند فارسی‌زبان هستیم. در
                آینده، قصد داریم:
              </p>
              <ul className="space-y-3 text-lg mb-8">
                <li className="flex items-start gap-3">
                  <Sparkles className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <span>افزودن هزاران دستور پخت جدید با همکاری سرآشپزهای حرفه‌ای</span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <span>توسعه اپلیکیشن موبایل برای دسترسی آسان‌تر</span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <span>ایجاد انجمن آشپزی برای تبادل تجربیات کاربران</span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <span>همکاری با فروشگاه‌های مواد غذایی برای خرید آسان مواد</span>
                </li>
              </ul>
              <Link href="/ingredients">
                <Button size="lg" className="gap-2">
                  <ChefHat className="h-5 w-5" />
                  همین حالا شروع کنید
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">تماس با ما</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            سوال، پیشنهاد یا انتقادی دارید؟ دوست داریم از شما بشنویم!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline">
              ارسال ایمیل: info@fooodhosh.com
            </Button>
            <Button size="lg" variant="outline">
              پیگیری در شبکه‌های اجتماعی
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
