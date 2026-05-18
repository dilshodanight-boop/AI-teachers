/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  Component, 
  Done, 
  Check,
  TrendingUp,
  Mail,
  School,
  User,
  GraduationCap
} from "lucide-react";
import { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    institution: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Rahmat! Siz bilan tez orada bog'lanamiz.");
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 text-primary">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"></path>
                <path clipRule="evenodd" d="M39.998 12.236C39.9944 12.2537 39.9875 12.2845 39.9748 12.3294C39.9436 12.4399 39.8949 12.5741 39.8346 12.7175C39.8168 12.7597 39.7989 12.8007 39.7813 12.8398C38.5103 13.7113 35.9788 14.9393 33.7095 15.4811C30.9875 16.131 27.6413 16.5217 24 16.5217C20.3587 16.5217 17.0125 16.131 14.2905 15.4811C12.0012 14.9346 9.44505 13.6897 8.18538 12.8168C8.17384 12.7925 8.16216 12.767 8.15052 12.7408C8.09919 12.6249 8.05721 12.5114 8.02977 12.411C8.00356 12.3152 8.00039 12.2667 8.00004 12.2612C8.00004 12.261 8 12.2607 8.00004 12.2612C8.00004 12.2359 8.0104 11.9233 8.68485 11.3686C9.34546 10.8254 10.4222 10.2469 11.9291 9.72276C14.9242 8.68098 19.1919 8 24 8C28.8081 8 33.0758 8.68098 36.0709 9.72276C37.5778 10.2469 38.6545 10.8254 39.3151 11.3686C39.9006 11.8501 39.9857 12.1489 39.998 12.236ZM4.95178 15.2312L21.4543 41.6973C22.6288 43.5809 25.3712 43.5809 26.5457 41.6973L43.0534 15.223C43.0709 15.1948 43.0878 15.1662 43.104 15.1371L41.3563 14.1648C43.104 15.1371 43.1038 15.1374 43.104 15.1371L43.1051 15.135L43.1065 15.1325L43.1101 15.1261L43.1199 15.1082C43.1276 15.094 43.1377 15.0754 43.1497 15.0527C43.1738 15.0075 43.2062 14.9455 43.244 14.8701C43.319 14.7208 43.4196 14.511 43.5217 14.2683C43.6901 13.8679 44 13.0689 44 12.2609C44 10.5573 43.003 9.22254 41.8558 8.2791C40.6947 7.32427 39.1354 6.55361 37.385 5.94477C33.8654 4.72057 29.133 4 24 4C18.867 4 14.1346 4.72057 10.615 5.94478C8.86463 6.55361 7.30529 7.32428 6.14419 8.27911C4.99695 9.22255 3.99999 10.5573 3.99999 12.2609C3.99999 13.1275 4.29264 13.9078 4.49321 14.3607C4.60375 14.6102 4.71348 14.8196 4.79687 14.9689C4.83898 15.0444 4.87547 15.1065 4.9035 15.1529C4.91754 15.1762 4.92954 15.1957 4.93916 15.2111L4.94662 15.223L4.95178 15.2312ZM35.9868 18.996L24 38.22L12.0131 18.996C12.4661 19.1391 12.9179 19.2658 13.3617 19.3718C16.4281 20.1039 20.0901 20.5217 24 20.5217C27.9099 20.5217 31.5719 20.1039 34.6383 19.3718C35.082 19.2658 35.5339 19.1391 35.9868 18.996Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-xl font-black tracking-tight text-slate-900 leading-none">Ochiq Ta'lim</h2>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-slate-600 hover:text-primary transition-colors text-sm font-medium" href="#xususiyatlar">Xususiyatlar</a>
            <a className="text-slate-600 hover:text-primary transition-colors text-sm font-medium" href="#kurslar">Kurslar</a>
          </nav>
          <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-primary/20 cursor-pointer active:scale-95">
            Ro'yxatdan o'tish
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-padding bg-[#f8f6f6] pt-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-slate-900">
                O'qituvchilar uchun AI imkoniyatlari
              </h1>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl">
                Sun'iy intellekt yordamida ta'lim jarayonini modernizatsiya qiling. Dars rejalarini soniyalarda yarating va talabalaringizga ko'proq vaqt ajrating.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-primary/30 cursor-pointer active:scale-95">
                Bepul boshlash
              </button>
              <button className="bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-colors cursor-pointer active:scale-95">
                Demo ko'rish
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-primary/10 rounded-full absolute -top-10 -right-10 blur-3xl w-full h-full -z-10 animate-pulse"></div>
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-white p-2">
              <img 
                className="w-full h-auto rounded-2xl object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoxPMhSDuvZl921lkhZFBO0pr9opJnTdfzqmLjQ1T6AHBf7RjtCVfshUq9bv7cJUaW-xNYUKAhpvRpx-OUZEtGEdWtD1kotSX-Ml-yQZxdY_KPV7KdyLG5TsWqZD6wKYaEQS-h0eIkRwjE7z6ojoobFxYLqd1kwpcyFov2Y_4gh57w-980ZA_L_4J8zn5oeNZsWUJfEmFTT0U6Mc60v3uEcGTMRoWRxp9PUPRo_jZUAwEnCXq4aw11waz5KUvhXrMbZMuTHSZvljSR" 
                alt="Teacher Dashboard" 
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="xususiyatlar" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Sun'iy intellekt imkoniyatlari</h2>
            <p className="text-slate-600 text-lg max-w-2xl">O'qitish sifatini oshirish uchun innovatsion vositalar yig'indisi.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-primary hover:border-primary transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-primary/40 cursor-default"
              >
                <div className="bg-primary/20 group-hover:bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">{feature.title}</h3>
                <p className="text-slate-600 group-hover:text-white/80 transition-colors">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Context Section */}
      <section className="section-padding bg-[#f8f6f6] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 md:order-1"
          >
            <div className="rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
              <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 flex gap-2">
                <div className="size-3 rounded-full bg-red-400"></div>
                <div className="size-3 rounded-full bg-yellow-400"></div>
                <div className="size-3 rounded-full bg-green-400"></div>
              </div>
              <img 
                className="w-full h-auto" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2tDMZUVuGcBhz7fG2bEznvmpu0z9k96zMu5TGq5ESFtAlzIkEen0BnlLqYbm2IyP_86FjUCJ2-0hilnpm1sQFw1LMWsdvIkpYF_z4Zv6j01OxIePDTiLC5p-PxyKuDu_XqBv1Q96Wc2e9QjE4-hwTPjeVknbNeKqhd3oPLjk3wLoeaFWUdDz8zMrMdScWyPsRiae8KakcSpOU_H9LmfKZqd3eOxM05tiABblbykN-ZZWZDXdKkBY2j1Y1CiPaIvKx7IfoWm8L8sl0" 
                alt="Dashboard Analytics" 
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden lg:block"
            >
              <div className="flex items-center gap-4">
                <div className="bg-green-100 text-green-600 p-3 rounded-full">
                  <TrendingUp className="size-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Samaradorlik</p>
                  <p className="text-lg font-bold text-slate-900">+40% oshdi</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8 order-1 md:order-2"
          >
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900">Ta'lim berishning yangi darajasi</h2>
              <p className="text-lg text-slate-600">Bizning platformamiz o'qituvchilarga odatiy administrativ vazifalardan ozod bo'lish imkonini beradi:</p>
            </div>
            <ul className="flex flex-col gap-6">
              {[
                "Barcha o'quv jarayonlarini bir joyda kuzatish va boshqarish.",
                "Talabalar faolligi haqida real vaqt rejimida hisobotlar.",
                "Shaxsiylashtirilgan o'qitish metodikasi orqali natijalarni yaxshilash."
              ].map((text, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 bg-primary text-white p-1 rounded-md">
                    <Check className="size-4" />
                  </div>
                  <p className="text-slate-800 font-medium text-lg">{text}</p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Registration Section */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Hoziroq qo'shiling</h2>
            <p className="text-slate-600 mb-12 text-lg">Ta'limning yangi davriga bir qadam qoldi. Ro'yxatdan o'ting va 14 kunlik bepul sinov muddatiga ega bo'ling.</p>
          </motion.div>
          
          <motion.form 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-slate-50 p-8 md:p-12 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col gap-6 text-left"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                  <User className="size-4" /> To'liq ismingiz
                </label>
                <input 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white outline-none transition-all" 
                  placeholder="Aziz Rahimov" 
                  type="text" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                  <Mail className="size-4" /> Email manzilingiz
                </label>
                <input 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white outline-none transition-all" 
                  placeholder="example@gmail.com" 
                  type="email" 
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                <School className="size-4" /> O'quv muassasasi nomi
              </label>
              <input 
                required
                value={formData.institution}
                onChange={(e) => setFormData({...formData, institution: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white outline-none transition-all" 
                placeholder="Toshkent Davlat Universiteti" 
                type="text" 
              />
            </div>
            <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all mt-4 shadow-xl shadow-primary/20 cursor-pointer active:scale-95" type="submit">
              Yuborish
            </button>
            <p className="text-sm text-slate-500 text-center">
              Tugmani bosish orqali siz bizning <a className="text-primary underline" href="#">foydalanish shartlarimizga</a> rozilik bildirasiz.
            </p>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-8 text-primary">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"></path>
                  </svg>
                </div>
                <h2 className="text-2xl font-black tracking-tight">Ochiq Ta'lim</h2>
              </div>
              <p className="text-slate-400 max-w-sm">Kelajak ta'limini bugun yarating. O'qituvchilar uchun eng yaxshi AI platformasi.</p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Sahifalar</h4>
              <ul className="flex flex-col gap-4 text-slate-400 text-sm">
                <li><a className="hover:text-primary transition-colors" href="#xususiyatlar">Xususiyatlar</a></li>
                <li><a className="hover:text-primary transition-colors" href="#kurslar">Kurslar</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Narxlar</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Bog'lanish</h4>
              <ul className="flex flex-col gap-4 text-slate-400 text-sm">
                <li>info@ochiqtalim.uz</li>
                <li>+998 71 123 45 67</li>
                <li>Toshkent sh., Mirobod t.</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-sm">© 2024 Ochiq Ta'lim. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-8 text-slate-500 text-sm">
              <a className="hover:text-white transition-colors" href="#">Maxfiylik siyosati</a>
              <a className="hover:text-white transition-colors" href="#">Xavfsizlik</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: <BookOpen className="size-8" />,
    title: "Dars rejasi yaratish",
    description: "AI soniyalar ichida mukammal dars rejalarini, o'quv dasturlarini va mavzular ketma-ketligini tuzib beradi."
  },
  {
    icon: <CheckCircle2 className="size-8" />,
    title: "Avtomatik baholash",
    description: "Talabalar ishlarini avtomatik tahlil qilish, xatolar ustida ishlash va ob'ektiv baholash tizimi."
  },
  {
    icon: <Component className="size-8" />,
    title: "Interaktiv topshiriqlar",
    description: "O'quvchilar uchun qiziqarli, dinamik va har bir talabaning darajasiga moslashtirilgan topshiriqlar generatori."
  }
];

