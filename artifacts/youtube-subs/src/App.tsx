import React from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { CheckCircle2, PlaySquare, Download, Music, Shield, Star, MessagesSquare, Send, Youtube, Phone, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const queryClient = new QueryClient();

// FORM SCHEMA
const orderFormSchema = z.object({
  fullName: z.string().min(2, { message: "الاسم الكامل مطلوب" }),
  email: z.string().email({ message: "البريد الإلكتروني غير صحيح" }),
  phone: z.string().min(8, { message: "رقم الجوال مطلوب" }),
  plan: z.string({ required_error: "الرجاء اختيار الباقة" }),
});

type OrderFormValues = z.infer<typeof orderFormSchema>;

function Home() {
  const { toast } = useToast();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      plan: "",
    },
  });

  function onSubmit(data: OrderFormValues) {
    console.log(data);
    toast({
      title: "تم استلام طلبك بنجاح!",
      description: "سنتواصل معك قريباً لتفعيل الاشتراك.",
      variant: "default",
    });
    form.reset();
  }

  return (
    <div className="min-h-screen w-full bg-background font-sans overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Youtube className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">يوتيوب بريميوم بالعربي</span>
          </div>
          <Button variant="default" size="sm" className="rounded-full px-6 font-medium shadow-sm hover:shadow-md transition-shadow" onClick={() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-nav-order">
            اطلب الآن
          </Button>
        </div>
      </nav>

      <main className="pt-16">
        {/* HERO SECTION */}
        <section className="relative w-full py-24 md:py-32 lg:py-48 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background z-0" />
          <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="secondary" className="mb-6 py-1.5 px-4 text-sm bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                أفضل الأسعار في العالم العربي
              </Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight text-foreground">
                استمتع بيوتيوب <span className="text-primary">بدون إعلانات</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                اشترك الآن في يوتيوب بريميوم بأقل الأسعار. فعل حسابك الخاص رسمياً واستمتع بمشاهدة متواصلة، تشغيل في الخلفية، وتحميل للمشاهدة بدون إنترنت.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5" onClick={() => document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-hero-plans">
                  عرض الباقات
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-hero-features">
                  اكتشف المميزات
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">مميزات يوتيوب بريميوم</h2>
              <p className="text-muted-foreground text-lg">تجربة مختلفة كلياً عن اليوتيوب العادي</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: PlaySquare, title: "بدون إعلانات", desc: "شاهد ملايين الفيديوهات بدون أي إعلانات مزعجة" },
                { icon: Download, title: "تحميل الفيديوهات", desc: "حمل الفيديوهات وشاهدها لاحقاً بدون اتصال بالإنترنت" },
                { icon: Music, title: "YouTube Music", desc: "استمع للموسيقى مجاناً مع تطبيق يوتيوب ميوزك بريميوم" },
                { icon: Shield, title: "تشغيل في الخلفية", desc: "استمر في الاستماع حتى عند إغلاق الشاشة أو استخدام تطبيق آخر" }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                        <feature.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PLANS SECTION */}
        <section id="plans" className="py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">باقات الاشتراك</h2>
              <p className="text-muted-foreground text-lg">اختر الباقة المناسبة لاحتياجاتك</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              {/* Individual Plan */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
                <Card className="relative overflow-hidden border-border/50 hover:border-primary/30 transition-colors">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-2">فردي</h3>
                    <p className="text-muted-foreground mb-6">اشتراك لحساب واحد</p>
                    <div className="mb-6">
                      <span className="text-4xl font-black">29</span>
                      <span className="text-muted-foreground ml-1">ريال/شهر</span>
                    </div>
                    <ul className="space-y-4 mb-8">
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" /> تفعيل على حسابك الشخصي</li>
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" /> جميع مميزات بريميوم</li>
                      <li className="flex items-center gap-3 text-sm text-muted-foreground"><CheckCircle2 className="w-5 h-5 text-muted/30 flex-shrink-0" /> لا يمكن مشاركة الحساب</li>
                    </ul>
                    <Button className="w-full rounded-full" variant="outline" onClick={() => {
                      form.setValue("plan", "فردي");
                      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
                    }} data-testid="button-plan-individual">
                      اختر الباقة
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Family Plan */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
                <Card className="relative overflow-hidden border-primary shadow-xl shadow-primary/10 transform md:-translate-y-4">
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary hover:bg-primary text-primary-foreground font-bold shadow-sm">الأكثر شيوعاً</Badge>
                  </div>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-2">عائلي</h3>
                    <p className="text-muted-foreground mb-6">حتى 6 أفراد</p>
                    <div className="mb-6">
                      <span className="text-4xl font-black text-primary">49</span>
                      <span className="text-muted-foreground ml-1">ريال/شهر</span>
                    </div>
                    <ul className="space-y-4 mb-8">
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" /> تفعيل على حسابك الشخصي</li>
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" /> جميع مميزات بريميوم</li>
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" /> مشاركة مع 5 أفراد من العائلة</li>
                    </ul>
                    <Button className="w-full rounded-full h-12 text-md shadow-md hover:shadow-lg transition-shadow" onClick={() => {
                      form.setValue("plan", "عائلي");
                      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
                    }} data-testid="button-plan-family">
                      اختر الباقة
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Student Plan */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
                <Card className="relative overflow-hidden border-border/50 hover:border-primary/30 transition-colors">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-2">طلابي</h3>
                    <p className="text-muted-foreground mb-6">للطلاب فقط (يتطلب إثبات)</p>
                    <div className="mb-6">
                      <span className="text-4xl font-black">15</span>
                      <span className="text-muted-foreground ml-1">ريال/شهر</span>
                    </div>
                    <ul className="space-y-4 mb-8">
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" /> تفعيل على حسابك الشخصي</li>
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" /> جميع مميزات بريميوم</li>
                      <li className="flex items-center gap-3 text-sm text-muted-foreground"><CheckCircle2 className="w-5 h-5 text-muted/30 flex-shrink-0" /> يتطلب بريد جامعي فعال</li>
                    </ul>
                    <Button className="w-full rounded-full" variant="outline" onClick={() => {
                      form.setValue("plan", "طلابي");
                      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
                    }} data-testid="button-plan-student">
                      اختر الباقة
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-16">كيف يعمل الاشتراك؟</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-border -translate-y-1/2 z-0" />
              
              {[
                { step: "1", title: "اختر الباقة", desc: "حدد الباقة المناسبة لك من الباقات المتوفرة" },
                { step: "2", title: "أرسل طلبك", desc: "قم بتعبئة نموذج الطلب ببياناتك الصحيحة" },
                { step: "3", title: "استمتع فوراً", desc: "سيتم التواصل معك لتفعيل الاشتراك خلال دقائق" }
              ].map((item, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-background border-4 border-primary text-primary flex items-center justify-center text-2xl font-black mb-6 shadow-sm">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm max-w-[200px] mx-auto">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">آراء العملاء</h2>
              <p className="text-muted-foreground text-lg">نفخر بثقة عملائنا في خدمتنا</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "أحمد عبدالله", text: "خدمة سريعة جداً وموثوقة. تم تفعيل الاشتراك في أقل من 5 دقائق. شكراً لكم!" },
                { name: "سارة محمد", text: "أفضل سعر وجدته لليوتيوب بريميوم العائلي. تعامل راقي ومصداقية عالية." },
                { name: "خالد سعيد", text: "كنت متردد في البداية ولكن التجربة أثبتت لي أنكم الأفضل. أنصح الجميع بالتعامل معكم." }
              ].map((t, i) => (
                <Card key={i} className="bg-card hover:bg-muted/50 transition-colors border-none shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex text-amber-400 mb-4">
                      {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-foreground/80 mb-6 text-sm leading-relaxed">&quot;{t.text}&quot;</p>
                    <div className="font-bold text-sm text-primary">{t.name}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ORDER FORM SECTION */}
        <section id="order" className="py-20 bg-primary/5">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="bg-background rounded-3xl p-8 md:p-12 shadow-xl border border-border/50">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">اطلب اشتراكك الآن</h2>
                <p className="text-muted-foreground">أكمل البيانات أدناه وسنتواصل معك فوراً</p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">الاسم الكامل</FormLabel>
                          <FormControl>
                            <Input placeholder="أحمد محمد" className="h-12 bg-muted/50 border-none focus-visible:ring-1 focus-visible:bg-background transition-colors" {...field} data-testid="input-order-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">رقم الجوال (واتساب)</FormLabel>
                          <FormControl>
                            <Input placeholder="05xxxxxxxx" type="tel" className="h-12 bg-muted/50 border-none focus-visible:ring-1 focus-visible:bg-background transition-colors text-right" dir="ltr" {...field} data-testid="input-order-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold">البريد الإلكتروني (المراد تفعيله)</FormLabel>
                        <FormControl>
                          <Input placeholder="example@gmail.com" type="email" className="h-12 bg-muted/50 border-none focus-visible:ring-1 focus-visible:bg-background transition-colors text-right" dir="ltr" {...field} data-testid="input-order-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="plan"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold">نوع الباقة</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 bg-muted/50 border-none focus:ring-1 transition-colors" dir="rtl" data-testid="select-order-plan">
                              <SelectValue placeholder="اختر الباقة المناسبة" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent dir="rtl">
                            <SelectItem value="فردي">فردي (29 ريال)</SelectItem>
                            <SelectItem value="عائلي">عائلي (49 ريال)</SelectItem>
                            <SelectItem value="طلابي">طلابي (15 ريال)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-14 text-lg font-bold rounded-xl mt-4 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5" data-testid="button-order-submit">
                    <Send className="w-5 h-5 ml-2 rotate-180" />
                    إرسال الطلب
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-background border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Youtube className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold">يوتيوب بريميوم بالعربي</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                المتجر العربي الأول لتوفير اشتراكات يوتيوب بريميوم بأسعار تنافسية وموثوقية عالية.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">روابط سريعة</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">المميزات</a></li>
                <li><a href="#plans" className="hover:text-primary transition-colors">الباقات والأسعار</a></li>
                <li><a href="#order" className="hover:text-primary transition-colors">اطلب الآن</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">تواصل معنا</h4>
              <div className="space-y-4">
                <a href="#" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <MessagesSquare className="w-5 h-5" />
                  دعم الواتساب
                </a>
                <a href="#" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="w-5 h-5" />
                  قناة التليجرام
                </a>
                <a href="#" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                  support@example.com
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground text-center md:text-right">
            <p>جميع الحقوق محفوظة &copy; {new Date().getFullYear()} يوتيوب بريميوم بالعربي</p>
            <p>هذا الموقع غير تابع لشركة Google أو YouTube بأي شكل من الأشكال.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={() => (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-muted-foreground mb-6">الصفحة غير موجودة</p>
            <Button onClick={() => window.location.href = '/'}>العودة للرئيسية</Button>
          </div>
        </div>
      )} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
