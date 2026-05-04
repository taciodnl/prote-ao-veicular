/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  MessageCircle,
  ShieldCheck, 
  Truck, 
  Car, 
  MapPin, 
  Clock, 
  PhoneCall, 
  CheckCircle2, 
  Star,
  Menu,
  X,
  ChevronRight,
  ShieldAlert,
  Zap,
  ArrowRight,
  Mail,
  Phone
} from 'lucide-react';
import { useState } from 'react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

export default function App() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Privacy Policy Modal */}
      {isPrivacyModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-blue/90 backdrop-blur-sm"
            onClick={() => setIsPrivacyModalOpen(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative bg-white w-full max-w-2xl max-h-[80vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h2 className="text-2xl font-bold text-brand-blue leading-tight">Política de Privacidade</h2>
              <button 
                onClick={() => setIsPrivacyModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                aria-label="Fechar"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto text-slate-600 leading-relaxed text-sm">
              <div className="space-y-6">
                <p className="font-bold text-slate-900">A Globo Seguros valoriza a sua privacidade e se compromete a proteger os dados pessoais de seus usuários e clientes. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações ao acessar nosso site e contratar nossos serviços de seguros de automóveis e caminhões.</p>
                
                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">1. Coleta de Informações</h3>
                  <p>Coletamos informações pessoais fornecidas diretamente por você, como:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Nome completo</li>
                    <li>CPF/CNPJ</li>
                    <li>Telefone e WhatsApp</li>
                    <li>E-mail</li>
                    <li>Dados do veículo (carro ou caminhão)</li>
                    <li>Informações necessárias para cotação e contratação de seguros</li>
                  </ul>
                  <p>Também podemos coletar automaticamente: Endereço IP, dados de navegação, cookies e tecnologias semelhantes.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">2. Uso das Informações</h3>
                  <p>As informações coletadas são utilizadas para: realizar cotações de seguros, entrar em contato com você, processar propostas e contratações, melhorar sua experiência no site e enviar ofertas e comunicações (com seu consentimento).</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">3. Compartilhamento de Dados</h3>
                  <p>Seus dados podem ser compartilhados com seguradoras parceiras, plataformas de pagamento e prestadores de serviço essenciais. Garantimos que todos seguem padrões de segurança e confidencialidade.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">4. Proteção de Dados</h3>
                  <p>Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, vazamento ou alteração indevida.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">5. Cookies</h3>
                  <p>Utilizamos cookies para melhorar a navegação, personalizar conteúdos e analisar o tráfego do site. Você pode desativar os cookies nas configurações do seu navegador.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">6. Direitos do Usuário (LGPD)</h3>
                  <p>Nos termos da Lei nº 13.709/2018 (Lei Geral de Proteção de Dados), você tem direito a confirmar a existência de tratamento, acessar dados, corrigir dados incompletos, solicitar exclusão ou revogar consentimento.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">7. Armazenamento dos Dados</h3>
                  <p>Seus dados serão armazenados pelo tempo necessário para cumprir as finalidades descritas nesta política, respeitando obrigações legais.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">8. Segurança da Informação</h3>
                  <p>Utilizamos protocolos de segurança atualizados para proteger seus dados, incluindo criptografia e controle de acesso.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">9. Alterações nesta Política</h3>
                  <p>A Globo Seguros pode atualizar esta Política de Privacidade a qualquer momento. Recomendamos a revisão periódica desta página.</p>
                </section>
              </div>
            </div>
            <div className="p-8 border-t border-slate-100 bg-slate-50 shrink-0">
              <button 
                onClick={() => setIsPrivacyModalOpen(false)}
                className="w-full py-4 bg-brand-blue text-white font-bold rounded-2xl hover:bg-brand-blue-light transition-colors shadow-lg shadow-brand-blue/20"
              >
                Entendi e Aceito
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Terms of Use Modal */}
      {isTermsModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-blue/90 backdrop-blur-sm"
            onClick={() => setIsTermsModalOpen(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative bg-white w-full max-w-2xl max-h-[80vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h2 className="text-2xl font-bold text-brand-blue leading-tight">Termos de Uso</h2>
              <button 
                onClick={() => setIsTermsModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                aria-label="Fechar"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto text-slate-600 leading-relaxed text-sm">
              <div className="space-y-6">
                <p className="font-bold text-slate-900">Bem-vindo ao site da Globo Seguros. Ao acessar e utilizar nossos serviços, você concorda com os presentes Termos de Uso. Caso não concorde, recomendamos que não utilize o site.</p>
                
                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">1. Sobre a Globo Seguros</h3>
                  <p>A Globo Seguros é uma plataforma online que oferece serviços de intermediação e cotação de seguros para veículos, incluindo carros e caminhões, conectando usuários a seguradoras parceiras.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">2. Aceitação dos Termos</h3>
                  <p>Ao acessar the site, o usuário declara que leu, entendeu e concorda com estes Termos de Uso e com a nossa Política de Privacidade.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">3. Uso do Site</h3>
                  <p>O usuário se compromete a: fornecer informações verdadeiras e atualizadas, utilizar o site apenas para fins lícitos, não praticar fraudes ou atividades ilegais e não violar direitos de terceiros. A Globo Seguros se reserva o direito de suspender ou bloquear usuários que violem estes termos.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">4. Serviços Oferecidos</h3>
                  <p>Os serviços incluem: cotação de seguros de carro e caminhão, intermediação com seguradoras e envio de propostas comerciais. A Globo Seguros não é responsável pela aprovação final de propostas, que depende das seguradoras parceiras.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">5. Responsabilidades do Usuário</h3>
                  <p>O usuário é responsável por: informações fornecidas para cotação, conferência dos dados antes da contratação e cumprimento das regras da seguradora escolhida.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">6. Limitação de Responsabilidade</h3>
                  <p>A Globo Seguros não se responsabiliza por: decisões das seguradoras (aprovação ou recusa), informações incorretas fornecidas pelo usuário e eventuais indisponibilidades temporárias do site.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">7. Propriedade Intelectual</h3>
                  <p>Todo o conteúdo do site (textos, imagens, logotipos, design) é de propriedade da Globo Seguros e não pode ser copiado ou utilizado sem autorização.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">8. Privacidade e Dados</h3>
                  <p>O uso de dados pessoais segue nossa Política de Privacidade, em conformidade com a Lei Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018).</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">9. Modificações dos Termos</h3>
                  <p>A Globo Seguros pode alterar estes Termos de Uso a qualquer momento, sendo responsabilidade do usuário revisá-los periodicamente.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">10. Suspensão ou Encerramento</h3>
                  <p>Podemos suspender ou encerrar o acesso ao site a qualquer momento, sem aviso prévio, em caso de violação destes termos.</p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-bold text-brand-blue uppercase tracking-wider text-xs">11. Legislação Aplicável</h3>
                  <p>Este documento é regido pelas leis brasileiras.</p>
                </section>
              </div>
            </div>
            <div className="p-8 border-t border-slate-100 bg-slate-50 shrink-0">
              <button 
                onClick={() => setIsTermsModalOpen(false)}
                className="w-full py-4 bg-brand-blue text-white font-bold rounded-2xl hover:bg-brand-blue-light transition-colors shadow-lg shadow-brand-blue/20"
              >
                Concordo com os Termos
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* About Us Modal */}
      {isAboutModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-blue/90 backdrop-blur-sm"
            onClick={() => setIsAboutModalOpen(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative bg-white w-full max-w-2xl max-h-[80vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h2 className="text-2xl font-bold text-brand-blue leading-tight">Sobre a Globo Seguros</h2>
              <button 
                onClick={() => setIsAboutModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                aria-label="Fechar"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto text-slate-600 leading-relaxed text-sm">
              <div className="space-y-6">
                <p>A Globo Seguros é uma empresa especializada na intermediação de seguros para veículos, com foco em automóveis e caminhões. Nosso objetivo é oferecer soluções seguras, acessíveis e personalizadas, conectando nossos clientes às melhores seguradoras do mercado.</p>
                <p>Trabalhamos com transparência, agilidade e compromisso, buscando sempre as melhores opções de cobertura e custo-benefício para cada perfil de cliente. Entendemos que cada veículo representa um investimento importante, seja para uso pessoal ou profissional, e por isso oferecemos atendimento dedicado e suporte em todas as etapas.</p>
                <p>Na Globo Seguros, utilizamos tecnologia e parcerias estratégicas para facilitar a cotação e contratação de seguros de forma simples, rápida e segura.</p>
                <p>Nosso compromisso é garantir tranquilidade para você dirigir com confiança, sabendo que está protegido contra imprevistos.</p>
              </div>
            </div>
            <div className="p-8 border-t border-slate-100 bg-slate-50 shrink-0">
              <button 
                onClick={() => setIsAboutModalOpen(false)}
                className="w-full py-4 bg-brand-blue text-white font-bold rounded-2xl hover:bg-brand-blue-light transition-colors shadow-lg shadow-brand-blue/20"
              >
                Fechar
              </button>
            </div>
          </motion.div>
        </div>
      )}
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-blue-light rounded-full flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white rounded-full"></div>
              </div>
              <span className="text-2xl font-black tracking-tighter text-brand-blue uppercase">
                GLOBO SEGUROS <span className="font-light text-slate-400 text-lg ml-0.5 lowercase tracking-normal">clube de benefícios</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              <div className="flex items-center gap-8 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                <a href="#inicio" className="text-brand-blue-light border-b-2 border-brand-blue-light py-1">Início</a>
                <a href="#servicos" className="hover:text-brand-blue-light transition-colors">Serviços</a>
                <a href="#veiculos" className="hover:text-brand-blue-light transition-colors">Veículos</a>
              </div>
            </div>

            {/* Mobile Toggle */}
            <button className="lg:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#inicio" className="block text-sm font-bold text-slate-900 uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Início</a>
              <a href="#servicos" className="block text-sm font-bold text-slate-900 uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Serviços</a>
              <a href="#veiculos" className="block text-sm font-bold text-slate-900 uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Veículos</a>
              <button className="w-full bg-brand-blue-light text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-brand-blue-light/20">
                Fazer Cotação <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-accent-bg rounded-full mix-blend-multiply opacity-50 -z-10 translate-x-1/4 -translate-y-1/4" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-3 py-1 bg-brand-accent-bg text-brand-blue-light text-[10px] font-bold uppercase tracking-widest rounded mb-8">
                Líder em transportes e logística
              </div>
              <motion.h1 
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.2 
                }}
                className="text-6xl lg:text-8xl font-black text-brand-blue leading-[0.95] tracking-tighter mb-8 italic"
              >
                Proteção total <br /> para quem <br /> <span className="text-brand-blue-light not-italic">não pode parar.</span>
              </motion.h1>
              <p className="text-lg text-slate-500 mb-10 max-w-md leading-relaxed">
                Segurança sob medida para o seu veículo de passeio ou sua ferramenta de trabalho. A Globo Seguros garante sua tranquilidade em cada quilômetro.
              </p>
              
              <div className="flex items-center gap-8 mb-12">
                <a 
                  href="#contato"
                  className="bg-brand-blue-light text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-2xl shadow-brand-blue-light/30 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                >
                  Fazer Cotação <ChevronRight className="w-5 h-5" />
                </a>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden shadow-sm">
                      <img src={`https://i.pravatar.cc/150?u=${i+20}`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="text-brand-blue">+15.000</span> Clientes Ativos
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="z-10 grid grid-cols-2 gap-4 w-full">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-50 group hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 bg-brand-accent-bg rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-blue-light group-hover:text-white transition-colors text-brand-blue-light">
                    <Car className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-xl text-brand-blue mb-3">Carros</h3>
                  <p className="text-xs text-slate-400 leading-relaxed uppercase font-semibold tracking-wider">
                    Cobertura completa contra roubo, furto e colisão com carro reserva.
                  </p>
                </div>
                <div className="bg-brand-blue p-8 rounded-[2.5rem] shadow-xl mt-12 text-white group hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-blue-light transition-colors text-white">
                    <Truck className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">Caminhões</h3>
                  <p className="text-xs text-slate-300 leading-relaxed uppercase font-semibold tracking-wider">
                    Seguro de carga e casco com guincho ilimitado para pesados.
                  </p>
                </div>
              </div>

              {/* Floating Decorative Elements */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Segurança</p>
                    <p className="text-sm font-black text-brand-blue">100% Garantida</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid (Highlight Section) */}
      <section id="servicos" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-slate-50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="text-center mb-20">
            <motion.div 
              {...fadeInUp}
              className="inline-block px-4 py-1.5 bg-brand-accent-bg text-brand-blue-light text-[11px] font-bold uppercase tracking-[0.2em] rounded-full mb-6"
            >
              Por que escolher a Globo?
            </motion.div>
            <motion.h2 
              {...fadeInUp}
              className="text-4xl lg:text-5xl font-black text-brand-blue tracking-tighter uppercase italic"
            >
              Vantagens que <span className="text-brand-blue-light not-italic">fazem a diferença.</span>
            </motion.h2>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { 
                icon: Clock, 
                title: "Assistência 24h", 
                desc: "Equipe pronta para te socorrer em qualquer lugar do Brasil.",
                color: "bg-brand-blue-light"
              },
              { 
                icon: Zap, 
                title: "Indenização 100%", 
                desc: "Garantia de recebimento do valor integral da tabela FIPE.",
                color: "bg-brand-green"
              },
              { 
                icon: Truck, 
                title: "Guincho Ilimitado", 
                desc: "Sem limite de quilometragem para remoção técnica.",
                color: "bg-brand-blue"
              },
              { 
                icon: ShieldAlert, 
                title: "Danos a Terceiros", 
                desc: "Cobertura completa para prejuízos causados a outros.",
                color: "bg-slate-800"
              },
            ].map((service, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-brand-blue/10 transition-all group relative overflow-hidden h-full flex flex-col"
              >
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-black/5 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-brand-blue mb-4 tracking-tight uppercase leading-tight">
                  {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {service.desc}
                </p>
                
                <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-2 text-[10px] font-bold text-brand-blue-light uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Saber mais <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vehicle Split Section (Cleaned Up) */}
      <section id="veiculos" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Cars */}
            <motion.div 
              {...fadeInUp}
              className="flex-1 bg-slate-50 rounded-[3rem] overflow-hidden group border border-slate-100"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  alt="Seguro para Carros"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-12">
                <h3 className="text-3xl font-black text-brand-blue mb-4 tracking-tighter uppercase">Automóveis</h3>
                <p className="text-slate-500 mb-8 max-w-sm leading-relaxed">
                  Design moderno e proteção inteligente. Cotação simplificada para seu carro no dia a dia.
                </p>

              </div>
            </motion.div>

            {/* Trucks */}
            <motion.div 
              {...fadeInUp}
              className="flex-1 bg-brand-blue text-white rounded-[3rem] overflow-hidden group"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1586191552066-d52dd1e3af86?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
                  alt="Seguro para Caminhões"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-12">
                <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase italic">Caminhões</h3>
                <p className="text-slate-300 mb-8 max-w-sm leading-relaxed">
                  Segurança máxima para pesados. Cobertura de carga e assistência mecânica especializada.
                </p>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Simplicity and WhatsApp Section */}
      <section id="contato" className="py-24 bg-brand-accent-bg/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl lg:text-6xl font-black text-brand-blue tracking-tighter uppercase italic mb-12">
                Simplicidade <br />
                <span className="text-brand-blue-light not-italic">para sua confiança.</span>
              </h2>

              <div className="space-y-12 mb-12">
                <div>
                  <h3 className="text-xl font-bold text-brand-blue mb-4">Contratação sem burocracia</h3>
                  <p className="text-slate-500 leading-relaxed max-w-sm">
                    Faça a cotação do seu seguro com um corretor e em minutos você já dirige sem preocupações.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-blue mb-4">Assistência sempre que precisar</h3>
                  <p className="text-slate-500 leading-relaxed max-w-sm">
                    Precisa de ajuda? Nosso suporte 24h está pronto para te atender com rapidez e sem complicação.
                  </p>
                </div>
              </div>

              <a 
                href="https://wa.me/6697189257"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex bg-brand-green hover:bg-brand-green-hover text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-2xl shadow-brand-green/30 transition-all transform hover:-translate-y-1 items-center gap-3"
              >
                <MessageCircle className="w-6 h-6 fill-current" />
                Falar com consultor agora
              </a>
            </motion.div>

            <motion.div 
              {...fadeInUp}
              className="relative hidden lg:block"
            >
              <div className="bg-white p-4 rounded-[3rem] shadow-2xl border border-slate-100 transform rotate-3">
                <img 
                  src="https://images.unsplash.com/photo-1512428559083-a401a30c9550?auto=format&fit=crop&q=80&w=800" 
                  alt="WhatsApp App" 
                  className="rounded-[2.5rem] w-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-brand-blue-light text-white p-8 rounded-3xl shadow-xl">
                <Clock className="w-8 h-8 mb-4" />
                <p className="font-bold">Resposta em 5 min</p>
                <p className="text-xs text-blue-100">Tempo médio de espera</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-[#0A1128] text-white pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            {/* Column 1: Brand & Description */}
            <div className="space-y-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-blue-light rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white rounded-full"></div>
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase">
                  GLOBO SEGUROS <span className="text-white/30 font-light ml-0.5 lowercase">clube de benefícios</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                Inovando no mercado de seguros com tecnologia e atendimento humano. Proteção total para o que realmente importa para você.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white">Nossos Planos</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 hover:text-brand-blue-light transition-colors text-sm">Seguro Automotivo</a></li>
                <li><a href="#" className="text-slate-400 hover:text-brand-blue-light transition-colors text-sm">Seguro para Caminhões</a></li>
                <li><a href="#" className="text-slate-400 hover:text-brand-blue-light transition-colors text-sm">Frotas Comerciais</a></li>
                <li><a href="#" className="text-slate-400 hover:text-brand-blue-light transition-colors text-sm">Assistência 24 Horas</a></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white">Institucional</h4>
              <ul className="space-y-4">
                <li><button onClick={() => setIsAboutModalOpen(true)} className="text-slate-400 hover:text-brand-blue-light transition-colors text-sm">Sobre a Globo Seguros</button></li>
                <li><button onClick={() => setIsPrivacyModalOpen(true)} className="text-slate-400 hover:text-brand-blue-light transition-colors text-sm">Política de Privacidade</button></li>
                <li><button onClick={() => setIsTermsModalOpen(true)} className="text-slate-400 hover:text-brand-blue-light transition-colors text-sm">Termos de Uso</button></li>
              </ul>
            </div>

            {/* Column 4: Empty as requested */}
            <div></div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            </div>

            <p className="text-[10px] text-slate-500 font-medium text-center">
              © 2024 Globo Seguradora S.A. | CNPJ 28.073.157/0002-47 | Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
