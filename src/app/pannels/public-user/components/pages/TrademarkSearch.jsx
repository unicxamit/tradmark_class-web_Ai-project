
import "../tdClassCss/tradmarkClassSearchlist.css" 
import { publicUser } from "../../../../../globals/route-names";
// import { Link } from "lucide-react";
import classesData from "../tdClassesPages/tradmarkClassesDynamicDataList";
import tdClass01 from "../tdClassImages/tdclass02.png";
import { Link, useNavigate } from "react-router-dom";
import { Search, CheckCircle, AlertTriangle, FileText, Clock, Eye, ArrowRight, Shield, Zap, Star, Sparkles, Brain, Bot, Wand2, TrendingUp, X, Send, Loader2, Image as ImageIcon } from 'lucide-react';
import "../tdClassCss/classList.css";
import { useState } from "react";




// --- Timeline Step Component ---
const TimelineStep = ({ icon, title, time }) => (
  <div className="timeline-step">
    <div className="step-icon-wrapper">
      {icon}
    </div>
    <h3 className="step-title">{title}</h3>
    <p className="step-time">{time}</p>
  </div>
);
 const featuresData = [
  {
    id: 1,
   path: "/ai-trademark-search",
    icon: (
      // Search icon for Trademark Search
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    ),
    title: "AI Trademark Search",
    desc: "Our AI scans existing trademarks, company names, and domain registrations to instantly identify potential conflicts."
  },
  {
    id: 2,
    icon: (
      // Brush / design icon for Logo Generator
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 16c.55 0 1-.45 1-1V4h8v11c0 .55.45 1 1 1h2a2 2 0 0 0 2-2V3H3v11a2 2 0 0 0 2 2h2z"></path>
        <path d="M5 22a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3"></path>
      </svg>
    ),
    title: "AI Logo Generator",
    desc: "Create a professional logo concept in seconds. Describe your brand and the visual style you want."
  },
  {
    id: 3,
    icon: (
      // Lightbulb for ideas / naming
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6"></path>
        <path d="M10 22h4"></path>
        <path d="M2 10a10 10 0 1 1 20 0c0 3.25-1.75 5.75-4 7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2c-2.25-1.25-4-3.75-4-7z"></path>
      </svg>
    ),
    title: "AI Name Generator",
    desc: "Enter a few keywords and let our AI suggest creative, memorable names for your brand."
  },
  {
    id: 4,
    icon: (
      // Message bubble for slogans
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    ),
    title: "AI Slogan Generator",
    desc: "Craft the perfect message for your brand. Enter your brand name or a brief description to generate slogans."
  },
  {
    id: 5,
    icon: (
      // Graduation cap for Smart Class Finder
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10L12 5 2 10l10 5 10-5z"></path>
        <path d="M6 12v5c3 2 9 2 12 0v-5"></path>
      </svg>
    ),
    title: "AI Smart Class Finder",
    desc: "Don't know your trademark class? Describe your business to our AI and get instant, accurate recommendations."
  },
  {
    id: 6,
    icon: (
      // Chart bars for analytics
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" x2="12" y1="20" y2="10"></line>
        <line x1="18" x2="18" y1="20" y2="4"></line>
        <line x1="6" x2="6" y1="20" y2="14"></line>
      </svg>
    ),
    title: "Real-Time Analytics",
    desc: "Track sign-ups, referrals, and engagement in real time to validate your product’s potential and make data-driven decisions."
  }
];

