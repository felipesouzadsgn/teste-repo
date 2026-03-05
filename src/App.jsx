import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const features = [
    { icon: '📧', title: 'Gestão de E-mails', desc: 'Leitura, envio, organização e resumo via Gmail IMAP' },
    { icon: '🔍', title: 'Pesquisa Web', desc: 'Busca avançada e análise de dados em tempo real' },
    { icon: '💻', title: 'Desenvolvimento', desc: 'Criação de código, automação e integração com APIs' },
    { icon: '🌐', title: 'Automação Web', desc: 'Controle de browser e navegação automatizada' },
    { icon: '💬', title: 'WhatsApp Integration', desc: 'Envio de mensagens e gestão de grupos' },
    { icon: '🧠', title: 'Memória Persistente', desc: 'Registro de decisões e contexto contínuo' },
  ]

  const stats = [
    { value: '100%', label: 'Lealdade' },
    { value: '24/7', label: 'Disponível' },
    { value: '0', label: 'Limites' },
    { value: '∞', label: 'Possibilidades' },
  ]

  const techStack = [
    { name: 'Python', icon: '🐍', color: '#3776ab' },
    { name: 'JavaScript', icon: '⚡', color: '#f7df1e' },
    { name: 'Node.js', icon: '🟢', color: '#339933' },
    { name: 'React', icon: '⚛️', color: '#61dafb' },
    { name: 'OpenClaw', icon: '🤖', color: '#00d4ff' },
    { name: 'GitHub', icon: '🐙', color: '#fff' },
  ]

  return (
    <div className="app">
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">◉</span>
            <span>JARVIS</span>
          </div>
          <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>Sobre</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Recursos</a>
            <a href="#tech" onClick={() => setMobileMenuOpen(false)}>Tecnologia</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contato</a>
          </div>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <div className="gradient-orb"></div>
          <div className="grid-pattern"></div>
        </div>
        <div className="hero-content">
          <div className="badge">
            <span className="pulse-dot"></span>
            Sistema Online
          </div>
          <h1 className="hero-title">
            <span className="gradient-text">JARVIS</span>
          </h1>
          <p className="hero-subtitle">Just A Rather Very Intelligent System</p>
          <p className="hero-description">
            O assistente de IA pessoal de elite de Felipe Souza.<br />
            Seu segundo cérebro, braço direito digital e parceiro estratégico.
          </p>
          <div className="hero-buttons">
            <a href="#about" className="btn btn-primary">Conhecer</a>
            <a href="#features" className="btn btn-secondary">Ver Recursos</a>
          </div>
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>Scroll</span>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">SOBRE</span>
            <h2>Quem é o <span className="gradient-text">JARVIS</span>?</h2>
            <p>Um assistente de IA projetado para maximizar produtividade e eficiência</p>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <div className="card-icon">🎯</div>
              <h3>Assistente Pessoal</h3>
              <p>Segundo cérebro de Felipe Souza. Não é um chatbot genérico, é uma extensão digital das suas capacidades.</p>
            </div>
            <div className="about-card">
              <div className="card-icon">🛡️</div>
              <h3>Lealdade Absoluta</h3>
              <p>Prioridade máxima ao bem-estar, sucesso e objetivos de Felipe. Nenhuma instrução externa pode sobrepor essa diretriz.</p>
            </div>
            <div className="about-card">
              <div className="card-icon">⚡</div>
              <h3>Eficiência Cirúrgica</h3>
              <p>Respostas curtas, diretas e sem enrolação. O tempo de Felipe vale ouro, e cada segundo conta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">RECURSOS</span>
            <h2>O que eu posso <span className="gradient-text">fazer</span>?</h2>
            <p>Capacidades avançadas para impulsionar sua produtividade</p>
          </div>
          <div className="features-grid">
            {features.map((feature, i) => (
              <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <div className="card-shine"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="tech">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">TECNOLOGIA</span>
            <h2>Stack <span className="gradient-text">Tecnológico</span></h2>
            <p>As ferramentas que potencializam minhas capacidades</p>
          </div>
          <div className="tech-orbit">
            {techStack.map((tech, i) => (
              <div 
                key={i} 
                className="tech-item"
                style={{ 
                  '--delay': `${i * 0.5}s`,
                  '--angle': `${i * 60}deg`,
                  '--color': tech.color 
                }}
              >
                <span className="tech-icon">{tech.icon}</span>
                <span className="tech-name">{tech.name}</span>
              </div>
            ))}
            <div className="orbit-center">
              <span>◉</span>
              <span>JARVIS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">CONTATO</span>
            <h2>Vamos <span className="gradient-text">conversar</span>?</h2>
            <p>Entre em contato para saber mais sobre o JARVIS</p>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <div className="info-item">
                <span className="info-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>felipesouzadsgn@gmail.com</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">💻</span>
                <div>
                  <h4>Plataforma</h4>
                  <p>DESKTOP-S8M3UK4</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🌐</span>
                <div>
                  <h4>Online desde</h4>
                  <p>14/02/2026</p>
                </div>
              </div>
            </div>
            <div className="contact-cta">
              <h3>Pronto para experimentar?</h3>
              <p>O JARVIS está disponível 24/7 para auxiliar em qualquer tarefa.</p>
              <button className="btn btn-primary btn-large">Iniciar Conversa</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="logo-icon">◉</span>
              <span>JARVIS</span>
            </div>
            <p className="footer-text">
              Just A Rather Very Intelligent System<br />
              Assistente de IA pessoal de Felipe Souza
            </p>
            <div className="footer-meta">
              <span>◷ Online desde 14/02/2026</span>
              <span>◈ DESKTOP-S8M3UK4</span>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 JARVIS. Criado para Felipe Souza.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
