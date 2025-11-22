"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Home, Calendar, Download, Mail, Sparkles, Plus, X } from "lucide-react"

const daysOfWeek = [
  { id: "saturday", name: "شنبه" },
  { id: "sunday", name: "یکشنبه" },
  { id: "monday", name: "دوشنبه" },
  { id: "tuesday", name: "سه‌شنبه" },
  { id: "wednesday", name: "چهارشنبه" },
  { id: "thursday", name: "پنجشنبه" },
  { id: "friday", name: "جمعه" },
]

const mealTimes = ["صبحانه", "ناهار", "شام"]

const sampleMeals = ["کوکو سبزی", "قیمه بادمجان", "کتلت", "آش رشته", "قورمه سبزی", "زرشک پلو با مرغ", "غذای سبزیجات"]

export default function PlannerPage() {
  const [weekPlan, setWeekPlan] = useState<Record<string, Record<string, string>>>({})
  const [isGenerating, setIsGenerating] = useState(false)

  const addMeal = (day: string, mealTime: string, meal: string) => {
    setWeekPlan((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealTime]: meal,
      },
    }))
  }

  const removeMeal = (day: string, mealTime: string) => {
    setWeekPlan((prev) => {
      const newPlan = { ...prev }
      if (newPlan[day]) {
        delete newPlan[day][mealTime]
      }
      return newPlan
    })
  }

  const generateAutoPlan = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const newPlan: Record<string, Record<string, string>> = {}
      daysOfWeek.forEach((day) => {
        newPlan[day.id] = {}
        mealTimes.forEach((mealTime, index) => {
          const randomMeal = sampleMeals[Math.floor(Math.random() * sampleMeals.length)]
          newPlan[day.id][mealTime] = randomMeal
        })
      })
      setWeekPlan(newPlan)
      setIsGenerating(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChefHat className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">FooodHosh</span>
              <Badge className="mr-2 gap-1">
                <Sparkles className="h-3 w-3" />
                پرمیوم
              </Badge>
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">برنامه غذایی هفتگی</h1>
            <p className="text-lg text-muted-foreground">
              برنامه غذایی شخصی‌سازی شده خود را بسازید یا به‌صورت خودکار تولید کنید
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              دانلود PDF
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Mail className="h-4 w-4" />
              ارسال به ایمیل
            </Button>
            <Button onClick={generateAutoPlan} disabled={isGenerating} className="gap-2">
              <Sparkles className="h-4 w-4" />
              {isGenerating ? "در حال تولید..." : "تولید خودکار"}
            </Button>
          </div>
        </div>

        {/* Weekly Planner Grid */}
        <div className="grid gap-4">
          {/* Header Row */}
          <div className="grid grid-cols-8 gap-4">
            <div className="font-bold text-center"></div>
            {daysOfWeek.map((day) => (
              <Card key={day.id} className="p-3 text-center font-bold bg-primary text-primary-foreground">
                {day.name}
              </Card>
            ))}
          </div>

          {/* Meal Rows */}
          {mealTimes.map((mealTime) => (
            <div key={mealTime} className="grid grid-cols-8 gap-4">
              <Card className="p-3 flex items-center justify-center font-semibold bg-accent">{mealTime}</Card>
              {daysOfWeek.map((day) => (
                <Card key={`${day.id}-${mealTime}`} className="p-3 min-h-[100px] relative group">
                  {weekPlan[day.id]?.[mealTime] ? (
                    <div className="h-full flex flex-col justify-between">
                      <p className="text-sm font-medium text-center">{weekPlan[day.id][mealTime]}</p>
                      <button
                        onClick={() => removeMeal(day.id, mealTime)}
                        className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity bg-destructive text-destructive-foreground rounded-full p-1"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addMeal(day.id, mealTime, sampleMeals[0])}
                      className="w-full h-full flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Plus className="h-6 w-6" />
                    </button>
                  )}
                </Card>
              ))}
            </div>
          ))}
        </div>

        {/* Tips */}
        <Card className="mt-8 p-6 bg-accent/30">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            نکات مفید
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• می‌توانید با کلیک روی هر وعده غذایی، آن را تغییر دهید</li>
            <li>• برنامه خودکار بر اساس ترجیحات و مواد موجود شما تولید می‌شود</li>
            <li>• برنامه غذایی خود را به صورت PDF دانلود یا به ایمیل ارسال کنید</li>
            <li>• تنوع غذایی برای سلامتی بهتر توصیه می‌شود</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
