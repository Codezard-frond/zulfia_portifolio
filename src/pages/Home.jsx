import React, { useState } from "react";
import { BookOpen, Lightbulb, Calculator, Cpu, Target, Rocket, Award, Sparkles } from "lucide-react";

function Home() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const skills = [
    {
      icon: Lightbulb,
      title: "Kreativ yondashuv",
      desc: "Har qanday muammoga ijodiy va noan'anaviy yechim topish qobiliyati.",
      color: "#FF6B6B",
    },
    {
      icon: Calculator,
      title: "Matematik tahlil",
      desc: "Murakkab matematik modellarni tuzish va tahlil qilish ko'nikmalari.",
      color: "#4ECDC4",
    },
    {
      icon: Cpu,
      title: "Texnologiyalar",
      desc: "Zamonaviy dasturlash tillari va algoritmlar bilan ishlash tajribasi.",
      color: "#95E1D3",
    },
    {
      icon: Target,
      title: "Maqsadga yo'nalganlik",
      desc: "Aniq maqsadlar qo'yish va ularga erishish uchun izchil ishlash.",
      color: "#F38181",
    },
    {
      icon: Rocket,
      title: "O'sishga intilish",
      desc: "Doimiy ravishda yangi bilimlarni egallash va rivojlanish.",
      color: "#AA96DA",
    },
    {
      icon: Award,
      title: "Sifat kafolati",
      desc: "Har bir loyihada yuqori standartlarni saqlab qolish.",
      color: "#FCBAD3",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">

      <div className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200/50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">BZ</span>
            </div>
            <span className="font-semibold text-gray-800">Portfolio</span>
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-purple-600 transition">Haqimda</a>
            <a href="#skills" className="hover:text-purple-600 transition">Ko'nikmalar</a>
          </div>
        </div>
      </div>

      {/* Hero Section - Horizontal Layout */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">ADU 3-kurs talabasi</span>
            </div>

            <div>
              <h1 className="text-6xl font-bold text-gray-900 mb-2">
                Baxodirova
              </h1>
              <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text">
                Zulfiya
              </h2>
            </div>

            <p className="text-xl text-gray-600 leading-relaxed">
              Amaliy matematika yo'nalishi bo'yicha o'qiyotgan talaba. 
              Aniq fanlar va zamonaviy texnologiyalar sohasida professional ko'nikmalarni shakllantirmoqda.
            </p>

        
          </div>

          {/* Right Side - Image Placeholder */}
          <div className="relative">
            <div className="w-full h-[500px] bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 rounded-3xl relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <BookOpen className="w-32 h-32 text-white/30" />
              </div>
              {/* Floating elements */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-white/40 rounded-2xl backdrop-blur-sm"></div>
              <div className="absolute bottom-20 left-10 w-16 h-16 bg-white/40 rounded-full backdrop-blur-sm"></div>
              <div className="absolute top-1/2 left-10 w-12 h-12 bg-white/40 rounded-xl backdrop-blur-sm"></div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-6 mt-20 max-w-4xl">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-4xl font-bold text-purple-600 mb-2">3+</div>
            <div className="text-gray-600">Yillik tajriba</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-4xl font-bold text-pink-600 mb-2">10+</div>
            <div className="text-gray-600">Tugallangan loyiha</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">ADU</div>
            <div className="text-gray-600">Ta'lim muassasasi</div>
          </div>
        </div>
      </div>

      {/* About Section - Card Style */}
      <div id="about" className="bg-white py-20 my-20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Men haqimda</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200">
                <BookOpen className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Ta'lim</h3>
                <p className="text-gray-700">
                  Andijon Davlat Universiteti Amaliy Matematika fakultetida tahsil olmoqda.
                </p>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-8 border border-pink-200">
                <Target className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Maqsad</h3>
                <p className="text-gray-700">
                  Zamonaviy texnologiyalar va matematikani birlashtirib innovatsion yechimlar yaratish.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
                <Rocket className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Kelajak</h3>
                <p className="text-gray-700">
                  Data Science va AI sohasida malakali mutaxassis bo'lish yo'lida qadam tashlamoqda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section - Different Layout */}
      <div id="skills" className="container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Professional ko'nikmalar
            </h2>
            <p className="text-xl text-gray-600">Asosiy qobiliyatlar va tajriba</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-gray-200"
                style={{
                  transform: hoveredCard === index ? 'translateY(-8px)' : 'translateY(0)',
                }}
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300"
                  style={{
                    backgroundColor: hoveredCard === index ? skill.color : `${skill.color}20`,
                  }}
                >
                  <skill.icon 
                    className="w-8 h-8 transition-all duration-300" 
                    style={{
                      color: hoveredCard === index ? 'white' : skill.color,
                    }}
                  />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {skill.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-lg text-gray-400">
            © 2024 Baxodirova Zulfiya. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;