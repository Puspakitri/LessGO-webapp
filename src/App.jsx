import "./App.css";
import { useEffect, useState } from "react";
import { FaRegUser } from "react-icons/fa";
import { 
  FaFacebookF, 
  FaInstagram, 
  FaYoutube 
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";


export default function App() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>

    {/* ===== NAVBAR ===== */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        {/* LEFT: LOGO */}
        <div className="nav-left">
          <span className="brand-less">Less</span>
          <span className="brand-go">GO</span>
        </div>

        {/* CENTER: MENU */}
        <ul className="nav-center">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">Activities</a></li>
          <li><a href="#challenge">Challenge</a></li>
          <li><a href="#article">Article</a></li>
          <li><a href="#">Dashboard</a></li>
        </ul>

        {/* RIGHT */}
        <div className="nav-right">
          <a href="#subs">
          <button className="contact-btn">Contact Us</button>
          </a>
          <div className="user-icon">
            <FaRegUser />
          </div>
        </div>
      </nav>

      <section id="home" class="hero">
        <div class="bg-left"></div>
        <div class="bg-right"></div>

      <div class="hero-content">

        <div class="hero-left">
        <div class="hero-strip">
        <h1 class="hero-less">Less</h1>
      </div>

      <button className="hero-cta">
        <a href="#about">Learn More...</a>
        <span>›</span>
      </button>

      <div className="hero-stats">
        <div className="stat-card">
          <p>Trusted By</p>
          <h3>1,900</h3>
          <span>Less Waste, More Future</span>
        </div>

        <div className="stat-card">
          <p>Rated</p>
          <h3>4,9 ★</h3>
          <span>Less Waste, More Future</span>
        </div>
      </div>
    </div>

    <div className="hero-right">
      <h1 className="hero-go">GO</h1>
      <p className="hero-desc">
        Captures the spirit of a world that’s moving forward with intention.
        In an era shaped by digital innovation, we're learning to create more
        by consuming less — using technology not just for speed,
        but for sustainability.
      </p>
    </div>
  </div>

</section>

      {/* ========== CHALLENGE / HERO SECTION ========== */}
      <section id="about"
        className="challenge"
        style={{ backgroundImage: "url(/bgCards.png)" }}
      >
        <h1 className="title-card">What Do We Do?</h1>

        {/* FEATURE CARDS */}
        <main className="cards-wrap" aria-label="Feature cards">

          {/* CARD IDEA */}
          <article className="feature-card idea">
            <img className="feature-icon" src="/iconIdea.png" alt="" />
            <h3>Idea & Innovation</h3>
            <p>Bringing fresh, creative solutions that inspire positive change for
          the environment and our community.</p>
          </article>

          {/* CARD RECYCLE */}
          <article className="feature-card recycling">
            <img className="feature-icon" src="/iconRecycle.png" alt="" />
            <h3>Recycling & Reuse</h3>
            <p>Promoting smart ways to reduce waste by giving materials a second life through responsible recycling.</p>
          </article>

          {/* CARD ECO */}
          <article className="feature-card eco">
            <img className="feature-icon" src="/iconEco.png" alt="" />
            <h3>Eco Awareness</h3>
            <p>Encouraging people to understand, care, and take action toward protecting the environment every day.</p>
          </article>

          {/* CARD SUPPORT */}
          <article className="feature-card support">
            <img className="feature-icon" src="/iconSustain.png" alt="" />
            <h3>Sustainable Support</h3>
            <p>Providing guidance and initiatives that help communities grow while staying eco-friendly and balanced.</p>
          </article>
        </main>

        {/* IMPACT SECTON START */}
        <section className="impact-section">
            <div className="impact-item">
        <img
          src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
          alt="Participants"
          className="impact-img"
        />
            <h3>120+</h3>
            <p>Participants</p>
            </div>

            <div className="impact-item">
         <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt="Waste Reduced"
          className="impact-img"
        />
            <h3>500kg</h3>
            <p>Waste Reduced</p>
            </div>

            <div className="impact-item">
          <img
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e"
            alt="Trees Supported"
            className="impact-img"
          />
            <h3>1.200</h3>
            <p>Trees Supported</p>
          </div>
        </section>

        </section>

        <section id="challenge" className="challenge-page"
        style={{ backgroundImage: "url(/bgCards.png)" }}>
        {/* MINI CHALLENGE */}
        <h1 className="title-challenge typing-mask">Less Carbon Challenge<span className="typing-cursor">|</span></h1>
        <h3 className="challenge-quote">Less Carbon, Better Future. Through everyday choices like reducing plastic use, saving water and energy, and choosing greener transportation, we can protect nature and reduce environmental damage. These small actions, when done consistently, help preserve natural resources, lower pollution, and build a more sustainable future for our planet and the generations to come.</h3>

        {/* IMAGE CARD CHALLENGE START */}
        <div className="image-section">

        {/* IMAGE CARD CHALLENGE 1 */}
          <div className="image-challenge-card">
            <img src="/noPlastic.jpg" alt=""/>
          </div>

        {/* IMAGE CARD CHALLENGE 2 */}
        <div className="image-challenge-card">
          <img src="/saveWater.jpg" alt="" />
        </div>

        {/* IMAGE CARD CHALLENGE 3 */}
        <div className="image-challenge-card">
          <img src="/saveEnergy.jpg" alt="" />
        </div>

        {/* IMAGE CARD CHALLENGE 4 */}
        <div className="image-challenge-card">
          <img src="/greenTransport.jpg" alt="" />
        </div>
        </div>

        
        <div className="challenge-card">
          <ChallengeItem emoji="🌱" title="No Plastic Month" desc="Avoid single-use plastics." />
          <ChallengeItem emoji="💧" title="Save Water" desc="Use water wisely." />
          <ChallengeItem emoji="⚡" title="Save Energy" desc="Reduce electricity use." />
          <ChallengeItem emoji="🚲" title="Green Transport" desc="Lower carbon emissions." />
        </div>
        </section>

      {/* ========== ARTICLE SECTION ========== */}
      <section id="article" className="article-container">
        <div className="content">
          <div className="grid">

            {/* ARTICLE 1 */}
            <article className="article-card">
              <img src="/IMG1.jpeg" alt="" />
              <div className="overlay">
                <span className="date">August 18, 2025</span>
                <h3>
                  Driving the future of FMCG: through digital innovation and circular economy...
                </h3>
                <a href="https://etedge-insights.com/sdgs-and-esg/sustainability/driving-the-future-of-fmcg-how-digital-innovation-and-circular-economy-models-power-sustainable-net-zero-operations/">See More →</a>
              </div>
            </article>

            {/* ARTICLE 2 */}
            <article className="article-card">
              <img src="/IMG2.jpeg" alt="" />
              <div className="overlay">
                <span className="date">Fri, 9th May 2025</span>
                <h3>
                  Innovation forges a secure & sustainable technology future...
                </h3>
                <a href="https://itbrief.com.au/story/innovation-forges-a-secure-sustainable-technology-future">See More →</a>
              </div>
            </article>

            {/* ARTICLE 3 */}
            <article className="article-card">
              <img src="/IMG3.jpeg" alt="" />
              <div className="overlay">
                <span className="date">October 27, 2025</span>
                <h3>
                  InnTech Summit to shape Africa’s innovation, technology future...
                </h3>
                <a href="https://thenationonlineng.net/inntech-summit-to-shape-africas-innovation-technology-future/">See More →</a>
              </div>
            </article>

            {/* ARTICLE 4 */}
            <article className="article-card">
              <img src="/IMG4.jpeg" alt="" />
              <div className="overlay">
                <span className="date">October 06, 2024</span>
                <h3>
                  Youth Forum explores the future of the heritage sector, digital transformation and sustainability...
                </h3>
                <a href="https://www.europanostra.org/youth-forum-explores-the-future-of-the-heritage-sector-digital-transformation-and-sustainability/">See More →</a>
              </div>
            </article>

            {/* ARTICLE 5 */}
            <article className="article-card">
              <img src="/IMG5.jpeg" alt="" />
              <div className="overlay">
                <span className="date">June 5, 2025</span>
                <h3>
                  ZTE Releases Sustainability Report 2024: Empowering a Sustainable Future through Digital Intelligence...
                </h3>
                <a href="ZTE Releases Sustainability Report 2024: Empowering a Sustainable Future through Digital Intelligence">See More →</a>
              </div>
            </article>

            {/* ARTICLE 6 */}
            <article className="article-card">
              <img src="/IMG6.jpeg" alt="" />
              <div className="overlay">
                <span className="date">April 13, 2023</span>
                <h3>
                  Sustainability meets innovation: How technology is shaping the future of business...
                </h3>
                <a href="Sustainability meets innovation: How technology is shaping the future of business">See More →</a>
              </div>
            </article>

          </div>
        </div>

{/* SIDEBAR */}
      <aside className="sidebar">
        <h3>Category</h3>

        <div className="category">
          <button>
            Article <span>›</span>
          </button>
          <button>
            News <span>›</span>
          </button>
        </div>

        <h3>Popular</h3>

        <div className="popular-list">
          <div className="article-card small">
            <img src="/IMG7.jpeg" alt="" />
            <div className="overlay">
              <span className="date">October 06, 2024</span>
              <h4><a href="https://www.europanostra.org/youth-forum-explores-the-future-of-the-heritage-sector-digital-transformation-and-sustainability/">Youth Forum explores the future of the heritage sector, digital
                transformation and sustainability</a>
              </h4>
            </div>
          </div>

          <div className="article-card small">
            <img src="/IMG8.jpeg" alt="" />
            <div className="overlay">
              <span className="date">April 13, 2023</span>
              <h4><a href="Sustainability meets innovation: How technology is shaping the future of business">Sustainability meets innovation: How technology is shaping the future of business</a>
              </h4>
            </div>
          </div>
        </div>
      </aside>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-inner">

          {/* LOGO */}
          <h1 className="logo">
            <span className="less">Less</span>
            <span className="g">G</span><span className="o">o</span>
          </h1>

          <div className="divider"></div>

          {/* CONTENT */}
          <div className="footer-content">

            {/* LEFT */}
            <p className="footer-desc">
              LessGO is a digital innovation initiative designed to accelerate
              sustainable development. Through intelligent technology and
              data-driven solutions, LessGO supports communities and organizations
              in minimizing environmental impact, optimizing resources, and
              building a resilient future.
            </p>

            {/* RIGHT */}
            <div className="footer-right">
              <h4>Get In Touch!</h4>

              <form id="subs" className="subscribe">
                <input type="email" placeholder="Enter your email" />
                <button type="button">Subscribe</button>
              </form>

              <div className="footer-links">
                <a href="#">HELP</a>
                <a href="#">FaQ</a>
                <a href="#">Help Center</a>
                <a href="#">Support</a>
              </div>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="social">
            <a href="https://www.facebook.com/" className="social-icon facebook">
              <FaFacebookF />
            </a>

            <a href="https://www.instagram.com/" className="social-icon instagram">
              <FaInstagram />
            </a>

            <a href="https://www.youtube.com/" className="social-icon youtube">
              <FaYoutube />
            </a>

            <a href="https://mail.google.com  " className="social-icon email">
              <MdEmail />
            </a>
          </div>

          {/* LEGAL */}
          <div className="legal">
            <a href="#">Terms & Conditions</a>
            <span>|</span>
            <a href="#">Privacy Policy</a>
            <span>|</span>
            <a href="#">Disclosures</a>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="copyright">
          Text and images 2025. All Rights Reserved
        </div>
      </footer>
    </>
  );
}

/* ===== COMPONENTS ===== */

function FeatureCard({ title, text, iconPath }) {
  return (
    <article className="card">
      <div className="icon">
        <svg viewBox="0 0 24 24">
          <path d={iconPath} />
        </svg>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function ChallengeItem({ emoji, title, desc }) {
  return (
    <div className="challenge-item">
      <span>{emoji}</span>
      <h4>{title}</h4>
      <p>{desc}</p>
    </div>
  );
}

function ArticleCard({ img, date }) {
  return (
    <article className="article-card">
      <img src={img} alt="" />
      <div className="overlay">
        <span className="date">{date}</span>
        <h3>Article title goes here</h3>
        <a href="#">See more →</a>
      </div>
    </article>
    
  );
}