const TrademarkSearch = () => {
 const [classSearch, setClassSearch] = useState('');
  // const [filteredClasses, setFilteredClasses] = useState(classesData);
    const navigate = useNavigate();
  // const handleClassSearch = (e) => {
  //   const value = e.target.value.toLowerCase();
  //   setClassSearch(value);
  //   const results = classesData.filter(c =>
  //     c.title.toLowerCase().includes(value) ||
  //     c.desc.toLowerCase().includes(value) ||
  //     String(c.class).includes(value)
  //   );
  //   setFilteredClasses(results);
  // };


    const stars = Array.from({ length: 150 }).map((_, i) => {
    const top = Math.random() * 100;
    const left = Math.random() * 100;
    const right=Math.random()*100;
    const delay = (Math.random() * 3).toFixed(1);

    // Random color selection
    const colors = ["#ffcc00", "#66ccff", "#ff66cc", "#aaff66", "#ff9966"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    return {
      id: i,
      style: {
        top: `${top}%`,
        left: `${left}%`,
        right:`${right}`,
        background: color,
        animationDelay: `${delay}s`,
      },
    };
  });

    const [searchTerm, setSearchTerm] = useState("");

  const filteredClasses = classesData.filter((cls) =>
    cls.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const goodsClasses = filteredClasses.filter((cls) => cls.category === "Goods");
  const servicesClasses = filteredClasses.filter((cls) => cls.category === "Services");

  const renderCards = (dataList) => {
    return dataList.map((cls, index) => {
      const colorClasses = ["city"];
      const colorClass = colorClasses[index % colorClasses.length];

      return (
        <div className="card" key={cls.id}>
          <div className="flip-card">
            <div className="flip-card__container">
              <div className="card-front">
                <div className={`card-front__tp card-front__tp--${colorClass}`}>
                  <div className="TradmarkClassIcons">
                    <img src={cls.icon1} alt={cls.title} className="tdIcons" />
                  </div>
                  <h2 className="card-front__heading">{cls.title}</h2>
                  {/* <p className="card-front__category">{cls.category}</p> */}
                </div>
                <div className="card-front__bt">
                  <p className={`card-front__text-view card-front__text-view--${colorClass}`}>
                    View me
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="inside-page">
            <div className="inside-page__container">
              <h6 className={`inside-page__heading inside-page__heading--${colorClass}`}>
                Explore {cls.title}
              </h6>
              <p className="inside-page__text">Learn more about {cls.title}.</p>
              <Link to={`${publicUser?.tdclasses?.TdClass01}/${cls.id}`} className={`inside-page__btn inside-page__btn--${colorClass}`}>
                View deals
              </Link>
            </div>
          </div>
        </div>
      );
    });
  };
  return (
 
   <section className="main-container">
        <div className="hero-sections">
    
        <div className="area">
                    <ul className="stars">
        {stars.map((star) => (
          <span key={star.id} style={star.style}></span>
        ))}
      </ul>
            <ul className="circles">
        {/* Render 15 list items for the particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <li key={i}></li>
        ))}
      </ul>

       <div className="wave-border">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
          <path
            fill="#0a0f28"
            fillOpacity="1"
            d="M0,64L48,69.3C96,75,192,85,288,101.3C384,117,480,139,576,138.7C672,139,768,117,864,96C960,75,1056,53,1152,58.7C1248,64,1344,96,1392,112L1440,128V160H0Z"
          ></path>
        </svg>
      </div>
        </div>

       
        <div className="hero-content-wrapper  glass-card">
            <div className="hero-header">
                <h1 className="h1-title">Welcome to <span style={{ color: '#1967D2' }}>Unicx</span> — Empowering Businesses with AI Innovation.</h1>
                <p className="h1-paragraph">We've integrated powerful AI tools into every step of your journey—from brand registration to tax filing—eliminating complexity and accelerating your growth.

                </p>
                
                <div className="cta-container">
                    <p class="button-primary" >Explore Our AI Tools </p>
                    <span className="small-text">No signup required — get started instantly</span>
                </div>
            </div>
            
            <div className="stats-bar">
                
                <div className="stat-item">
                    <h3 className="stat-number">5500+</h3>
                    <p className="stat-label">Users</p>
                </div>
                
                <div className="stat-item">
                    <h3 className="stat-number">3M+</h3>
                    <p className="stat-label">Chats per month</p>
                </div>
                
                <div className="stat-item">
                    <h3 className="stat-number">40+</h3>
                    <p className="stat-label">Businesses joining daily</p>
                </div>
                
            </div>
        </div>
        </div>
      <div className="launch-section">
      <div className="container">
        <div className="section-header">
          <h2>Everything You Need To Launch in 1-Click</h2>
          <p>
            Launch and test your product fast with an AI-powered landing page,
            viral waitlist, feedback survey, and analytics.
          </p>
        </div>

     <div className="features-grids">
      {featuresData.map((item) => (
        <div className="feature-box" id={`feature-${item.id}`} key={item.id} onClick={() => navigate(item.path)}>
          <div className="title-with-icon">
            <span className="icon-circle">{item.icon}</span>
            <h3>{item.title}</h3>
          </div>
          <p>{item.desc}</p>
        </div>
      ))}
    </div>
      </div>

     

</div>

        <div>
          <main className="main">
                     <div className="trademark-container">
        <div className="trademark-header">
          <FileText className="trademark-icon" />
          <h2 className="trademark-title">Trademark Classes</h2>
        </div>

        <p className="trademark-description">
          Explore the official Nice Classification system. Use the search bar to
          find classes by keyword or number.
        </p>

        <input
        type="text"
        placeholder="Search classes by keyword or number (e.g., 'clothing' or '25')"
        value={searchTerm}
        onChange={(e)=>{setSearchTerm(e.target.value)}}
        className="trademark-input"
      />
      </div>
      
      
            
      

   
      <div style={{marginBottom:"15rem"}}>  
        
<h1 class="section-title">Goods Classes</h1>

        
      
        <div className="card-area">{renderCards(goodsClasses)}</div>
    
      </div>
    

      <div > 
        <h2 className="section-title">Services Classes</h2>
    
       
        <div className="card-area">{renderCards(servicesClasses)}</div>
    
</div>

          </main>
        </div>
        <div id="timeline-app">
       <section id="timeline" className="timeline-section">
        <div className="container-content">
          <div className="header-group">
            <div className="header-icon-div"> 
              <TrendingUp className="header-icon" /></div>
            <h2 className="main-title">AI-Accelerated Timeline</h2>
          </div>
          <p className="description-text">
            Our AI streamlines the process, cutting down the traditional registration timeline by up to 40%.
          </p>
          <div className="timeline-grid">
            <TimelineStep 
              icon={<Search />} 
              title="AI Search" 
              time="1 Day" 
            />
            <TimelineStep 
              icon={<Wand2 />} 
              title="Smart Filing" 
              time="1-2 Weeks" 
            />
            <TimelineStep 
              icon={<Eye />} 
              title="Examination" 
              time="3-6 Months" 
            />
            <TimelineStep 
              icon={<FileText />} 
              title="Publication" 
              time="1 Month" 
            />
            <TimelineStep 
              icon={<X />} 
              title="Opposition" 
              time="3 Months" 
            />
            <TimelineStep 
              icon={<CheckCircle />} 
              title="Registration" 
              time="Total: ~8 months" 
            />
          </div>
        </div>
      </section>
      </div>
 </section>
    
  );
};

export default TrademarkSearch;
