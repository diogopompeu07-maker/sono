/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Moon, 
  Sun, 
  CheckCircle2, 
  XCircle, 
  PlayCircle, 
  Headphones, 
  BookOpen, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp,
  ArrowDown,
  Star,
  Clock,
  Zap,
  Brain,
  Coffee,
  Battery,
  AlertCircle
} from 'lucide-react';

const CountdownBanner = () => {
  const [timeLeft, setTimeLeft] = React.useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    currentDate: ''
  });

  React.useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      
      // Target is end of today
      const target = new Date();
      target.setHours(23, 59, 59, 999);
      
      const difference = target.getTime() - now.getTime();
      
      const days = now.getDate();
      const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
      ];
      const month = monthNames[now.getMonth()];
      
      if (difference > 0) {
        setTimeLeft({
          days: days,
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          currentDate: `${days} de ${month}`
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-r from-dream-purple to-dream-lilac text-white py-2 px-4 sticky top-0 z-[100] shadow-lg overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8 text-center">
        <div className="flex items-center gap-2 font-bold text-base md:text-lg uppercase tracking-wider">
          <AlertCircle className="w-4 h-4 animate-pulse" />
          <span>Oferta por tempo limitado: Somente Hoje ({timeLeft.currentDate})</span>
        </div>
        
        <div className="flex items-center gap-4 font-mono text-base md:text-xl">
          <div className="flex flex-col items-center">
            <span className="font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="text-xs uppercase opacity-80">Horas</span>
          </div>
          <span className="mb-4">:</span>
          <div className="flex flex-col items-center">
            <span className="font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="text-xs uppercase opacity-80">Min</span>
          </div>
          <span className="mb-4">:</span>
          <div className="flex flex-col items-center">
            <span className="font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="text-xs uppercase opacity-80">Seg</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 py-4">
      <button 
        onClick={(e) => { e.preventDefault(); setIsOpen(!isOpen); }}
        className="flex w-full flex-col items-center justify-center text-center focus:outline-none gap-2"
      >
        <div className="flex items-center justify-center gap-2">
          <span className="text-xl font-medium text-slate-100">{question}</span>
          {isOpen ? <ChevronUp className="text-dream-lilac w-5 h-5" /> : <ChevronDown className="text-slate-300 w-5 h-5" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-2 text-lg text-slate-300 leading-relaxed text-center">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [mockupUrl, setMockupUrl] = useState<string | null>("https://i.ibb.co/HpbJtdcs/Chat-GPT-Image-27-de-fev-de-2026-20-38-26.png");
  const scrollToOffer = () => {
    document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-night-900 selection:bg-dream-purple/30">
      <CountdownBanner />
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <img 
          src="https://i.ibb.co/Z6FZrTDH/Chat-GPT-Image-27-de-fev-de-2026-12-41-56.png" 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-900 via-night-900/95 to-night-900" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-dream-purple/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-night-700/30 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-20 pb-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-8xl font-serif font-medium leading-tight mb-6 text-white">
                Recupere suas noites e <br />
                <span className="text-gradient italic">venca a insônia</span> de vez.
              </h1>
            </motion.div>
          </div>
        </section>

        {/* VSL Section */}
        <section className="pb-24 px-4">
          <div className="max-w-5xl mx-auto flex flex-col items-center">
            <div className="text-center mb-8 flex flex-col items-center">
              <p className="text-2xl md:text-3xl text-dream-lilac font-medium mb-4 max-w-2xl italic">
                veja que alguns de nossos alunos já viram mudança na primeira semana de protocolo
              </p>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-dream-purple"
              >
                <ArrowDown className="w-8 h-8" />
              </motion.div>
            </div>
            <div className="relative group w-full max-w-[400px] mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-dream-purple to-dream-lilac rounded-[32px] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass rounded-[32px] overflow-hidden aspect-[9/16] shadow-2xl border border-white/10">
                <iframe 
                  src="https://go.screenpal.com/player/cOeneDnZepz?width=100%&height=100%&ff=1" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allow="autoplay; encrypted-media; fullscreen" 
                  allowFullScreen
                  title="Sono Profundo VSL"
                ></iframe>
              </div>
            </div>

            <div className="max-w-[400px] mx-auto mt-6 p-6 glass rounded-2xl border border-white/5 text-center">
              <p className="text-lg text-slate-200 leading-relaxed italic">
                "Ricardo não dormia bem há 2 anos, já tomou todos os tipos de remédio e nada adiantava até conhecer nosso protocolo, que em 1 semana já o fez efeito e melhorou totalmente sua vida."
              </p>
            </div>

            {/* Second Testimonial Video */}
            <div className="relative group w-full max-w-[400px] mx-auto mt-12">
              <div className="absolute -inset-1 bg-gradient-to-r from-dream-purple to-dream-lilac rounded-[32px] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass rounded-[32px] overflow-hidden aspect-[9/16] shadow-2xl border border-white/10">
                <iframe 
                  src="https://go.screenpal.com/player/cOenfYnZeKV?width=100%&height=100%&ff=1" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allow="autoplay; encrypted-media; fullscreen" 
                  allowFullScreen
                  title="Depoimento Adicional"
                ></iframe>
              </div>
            </div>

            <div className="max-w-[400px] mx-auto mt-6 p-6 glass rounded-2xl border border-white/5 text-center">
              <p className="text-lg text-slate-200 leading-relaxed italic">
                "Marina que desde nova não dormia bem e não tinha energia pra nada no outro dia, depois do protocolo ficou mais produtiva e começou praticar até novos hobbies."
              </p>
            </div>

            <motion.button 
              onClick={() => scrollToOffer()}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="w-full max-w-[480px] mx-auto mt-10 px-10 py-7 bg-emerald-500 hover:bg-emerald-400 text-night-900 rounded-3xl font-extrabold text-3xl md:text-4xl shadow-2xl shadow-emerald-500/40 transition-all transform active:scale-95 cursor-pointer flex items-center justify-center uppercase tracking-tight"
            >
              Quero Dormir Melhor Hoje
            </motion.button>
          </div>
        </section>

        {/* Pain Points Section */}
        <section className="py-24 bg-night-800/50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif mb-8">
                  Você se identifica com <br />alguma dessas situações?
                </h2>
                <div className="space-y-6">
                  {[
                    { icon: Brain, text: "Deita na cama, mas sua mente não para de acelerar pensando no amanhã." },
                    { icon: Clock, text: "Acorda no meio da noite e fica horas olhando para o teto esperando o sono voltar." },
                    { icon: Battery, text: "Acorda se sentindo mais cansado do que quando foi dormir." },
                    { icon: Coffee, text: "Depende de litros de café para conseguir sobreviver ao dia de trabalho." }
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-4 items-start"
                    >
                      <div className="p-2 bg-white/5 rounded-lg">
                        <item.icon className="w-5 h-5 text-dream-lilac" />
                      </div>
                      <p className="text-lg text-slate-200 leading-relaxed">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-dream-purple/20 blur-[120px] rounded-full -z-10" />
                <div className="aspect-square overflow-hidden rounded-[48px] border border-white/10 shadow-2xl">
                  <img 
                    src="https://i.ibb.co/Z6FZrTDH/Chat-GPT-Image-27-de-fev-de-2026-12-41-56.png" 
                    alt="A insônia e seus efeitos"
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl max-w-[240px] animate-float z-20">
                  <p className="text-base italic text-slate-200">
                    "A insônia não é apenas falta de sono, é o roubo silencioso da sua energia e alegria de viver."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>





        {/* Presentation of Method */}
        <section className="py-24 bg-night-800/30">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-serif mb-4 text-white">Apresentando o Método Sono Profundo</h2>
              <p className="text-xl text-slate-300">Um sistema completo projetado para reprogramar seu descanso.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Fase 1: Descompressão",
                  desc: "Técnicas para desligar o 'modo alerta' do cérebro assim que você chega em casa.",
                  icon: Brain
                },
                {
                  title: "Fase 2: Higiene do Sono",
                  desc: "Ajustes práticos no seu ambiente e rotina que sinalizam ao corpo que é hora de apagar.",
                  icon: Moon
                },
                {
                  title: "Fase 3: Indução Profunda",
                  desc: "Uso de áudios e meditações específicas para entrar no sono REM rapidamente.",
                  icon: Headphones
                }
              ].map((phase, i) => (
                <div key={i} className="glass p-8 rounded-3xl border border-white/5 hover:border-dream-purple/30 transition-all group flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-dream-purple/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <phase.icon className="w-6 h-6 text-dream-lilac" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-white">{phase.title}</h3>
                  <p className="text-lg text-slate-300 leading-relaxed">{phase.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="py-24 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="flex-1 order-2 lg:order-1">
                <h2 className="text-4xl md:text-5xl font-serif mb-8">O que você vai receber hoje:</h2>
                <ul className="space-y-6">
                  {[
                    { title: "Ebook Sono Profundo", desc: "O guia mestre explicando as causas reais e a ciência do sono.", icon: BookOpen },
                    { title: "Guia Prático Passo a Passo", desc: "O que fazer em cada um dos 7 dias para ver resultados.", icon: CheckCircle2 },
                    { title: "Áudios de Relaxamento", desc: "Frequências binaurais e guias para baixar a ansiedade.", icon: Headphones },
                    { title: "Indução ao Sono", desc: "Áudios específicos para ouvir já deitado e 'apagar' em minutos.", icon: Moon },
                    { title: "Vídeos de Meditação", desc: "Técnicas visuais de respiração e relaxamento muscular.", icon: PlayCircle }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 glass p-4 rounded-xl border border-white/5">
                      <div className="mt-1 shrink-0">
                        <item.icon className="w-6 h-6 text-dream-lilac" />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-slate-100">{item.title}</h4>
                        <p className="text-base text-slate-300">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-[1.4] order-1 lg:order-2 relative w-full">
                <div className="absolute inset-0 bg-dream-purple/20 blur-[120px] rounded-full -z-10" />
                <div className="relative z-10 overflow-hidden transition-all duration-500">
                  <img 
                    src="https://i.ibb.co/S4BtbZXd/download-2.png" 
                    alt="Mockup do produto"
                    className="w-full h-auto scale-105 hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-dream-purple/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-dream-purple/10 border border-dream-purple/20 text-dream-lilac text-sm font-bold uppercase tracking-widest mb-6">
                Resultados Reais
              </span>
              <h2 className="text-5xl md:text-7xl font-serif mb-20 text-white">
                A <span className="text-gradient italic">transformação</span> que te espera
              </h2>
            </motion.div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: "Energia Renovada", desc: "Acorde pronto para encarar o dia com disposição total.", icon: <Zap className="w-6 h-6" /> },
                { label: "Foco e Clareza", desc: "Sua mente voltará a funcionar com 100% de capacidade.", icon: <Brain className="w-6 h-6" /> },
                { label: "Menos Ansiedade", desc: "O sono de qualidade regula seus hormônios do estresse.", icon: <Moon className="w-6 h-6" /> },
                { label: "Saúde a Longo Prazo", desc: "Proteja seu coração e seu sistema imunológico.", icon: <ShieldCheck className="w-6 h-6" /> }
              ].map((benefit, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative p-8 glass rounded-[32px] border border-white/5 hover:border-dream-purple/30 transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="absolute top-0 right-0 p-6 text-6xl font-serif italic text-dream-lilac/5 group-hover:text-dream-lilac/10 transition-colors">0{i+1}</div>
                  <div className="w-12 h-12 rounded-2xl bg-dream-purple/10 flex items-center justify-center text-dream-lilac mb-6 group-hover:scale-110 transition-transform duration-500">
                    {benefit.icon}
                  </div>
                  <h4 className="text-2xl font-bold mb-3 text-white group-hover:text-dream-lilac transition-colors">{benefit.label}</h4>
                  <p className="text-slate-400 text-base leading-relaxed group-hover:text-slate-300 transition-colors">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-20 max-w-4xl mx-auto relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-dream-purple to-dream-lilac rounded-[40px] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
              <div className="relative glass rounded-[40px] overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src="https://i.ibb.co/wNfMWNnP/anon-bob-2-a-fa-a-uma-imagem-de-u.png" 
                  alt="Transformação visual do sono" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif mb-4">O que dizem nossos alunos</h2>
              <p className="text-xl text-slate-400">Histórias reais de quem recuperou a qualidade de vida.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Mariana Silva",
                  role: "Empresária",
                  text: "Eu não dormia mais de 4 horas por noite há anos. No terceiro dia do método, apaguei e só acordei com o despertador. Minha produtividade dobrou!",
                  img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
                },
                {
                  name: "Ricardo Santos",
                  role: "Engenheiro",
                  text: "Sempre fui cético com meditação, mas as técnicas de descompressão do método são muito práticas. Finalmente parei de levar o trabalho para a cama.",
                  img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
                },
                {
                  name: "Carla Mendes",
                  role: "Professora",
                  text: "O guia de higiene do sono mudou meu quarto. Agora é meu santuário. Acordo descansada e sem aquela névoa mental que me acompanhava.",
                  img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
                }
              ].map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-8 rounded-3xl border border-white/5 relative"
                >
                  <div className="flex items-center gap-1 text-yellow-500 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-xl text-slate-200 italic mb-8 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-dream-lilac/30" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-white text-base">{t.name}</h4>
                      <p className="text-sm text-slate-400">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>



        {/* Guarantee & Proof */}
        <section className="py-24 bg-night-800/30">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="mb-12 inline-block p-4 bg-white/5 rounded-full">
              <ShieldCheck className="w-16 h-16 text-dream-lilac mx-auto" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white">Risco Zero para Você</h2>
            <p className="text-slate-300 text-xl leading-relaxed mb-8">
              Eu confio tanto no Método Sono Profundo que te dou <strong>7 dias de garantia incondicional</strong>. Se você aplicar o método e não sentir uma melhora significativa no seu sono, eu devolvo 100% do seu dinheiro. Sem perguntas, sem burocracia.
            </p>
            <div className="flex items-center justify-center gap-1 text-yellow-500 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-base text-slate-400 italic">Mais de 1.200 pessoas já transformaram suas noites.</p>
          </div>
        </section>

        {/* Bonus Section */}
        <section className="py-24 px-4 bg-gradient-to-b from-night-900 to-night-800">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-dream-lilac font-bold uppercase tracking-widest text-sm">Exclusivo para hoje</span>
              <h2 className="text-4xl md:text-5xl font-serif mt-2">Bônus Especiais Inclusos</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Checklist: O Quarto Perfeito",
                  value: "R$ 47,00",
                  desc: "Um guia rápido para transformar seu quarto em um santuário do sono, da iluminação à temperatura ideal.",
                  icon: Zap
                },
                {
                  title: "Guia de Suplementação Natural",
                  value: "R$ 67,00",
                  desc: "Descubra quais chás e suplementos naturais realmente funcionam e como usá-los com segurança.",
                  icon: Star
                }
              ].map((bonus, i) => (
                <div key={i} className="glass p-8 rounded-3xl border border-dream-purple/20 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                  <div className="w-16 h-16 bg-dream-purple/20 rounded-2xl flex items-center justify-center shrink-0">
                    <bonus.icon className="w-8 h-8 text-dream-lilac" />
                  </div>
                  <div>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                      <h3 className="text-2xl font-bold text-white">{bonus.title}</h3>
                      <span className="text-sm px-2 py-1 bg-white/10 rounded text-slate-400 line-through w-fit mx-auto md:mx-0">Valor: {bonus.value}</span>
                    </div>
                    <p className="text-slate-300 text-base leading-relaxed">{bonus.desc}</p>
                    <p className="text-emerald-400 text-sm font-bold mt-4 uppercase tracking-wider">Grátis ao garantir sua vaga agora</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Offer / CTA */}
        <section id="offer" className="py-32 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-dream-purple/5 z-0" />
          <div className="max-w-3xl mx-auto relative z-10 glass p-12 rounded-[40px] border border-dream-purple/20 text-center">
            <h2 className="text-4xl md:text-6xl font-serif mb-4 text-white">Comece sua jornada hoje</h2>
            <p className="text-xl text-slate-300 mb-8">Acesso imediato a todo o material digital.</p>
            
            <div className="mb-10">
              <span className="text-slate-400 line-through text-2xl">De R$ 197,00</span>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="text-3xl font-medium text-slate-200">Por apenas</span>
                <span className="text-6xl md:text-8xl font-bold text-white">R$ 47,00</span>
              </div>
              <p className="text-dream-lilac font-medium text-lg mt-2">Ou 5x de R$ 10,15</p>
            </div>

            <motion.button 
              onClick={() => window.location.href = 'https://pay.cakto.com.br/ce5kwk2_784932'}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="w-full py-6 bg-emerald-500 hover:bg-emerald-400 text-night-900 rounded-2xl font-bold text-2xl shadow-2xl shadow-emerald-500/40 transition-all transform active:scale-95 mb-6 cursor-pointer"
            >
              QUERO MEU ACESSO AGORA
            </motion.button>
            

          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-4 bg-night-900">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-serif mb-12 text-center">Perguntas Frequentes</h2>
            <div className="space-y-2">
              <FAQItem 
                question="Como vou receber o acesso?" 
                answer="Imediatamente após a confirmação do pagamento, você receberá um e-mail com os dados de acesso à nossa plataforma exclusiva onde todo o material (ebook, guias, áudios e vídeos) está disponível."
              />
              <FAQItem 
                question="Preciso comprar algum equipamento ou remédio?" 
                answer="Não. O método é 100% natural e focado em mudanças de hábitos, técnicas de relaxamento e ajustes no ambiente. Você não precisará gastar nem um centavo a mais."
              />
              <FAQItem 
                question="E se eu não tiver tempo para seguir o método?" 
                answer="O método foi desenhado para pessoas ocupadas. As técnicas de relaxamento levam de 10 a 15 minutos e os ajustes na rotina são simples e graduais."
              />
              <FAQItem 
                question="Tenho insônia há anos, o método funciona para mim?" 
                answer="Sim! O método baseia-se em princípios da neurociência e cronobiologia que funcionam para qualquer ser humano. Mesmo casos crônicos apresentam melhora ao ajustar o ciclo circadiano corretamente."
              />
              <FAQItem 
                question="O pagamento é seguro?" 
                answer="Totalmente. Utilizamos as maiores e mais seguras plataformas de pagamento do Brasil, com criptografia de ponta a ponta para garantir sua total segurança."
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10 bg-night-950 text-center text-slate-200 text-sm">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-white font-bold text-base tracking-wide">© 2026 – Todos os direitos reservados.</p>
          
          <div className="space-y-2 opacity-90">
            <p>Este produto é destinado a fins educacionais. Os resultados podem variar de pessoa para pessoa.</p>
            <p>As informações apresentadas não substituem orientação médica ou profissional.</p>
          </div>

          <p className="opacity-90">
            Se tiver qualquer dúvida, entre em contato pelo e-mail:<br />
            <a href="mailto:diogopompeu07@gmail.com" className="text-dream-lilac hover:text-white hover:underline font-bold text-base transition-colors">diogopompeu07@gmail.com</a>
          </p>

          <div className="flex justify-center gap-4 pt-6 border-t border-white/10">
            <a href="#" className="text-slate-100 hover:text-white transition-colors font-semibold">Política de Privacidade</a>
            <span className="text-slate-500">|</span>
            <a href="#" className="text-slate-100 hover:text-white transition-colors font-semibold">Termos de Uso</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
