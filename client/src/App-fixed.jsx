import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Target, Phone, Mail, MapPin, Star, ArrowRight, Menu, X, Circle } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('home');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'training', label: 'TRAINING' },
    { id: 'coaches', label: 'COACHES' },
    { id: 'contact', label: 'CONTACT' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-basketball-dark imigongo-pattern">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              <Circle className="w-8 h-8 text-basketball-orange" />
              <span className="kinetic-text text-2xl text-basketball-orange">RISING</span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`kinetic-text text-lg transition-colors hover:text-basketball-orange ${
                    activeSection === item.id ? 'text-basketball-orange' : 'text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 border-t border-white/20"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left py-2 kinetic-text text-lg transition-colors hover:text-basketball-orange ${
                    activeSection === item.id ? 'text-basketball-orange' : 'text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-basketball-orange/20 to-transparent" />
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="container mx-auto px-4 text-center z-10"
        >
          <motion.h1
            variants={itemVariants}
            className="kinetic-text text-6xl md:text-8xl lg:text-9xl text-basketball-orange mb-6 text-shadow-orange"
          >
            RISING
          </motion.h1>
          <motion.h2
            variants={itemVariants}
            className="kinetic-text text-4xl md:text-6xl lg:text-7xl text-white mb-8 text-shadow-lg"
          >
            BASKETBALL
          </motion.h2>
          <motion.h3
            variants={itemVariants}
            className="kinetic-text text-3xl md:text-4xl lg:text-5xl text-rwanda-yellow mb-12"
          >
            ACADEMY
          </motion.h3>
          
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
          >
            KIGALI, RWANDA
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button 
              onClick={() => scrollToSection('contact')}
              className="basketball-button text-lg"
            >
              JOIN NOW
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
            <button 
              onClick={() => alert('Skill Evaluation coming soon! This will connect to the AI evaluation dashboard.')}
              className="px-8 py-4 border-2 border-basketball-orange text-basketball-orange font-bold rounded-lg transform transition-all duration-300 hover:scale-105 hover:bg-basketball-orange hover:text-black"
            >
              SKILL EVALUATION
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Basketball */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-10 text-basketball-orange/20"
        >
          <Circle size={120} />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-10 text-basketball-orange/20"
        >
          <Circle size={80} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding gradient-dark">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="kinetic-text text-5xl md:text-7xl text-basketball-orange mb-6">
              ABOUT RISING
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Premier basketball academy in Kigali, Rwanda. Developing the next generation of African basketball talent through professional coaching, state-of-the-art facilities, and competitive opportunities.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Trophy, title: 'CHAMPIONSHIP MINDSET', desc: 'Build winning mentality and competitive spirit' },
              { icon: Users, title: 'TEAM DEVELOPMENT', desc: 'Learn collaboration and leadership skills' },
              { icon: Target, title: 'SKILL MASTERY', desc: 'Professional training for all skill levels' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-8 rounded-xl hover-lift"
              >
                <feature.icon className="w-12 h-12 text-basketball-orange mb-4" />
                <h3 className="kinetic-text text-2xl text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section id="training" className="section-padding">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="kinetic-text text-5xl md:text-7xl text-basketball-orange mb-6">
              TRAINING PROGRAMS
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Elite training programs designed to develop skills, build character, and create champions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Youth Development', desc: 'For ages 8-12, focus on fundamentals', level: 'BEGINNER' },
              { title: 'Advanced Skills', desc: 'For ages 13-16, competitive training', level: 'INTERMEDIATE' },
              { title: 'Elite Training', desc: 'For ages 17+, professional preparation', level: 'ADVANCED' }
            ].map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-8 rounded-xl hover-lift text-center"
              >
                <h3 className="kinetic-text text-2xl text-basketball-orange mb-3">{program.title}</h3>
                <p className="text-gray-300 mb-4">{program.desc}</p>
                <span className="px-4 py-2 bg-basketball-orange/20 border border-basketball-orange rounded-full text-basketball-orange font-semibold">
                  {program.level}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section id="coaches" className="section-padding gradient-dark">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="kinetic-text text-5xl md:text-7xl text-basketball-orange mb-6">
              ELITE COACHES
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Learn from the best. Our coaches bring years of professional experience and a passion for developing talent.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Coach Jean-Pierre Mugisha', specialty: 'Point Guard Development', bio: 'Former national team player with 15+ years coaching experience' },
              { name: 'Coach Sarah Uwimana', specialty: 'Shooting & Fundamentals', bio: 'NCAA Division 1 coach specializing in shooting mechanics' },
              { name: 'Coach Eric Niyonzima', specialty: 'Defense & Team Strategy', bio: 'Expert in defensive systems and tactical game planning' }
            ].map((coach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-8 rounded-xl text-center hover-lift"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full gradient-orange flex items-center justify-center">
                  <Users className="w-10 h-10 text-black" />
                </div>
                <h3 className="kinetic-text text-2xl text-white mb-2">{coach.name}</h3>
                <p className="text-basketball-orange font-semibold mb-3">{coach.specialty}</p>
                <p className="text-gray-300">{coach.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="kinetic-text text-5xl md:text-7xl text-basketball-orange mb-12">
              JOIN THE MOVEMENT
            </h2>
            
            <div className="max-w-2xl mx-auto glass-effect p-8 rounded-2xl">
              <div className="space-y-6 text-gray-300">
                <div className="flex items-center justify-center space-x-4">
                  <Phone className="w-5 h-5 text-basketball-orange" />
                  <span>+250 788 123 456</span>
                </div>
                <div className="flex items-center justify-center space-x-4">
                  <Mail className="w-5 h-5 text-basketball-orange" />
                  <span>info@risingbasketball.rw</span>
                </div>
                <div className="flex items-center justify-center space-x-4">
                  <MapPin className="w-5 h-5 text-basketball-orange" />
                  <span>Petit Stade, Kigali, Rwanda</span>
                </div>
              </div>
              
              <div className="mt-8">
                <button
                  onClick={() => alert('Registration form coming soon! This will connect to our player registration system.')}
                  className="basketball-button w-full text-lg"
                >
                  START YOUR JOURNEY
                  <ArrowRight className="inline-block ml-2 w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/20 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Circle className="w-6 h-6 text-basketball-orange" />
            <span className="kinetic-text text-xl text-basketball-orange">RISING</span>
          </div>
          <p className="text-gray-400">© 2026 Rising Basketball Academy. Kigali, Rwanda.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
