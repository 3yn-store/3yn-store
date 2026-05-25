import React from "react";
import { Route, Switch } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { 
  Search, ShoppingCart, Bell, PlaySquare, Shield, Clock, Zap, Phone, Mail, Send, CheckCircle2, Youtube
} from "lucide-react";
import { SiVisa, SiMastercard, SiApplepay } from "react-icons/si";

import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
    <div dir="rtl" className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden flex flex-col">
      {/* 1. Top Announcement Bar */}
      <div className="bg-zinc-900 text-white text-xs md:text-sm py-2 px-4 flex items-center justify-between">
        <div className="container mx-auto flex justify-between items-center px-4 max-w-7xl">
          <span className="flex-1 text-center">استخدم الكوبون (بريميوم) وأحصل على تخفيضات لجميع الاشتراكات</span>
          <Bell className="w-4 h-4 ml-2" />
        </div>
      </div>

      {/* 2. Navbar */}
      <nav className="bg-white border-b border-border sticky top-0 z-50">
         <div className="container mx-auto px-4 max-w-7xl h-16 flex items-center justify-between">
           <div className="flex items-center gap-2">
              <div className="bg-primary text-white p-1 rounded-md flex items-center justify-center">
                <PlaySquare className="w-6 h-6 fill-current text-white" />
              </div>
              <span className="font-bold text-lg md:text-xl tracking-tight">يوتيوب بريميوم</span>
           </div>

           <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a href="#" className="hover:text-primary transition-colors text-muted-foreground hover:text-primary">الرئيسية</a>
              <a href="#products" className="text-primary font-bold transition-colors">يوتيوب بريميوم</a>
              <a href="#order" className="hover:text-primary transition-colors text-muted-foreground hover:text-primary">إتمام الطلب</a>
              <a href="#" className="hover:text-primary transition-colors text-muted-foreground hover:text-primary">السلة</a>
              <a href="#" className="hover:text-primary transition-colors text-muted-foreground hover:text-primary">حسابي</a>
           </div>

           <div className="flex items-center gap-4">
              <button className="text-foreground hover:text-primary transition-colors" data-testid="button-search">
                <Search className="w-5 h-5 text-muted-foreground" />
              </button>
              <div className="relative">
                <button className="text-foreground hover:text-primary transition-colors" data-testid="button-cart">
                  <ShoppingCart className="w-5 h-5 text-muted-foreground" />
                </button>
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
              </div>
           </div>
         </div>
      </nav>

      <main className="flex-1">
        {/* 3. Hero Banner */}
        <section className="py-6 md:py-10">
          <div className="container mx-auto px-4 max-w-7xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-red-600 to-primary rounded-[2rem] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-primary/20 relative overflow-hidden"
            >
              {/* Pattern Overlay */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none" />
              
              <div className="flex-1 space-y-6 z-10">
                <div className="text-xs md:text-sm font-bold bg-white/20 inline-block px-4 py-1.5 rounded-full backdrop-blur-sm shadow-sm border border-white/10">
                  يوتيوب بريميوم
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.2] drop-shadow-sm">
                  وجهتك الافضل لإشتراكات اليوتيوب
                </h1>
                <ul className="space-y-4 text-white/95 font-medium mt-6 text-lg">
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-white" /> اشتراكات اصلية 100%</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-white" /> ضمان دائم على طول فترة الاشتراك</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-white" /> دعم 24 ساعة للعملاء</li>
                </ul>
                
                <div className="pt-6 flex items-center gap-6 text-white/90">
                  <SiVisa className="w-12 h-12 opacity-80 hover:opacity-100 transition-opacity" />
                  <SiMastercard className="w-12 h-12 opacity-80 hover:opacity-100 transition-opacity" />
                  <SiApplepay className="w-14 h-14 opacity-80 hover:opacity-100 transition-opacity" />
                </div>
              </div>

              <div className="w-full md:w-1/3 max-w-xs z-10 hidden md:block">
                <motion.div 
                  initial={{ rotate: -5, scale: 0.95 }}
                  animate={{ rotate: -2, scale: 1 }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-3 shadow-2xl"
                >
                  <div className="bg-black/90 rounded-[1.5rem] aspect-[9/18] p-4 flex flex-col relative overflow-hidden shadow-inner border border-zinc-800">
                     <div className="flex justify-between items-center mb-6">
                       <Youtube className="w-8 h-8 text-primary" />
                       <div className="w-8 h-8 bg-zinc-800 rounded-full" />
                     </div>
                     <div className="bg-zinc-800 w-full h-36 rounded-xl mb-4" />
                     <div className="space-y-3 mb-6">
                       <div className="bg-zinc-800 w-3/4 h-3 rounded" />
                       <div className="bg-zinc-800 w-1/2 h-2 rounded" />
                     </div>
                     <div className="bg-zinc-800 w-full h-32 rounded-xl" />
                     
                     <div className="absolute bottom-6 left-6 right-6 bg-primary text-white text-center py-2.5 rounded-xl font-bold text-sm tracking-widest shadow-lg shadow-primary/50">
                       PREMIUM
                     </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. Products Section */}
        <section id="products" className="py-16">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="mb-12 flex justify-between items-end border-b border-border pb-4">
              <h2 className="text-2xl md:text-3xl font-black text-foreground">اشتراك يوتيوب بريميوم</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[
                { id: 1, title: "اشتراك يوتيوب بريميوم | شهر", price: "16.00" },
                { id: 2, title: "اشتراك يوتيوب بريميوم 3 أشهر", price: "19.00" },
                { id: 3, title: "اشتراك يوتيوب بريميوم 6 أشهر", price: "24.00" }
              ].map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Card className="overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 group bg-card">
                    <div className="h-44 bg-gradient-to-br from-red-600 to-red-800 relative flex flex-col items-center justify-center overflow-hidden">
                       <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                       <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md rounded px-2.5 py-1 text-[10px] text-white font-bold border border-white/10">
                         رقمي
                       </div>
                       <PlaySquare className="w-14 h-14 text-white mb-2 relative z-10 drop-shadow-md group-hover:scale-110 transition-transform duration-300" fill="white" />
                       <span className="text-white font-black text-xl tracking-tight drop-shadow-md relative z-10">يوتيوب بريميوم</span>
                    </div>
                    <CardContent className="p-6 flex flex-col relative z-10 bg-card">
                      <h3 className="font-bold text-lg mb-6 text-foreground h-14 leading-tight">{p.title}</h3>
                      <div className="flex justify-between items-end mb-6">
                        <span className="text-3xl font-black text-primary">{p.price} <span className="text-sm font-bold text-primary/70">ريال</span></span>
                      </div>
                      <Button className="w-full h-12 rounded-xl text-md font-bold shadow-md shadow-primary/10 hover:shadow-lg hover:-translate-y-0.5 transition-all group-hover:bg-primary/90" data-testid={`button-add-to-cart-${p.id}`}>
                        <ShoppingCart className="w-5 h-5 ml-2" />
                        أضف للسلة
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Features Strip */}
        <section className="py-8 border-y border-border bg-card">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-x-reverse divide-border">
               {[
                 { icon: Shield, text: "اشتراكات اصلية" },
                 { icon: Clock, text: "ضمان دائم" },
                 { icon: Phone, text: "دعم 24 ساعة للعملاء" },
                 { icon: Zap, text: "توصيل فوري للطلبات" }
               ].map((f, i) => (
                 <div key={i} className="flex flex-col items-center justify-center text-center gap-3 p-2">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <f.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="font-bold text-sm md:text-base text-foreground/80">{f.text}</span>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* 6. Order Form */}
        <section id="order" className="py-20 bg-zinc-50/50">
          <div className="container mx-auto px-4 max-w-3xl">
            <Card className="border border-border/50 shadow-2xl shadow-black/5 rounded-[2rem] overflow-hidden bg-card">
              <div className="bg-zinc-100/50 border-b border-border p-8 text-center">
                <h2 className="text-2xl md:text-3xl font-black">إتمام الطلب السريع</h2>
                <p className="text-muted-foreground mt-2 text-sm md:text-base">سجل بياناتك أدناه وسيتم تفعيل اشتراكك فوراً بعد الدفع</p>
              </div>
              <CardContent className="p-6 md:p-10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-bold">الاسم الكامل</FormLabel>
                            <FormControl>
                              <Input placeholder="أحمد محمد" className="h-12 bg-zinc-50 border-border focus-visible:ring-primary focus-visible:bg-background transition-colors" {...field} data-testid="input-order-name" />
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
                            <FormLabel className="text-sm font-bold">رقم الجوال (يفضل واتساب)</FormLabel>
                            <FormControl>
                              <Input placeholder="05xxxxxxxx" type="tel" className="h-12 bg-zinc-50 border-border focus-visible:ring-primary focus-visible:bg-background transition-colors text-right" dir="ltr" {...field} data-testid="input-order-phone" />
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
                          <FormLabel className="text-sm font-bold">البريد الإلكتروني (المراد تفعيله)</FormLabel>
                          <FormControl>
                            <Input placeholder="example@gmail.com" type="email" className="h-12 bg-zinc-50 border-border focus-visible:ring-primary focus-visible:bg-background transition-colors text-right" dir="ltr" {...field} data-testid="input-order-email" />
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
                          <FormLabel className="text-sm font-bold">الباقة المطلوبة</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12 bg-zinc-50 border-border focus:ring-primary transition-colors" dir="rtl" data-testid="select-order-plan">
                                <SelectValue placeholder="اختر الباقة المناسبة" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent dir="rtl">
                              <SelectItem value="شهر">اشتراك يوتيوب بريميوم | شهر (16.00 ريال)</SelectItem>
                              <SelectItem value="3أشهر">اشتراك يوتيوب بريميوم 3 أشهر (19.00 ريال)</SelectItem>
                              <SelectItem value="6أشهر">اشتراك يوتيوب بريميوم 6 أشهر (24.00 ريال)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full h-14 text-lg font-bold rounded-xl mt-6 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5" data-testid="button-order-submit">
                      <Send className="w-5 h-5 ml-2 rotate-180" />
                      إرسال الطلب
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="bg-zinc-950 text-white pt-16 pb-8 border-t-4 border-primary mt-auto">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 text-zinc-400">
            <div>
              <h4 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                 <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
                   <PlaySquare className="w-6 h-6 fill-white text-white" />
                 </div>
                 يوتيوب بريميوم
              </h4>
              <p className="text-sm leading-relaxed mb-6">
                متجرك الأول المعتمد لبيع اشتراكات اليوتيوب بريميوم بأفضل الأسعار وأسرع وقت تفعيل. خدمة عملاء على مدار الساعة لخدمتكم وتلبية احتياجاتكم.
              </p>
            </div>

            <div className="md:px-8">
               <h4 className="text-white font-bold text-lg mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-3 after:right-0 after:w-1/2 after:h-0.5 after:bg-primary pb-1">روابط مهمة</h4>
               <ul className="space-y-4 text-sm mt-4">
                 <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 before:content-[''] before:w-1 before:h-1 before:bg-primary before:rounded-full">سياسة الاسترداد والإسترجاع</a></li>
                 <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 before:content-[''] before:w-1 before:h-1 before:bg-primary before:rounded-full">الشروط والأحكام</a></li>
                 <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 before:content-[''] before:w-1 before:h-1 before:bg-primary before:rounded-full">سياسة الخصوصية</a></li>
                 <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 before:content-[''] before:w-1 before:h-1 before:bg-primary before:rounded-full">من نحن</a></li>
               </ul>
            </div>

            <div>
               <h4 className="text-white font-bold text-lg mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-3 after:right-0 after:w-1/2 after:h-0.5 after:bg-primary pb-1">تواصل معنا</h4>
               <ul className="space-y-5 text-sm mt-4">
                 <li>
                   <a href="#" className="flex items-center gap-3 hover:text-primary transition-colors">
                     <Mail className="w-5 h-5 text-primary" />
                     contact@saudiprem.net
                   </a>
                 </li>
                 <li>
                   <a href="#" className="flex items-center gap-3 hover:text-primary transition-colors">
                     <Phone className="w-5 h-5 text-primary" />
                     دعم الواتساب
                   </a>
                 </li>
                 <li>
                   <a href="#" className="flex items-center gap-3 hover:text-primary transition-colors">
                     <Send className="w-5 h-5 text-primary" />
                     قناة التليجرام
                   </a>
                 </li>
               </ul>
            </div>
          </div>

          <div className="border-t border-zinc-800/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-500 text-sm">
            <p>جميع الحقوق محفوظة © {new Date().getFullYear()} متجر يوتيوب بريميوم</p>
            <div className="flex gap-4 items-center">
               <SiVisa className="w-10 h-10 opacity-50 hover:opacity-100 transition-opacity" />
               <SiMastercard className="w-10 h-10 opacity-50 hover:opacity-100 transition-opacity" />
               <SiApplepay className="w-12 h-10 opacity-50 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={Home} />
    </Switch>
  );
}
