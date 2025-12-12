import { useState } from 'react';
import { MultiStepForm, FormData } from './components/MultiStepForm';
import { Shield, Heart, Users, Clock, CheckCircle, Star, ChevronRight, Menu, X, Award, TrendingUp, Zap, Phone, AlertCircle, Calendar, DollarSign, FileText } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef, useEffect } from 'react';

// Animated Counter Component
function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const handleFormSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    // Here you would typically send this data to your backend
    alert('Thank you! We\'ll send your personalized quote shortly.');
  };

  const scrollToForm = () => {
    const formElement = document.getElementById('get-quote-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
    setShowForm(true);
  };

  // Show sticky bar after scrolling
  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f6f4]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#00373e]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4">
          <div className="flex items-center justify-between">
            <div className="text-[#00373e] tracking-[0.5px]">
              <span className="font-bold">HealthGuard</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <a href="tel:1-800-555-0123" className="flex items-center gap-2 text-[#00373e] hover:text-[#4ccbbb] transition-colors tracking-[0.5px]">
                <Phone className="w-4 h-4" />
                <span className="font-semibold">1-800-555-0123</span>
              </a>
              <button
                onClick={scrollToForm}
                className="px-6 py-2 bg-[#00373e] text-white rounded-[100px] hover:bg-[#00373e]/90 transition-all tracking-[0.5px]"
              >
                Get Free Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#00373e]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-[#00373e]/10 pt-4">
              <div className="flex flex-col gap-4">
                <a href="tel:1-800-555-0123" className="flex items-center gap-2 text-[#00373e] tracking-[0.5px]">
                  <Phone className="w-4 h-4" />
                  <span>1-800-555-0123</span>
                </a>
                <button
                  onClick={() => {
                    scrollToForm();
                    setMobileMenuOpen(false);
                  }}
                  className="px-6 py-2 bg-[#00373e] text-white rounded-[100px] tracking-[0.5px] text-left"
                >
                  Get Free Quote
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Sticky Bottom CTA Bar */}
      {showStickyBar && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-[#00373e] border-t border-white/10 shadow-2xl"
        >
          <div className="max-w-[1440px] mx-auto px-6 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-white text-center sm:text-left">
                <div className="tracking-[0.5px]">Ready to save on healthcare?</div>
                <div className="text-white/70">Get your free quote in 60 seconds</div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <a
                  href="tel:1-800-555-0123"
                  className="px-6 py-3 bg-white text-[#00373e] rounded-[100px] hover:bg-white/90 transition-all tracking-[0.5px] inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <button
                  onClick={scrollToForm}
                  className="px-6 py-3 bg-[#4ccbbb] text-white rounded-[100px] hover:bg-[#4ccbbb]/90 transition-all tracking-[0.5px] inline-flex items-center justify-center gap-2"
                >
                  <span>Get Quote</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Hero Section - User-Focused */}
      <section className="relative pt-24 md:pt-32 pb-32 md:pb-48 px-6 md:px-12 overflow-hidden">
        {/* Background gradient blob */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#4ccbbb]/20 to-[#efc01d]/20 rounded-full blur-3xl -z-10" />
        
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10"
            >
              {/* Urgency Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-[#f39cac]/10 border border-[#f39cac]/30 rounded-[100px] px-4 py-2 mb-6"
              >
                <AlertCircle className="w-4 h-4 text-[#f39cac]" />
                <span className="text-[#00373e] tracking-[0.5px]">Open Enrollment - Limited Time</span>
              </motion.div>

              <h1 
                className="text-[#00373e] mb-6 leading-[1.05]"
                style={{ fontSize: 'clamp(2.75rem, 6vw, 4.5rem)' }}
              >
                Don't Risk Your Family's Health
                <span className="block bg-gradient-to-r from-[#4ccbbb] to-[#00373e] bg-clip-text text-transparent">
                  Over High Costs
                </span>
              </h1>
              
              <p className="text-[#00373e]/70 mb-8 leading-[1.7] max-w-xl" style={{ fontSize: 'clamp(1.125rem, 2vw, 1.25rem)' }}>
                One unexpected medical bill can devastate your savings. Protect your family with affordable coverage starting at just $150/month.
              </p>

              {/* Quick Benefits */}
              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  { icon: <DollarSign className="w-4 h-4" />, text: 'Save $200+/month' },
                  { icon: <Shield className="w-4 h-4" />, text: 'Pre-existing OK' },
                  { icon: <Zap className="w-4 h-4" />, text: '60-second quotes' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-2 bg-white rounded-[100px] px-4 py-2 border border-[#00373e]/10"
                  >
                    <div className="text-[#4ccbbb]">{item.icon}</div>
                    <span className="text-[#00373e] tracking-[0.5px]">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  onClick={scrollToForm}
                  className="px-8 py-4 bg-[#00373e] text-white rounded-[100px] hover:bg-[#00373e]/90 transition-all tracking-[0.5px] inline-flex items-center justify-center gap-2 shadow-lg shadow-[#00373e]/20"
                >
                  <span>Get My Free Quote</span>
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
                
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  href="tel:1-800-555-0123"
                  className="px-8 py-4 bg-white text-[#00373e] border-2 border-[#00373e] rounded-[100px] hover:bg-[#00373e] hover:text-white transition-all tracking-[0.5px] inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call 1-800-555-0123</span>
                </motion.a>
              </div>

              {/* Trust Line */}
              <p className="mt-6 text-[#00373e]/60 tracking-[0.5px]">
                ✓ No hidden fees · ✓ Cancel anytime · ✓ Instant approval
              </p>
            </motion.div>

            {/* Right Column - Image with floating cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative lg:h-[600px] h-[400px]"
            >
              {/* Main Image */}
              <div className="absolute inset-0 rounded-[50px] overflow-hidden bg-gradient-to-br from-[#00373e]/5 to-[#4ccbbb]/5 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1663229049306-33b5cd9c2134?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMGhlYWx0aGNhcmV8ZW58MXx8fHwxNzY1NTI4MjU0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Happy family"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Card 1 - Top Left */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -left-4 top-12 bg-white rounded-[30px] p-4 shadow-xl border border-[#00373e]/10 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#4ccbbb]/20 rounded-full flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-[#4ccbbb]" />
                  </div>
                  <div>
                    <div className="text-[#00373e] tracking-[0.5px]">From $150</div>
                    <div className="text-[#00373e]/60">Per Month</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card 2 - Bottom Right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute -right-4 bottom-12 bg-[#00373e] rounded-[30px] p-4 shadow-xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white tracking-[0.5px]">Covered</div>
                    <div className="text-white/70">In Minutes</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section - User Benefits */}
      <section className="relative -mt-20 pb-16 px-6 md:px-12 z-20">
        <div className="max-w-[1240px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-[50px] shadow-2xl p-8 md:p-12 border border-[#00373e]/5"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              {[
                { 
                  icon: <DollarSign className="w-8 h-8" />, 
                  value: 200, 
                  suffix: '+', 
                  label: 'Average Savings/Month',
                  color: '#4ccbbb',
                  prefix: '$'
                },
                { 
                  icon: <Clock className="w-8 h-8" />, 
                  value: 60, 
                  suffix: 's', 
                  label: 'To Get Quote',
                  color: '#efc01d'
                },
                { 
                  icon: <Shield className="w-8 h-8" />, 
                  value: 100, 
                  suffix: '%', 
                  label: 'Pre-existing Covered',
                  color: '#f39cac'
                },
                { 
                  icon: <Heart className="w-8 h-8" />, 
                  value: 0, 
                  suffix: '', 
                  label: 'Out-of-Pocket Start',
                  color: '#4ccbbb',
                  prefix: '$'
                }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center group"
                >
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-all"
                    style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
                  >
                    {stat.icon}
                  </motion.div>
                  
                  {/* Value */}
                  <div 
                    className="text-[#00373e] mb-1 font-bold" 
                    style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
                  >
                    {stat.prefix}
                    <AnimatedCounter end={stat.value} />
                    {stat.suffix}
                  </div>
                  
                  {/* Label */}
                  <div className="text-[#00373e]/70 tracking-[0.5px]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why You Need This Section */}
      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#00373e] uppercase tracking-[0.5px] mb-4">
              The Reality
            </p>
            <h2 className="text-[#00373e] mb-4 leading-[1.2]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              One Hospital Visit Can Cost You Everything
            </h2>
            <p className="text-[#00373e]/70 max-w-2xl mx-auto leading-[1.6]">
              Without insurance, a simple ER visit averages $2,200. A broken bone? $7,500. Major surgery? Over $50,000.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: <AlertCircle className="w-8 h-8" />,
                title: 'Medical Debt is the #1 Cause of Bankruptcy',
                description: '66% of all bankruptcies are tied to medical bills. Don\'t let unexpected illness destroy your financial future.',
                color: '#f39cac'
              },
              {
                icon: <Calendar className="w-8 h-8" />,
                title: 'Enrollment Deadlines Are Real',
                description: 'Miss the enrollment period and you could be uninsured for an entire year. Don\'t wait until it\'s too late.',
                color: '#efc01d'
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: 'Your Family Deserves Peace of Mind',
                description: 'Sleep better knowing unexpected health issues won\'t bankrupt you or prevent you from getting care.',
                color: '#4ccbbb'
              }
            ].map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-[50px] p-8"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: `${reason.color}20`, color: reason.color }}>
                  {reason.icon}
                </div>
                <h3 className="text-[#00373e] mb-3 tracking-[0.5px]">{reason.title}</h3>
                <p className="text-[#00373e]/70 leading-[1.6] mb-4">{reason.description}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#00373e] rounded-[50px] p-8 md:p-12 text-center text-white"
          >
            <h3 className="mb-4 leading-[1.2]" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
              Don't Wait Until You Need It
            </h3>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto leading-[1.6]">
              Get covered today and protect your family from financial disaster. Most people qualify for subsidies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={scrollToForm}
                className="px-8 py-4 bg-white text-[#00373e] rounded-[100px] hover:bg-white/90 transition-all tracking-[0.5px] inline-flex items-center justify-center gap-2"
              >
                <span>Get My Free Quote Now</span>
                <ChevronRight className="w-5 h-5" />
              </button>
              <a
                href="tel:1-800-555-0123"
                className="px-8 py-4 bg-[#4ccbbb] text-white rounded-[100px] hover:bg-[#4ccbbb]/90 transition-all tracking-[0.5px] inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call 1-800-555-0123</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section id="get-quote-form" className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-[#00373e] uppercase tracking-[0.5px] mb-4">
              Quick & Easy
            </p>
            <h2 className="text-[#00373e] mb-4 leading-[1.2]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Get Your Personalized Quote
            </h2>
            <p className="text-[#00373e]/70 max-w-2xl mx-auto leading-[1.6]">
              Answer a few simple questions and we'll find the best healthcare plans tailored to your needs and budget.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <MultiStepForm onSubmit={handleFormSubmit} />
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-16 md:py-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#00373e] uppercase tracking-[0.5px] mb-4">
              Why Choose Us
            </p>
            <h2 className="text-[#00373e] leading-[1.2]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Healthcare That Works For You
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Comprehensive Coverage',
                description: 'From routine check-ups to major medical care, we\'ve got you covered with plans that protect your health and your wallet.'
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: 'Quality Care Network',
                description: 'Access to top-rated doctors, specialists, and hospitals in your area with our extensive provider network.'
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Family-Friendly Plans',
                description: 'Flexible options that grow with your family. Add members easily and keep everyone protected under one plan.'
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: '24/7 Support',
                description: 'Our dedicated team is here whenever you need us. Get help with claims, find providers, or ask questions anytime.'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#fdf7f1] rounded-[50px] p-8"
              >
                <div className="text-[#00373e] mb-4">{benefit.icon}</div>
                <h3 className="text-[#00373e] mb-3 tracking-[0.5px]">{benefit.title}</h3>
                <p className="text-[#00373e]/70 leading-[1.6]">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-[50px] overflow-hidden"
            >
              <div className="grid md:grid-cols-2 h-full">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <p className="text-[#00373e] uppercase tracking-[0.5px] mb-3">
                    Easy Enrollment
                  </p>
                  <h3 className="text-[#00373e] mb-4 leading-[1.2]" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
                    Sign Up In Minutes
                  </h3>
                  <p className="text-[#00373e]/70 mb-6 leading-[1.6]">
                    Our streamlined process makes getting covered simple and stress-free. No confusing paperwork or long wait times.
                  </p>
                  <button
                    onClick={scrollToForm}
                    className="px-6 py-3 bg-[#4ccbbb] text-white rounded-[100px] hover:bg-[#4ccbbb]/90 transition-all tracking-[0.5px] self-start"
                  >
                    Get Started
                  </button>
                </div>
                <div className="h-64 md:h-full bg-[#00373e]/5">
                  <img
                    src="https://images.unsplash.com/photo-1758691463626-0ab959babe00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsJTIwZG9jdG9yfGVufDF8fHx8MTc2NTUyODI1NHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Medical professional"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#00373e] rounded-[50px] overflow-hidden text-white"
            >
              <div className="grid md:grid-cols-2 h-full">
                <div className="h-64 md:h-full bg-white/10 order-2 md:order-1">
                  <img
                    src="https://images.unsplash.com/photo-1635367216109-aa3353c0c22e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjB3ZWxsbmVzcyUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3NjU1MjgyNTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Health wellness"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center order-1 md:order-2">
                  <p className="text-white/80 uppercase tracking-[0.5px] mb-3">
                    Wellness Programs
                  </p>
                  <h3 className="text-white mb-4 leading-[1.2]" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
                    Stay Healthy & Save
                  </h3>
                  <p className="text-white/80 mb-6 leading-[1.6]">
                    Access free preventive care, wellness resources, and earn rewards for healthy habits that lower your premiums.
                  </p>
                  <button
                    onClick={scrollToForm}
                    className="px-6 py-3 bg-white text-[#00373e] rounded-[100px] hover:bg-white/90 transition-all tracking-[0.5px] self-start"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="about" className="py-16 md:py-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#00373e] uppercase tracking-[0.5px] mb-4">
                Trusted Provider
              </p>
              <h2 className="text-[#00373e] mb-6 leading-[1.2]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Over 20 Years Of Excellence
              </h2>
              <p className="text-[#00373e]/70 mb-8 leading-[1.6]">
                We've been helping families find affordable, quality healthcare coverage since 2003. Our A+ rating and thousands of satisfied customers speak to our commitment to your health and financial security.
              </p>
              <div className="space-y-4">
                {[
                  'Licensed in all 50 states',
                  'A+ Better Business Bureau rating',
                  'Over 50,000 members nationwide',
                  'Average savings of $200+ per month'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#4ccbbb] flex-shrink-0 mt-1" />
                    <span className="text-[#00373e]">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#fdf7f1] rounded-[50px] p-8 md:p-12"
            >
              <div className="flex items-center gap-2 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-[#efc01d] text-[#efc01d]" />
                ))}
              </div>
              <blockquote className="text-[#00373e] mb-6 leading-[1.6]" style={{ fontSize: 'clamp(1.125rem, 2vw, 1.25rem)' }}>
                "Switching to HealthGuard was the best decision for our family. We're saving over $300 a month and have better coverage than before. The enrollment process was incredibly easy!"
              </blockquote>
              <div>
                <div className="text-[#00373e] tracking-[0.5px]">Sarah & Michael Johnson</div>
                <div className="text-[#00373e]/60 tracking-[0.5px]">Family of 4, Austin TX</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#00373e] rounded-[50px] p-12 md:p-16 text-center text-white"
          >
            <h2 className="mb-6 leading-[1.2]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Ready To Get Protected?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto leading-[1.6]" style={{ fontSize: 'clamp(1.125rem, 2vw, 1.25rem)' }}>
              Join thousands of families who trust HealthGuard for their healthcare needs. Get your free, personalized quote in minutes.
            </p>
            <button
              onClick={scrollToForm}
              className="px-10 py-4 bg-white text-[#00373e] rounded-[100px] hover:bg-white/90 transition-all tracking-[0.5px] inline-flex items-center gap-2"
            >
              <span>Get Your Free Quote Now</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 bg-white border-t border-[#00373e]/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-[#00373e] mb-4 tracking-[0.5px]">
                <span className="font-bold">HealthGuard</span>
              </div>
              <p className="text-[#00373e]/70 leading-[1.6]">
                Affordable healthcare coverage for every family.
              </p>
            </div>
            <div>
              <h4 className="text-[#00373e] mb-4 tracking-[0.5px]">Quick Links</h4>
              <div className="space-y-2">
                <a href="#plans" className="block text-[#00373e]/70 hover:text-[#00373e] transition-colors">Plans</a>
                <a href="#benefits" className="block text-[#00373e]/70 hover:text-[#00373e] transition-colors">Benefits</a>
                <a href="#about" className="block text-[#00373e]/70 hover:text-[#00373e] transition-colors">About</a>
              </div>
            </div>
            <div>
              <h4 className="text-[#00373e] mb-4 tracking-[0.5px]">Resources</h4>
              <div className="space-y-2">
                <a href="#" className="block text-[#00373e]/70 hover:text-[#00373e] transition-colors">FAQ</a>
                <a href="#" className="block text-[#00373e]/70 hover:text-[#00373e] transition-colors">Blog</a>
                <a href="#" className="block text-[#00373e]/70 hover:text-[#00373e] transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="text-[#00373e] mb-4 tracking-[0.5px]">Legal</h4>
              <div className="space-y-2">
                <a href="#" className="block text-[#00373e]/70 hover:text-[#00373e] transition-colors">Privacy Policy</a>
                <a href="#" className="block text-[#00373e]/70 hover:text-[#00373e] transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-[#00373e]/10 text-center text-[#00373e]/60 tracking-[0.5px]">
            © 2024 HealthGuard. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}