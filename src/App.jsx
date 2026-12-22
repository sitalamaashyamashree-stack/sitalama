import { useEffect, useRef, useState } from 'react';

const razorpayKey = 'rzp_live_RyvBMwV4crOZwu';
const workerAPI = 'https://trust.sitalamaashyamashree.workers.dev/';
const DEBU_WHATSAPP_NUMBER = '919123340886';

const heroSlides = [
  { desktop: 'totest.png', mobile: 'heromo.png', link: '#' },
  { desktop: 'Hero Banner Slide 2.png', mobile: 'Mobile Hero Banner Slide 2.png', link: 'Old Garments Distribution.html' },
  { desktop: 'Hero Banner Slide 3.png', mobile: 'Mobile Hero Banner Slide 3.png', link: 'Free Food Distribution.html' }
];

const initiatives = [
  { title: 'Eye Check-up Camp', href: 'Eye Check-up Camp.html', img: 'card01.jpeg', icon: 'https://img.icons8.com/ios-filled/100/133b26/visible--v1.png' },
  { title: 'Books Distribution', href: 'Books Distribution.html', img: 'Books Distribution.png', icon: 'https://img.icons8.com/ios-filled/100/133b26/books.png' },
  { title: 'Child Education', href: 'Child Education.html', img: 'card03.jpeg', icon: 'https://img.icons8.com/ios-filled/100/133b26/graduation-cap.png' },
  { title: 'Women Empowerment', href: 'Women Empowerment.html', img: 'card04.jpeg', icon: 'https://img.icons8.com/ios-filled/100/133b26/female.png' },
  { title: 'Health Check-up Camp', href: 'Health Check-up Camp.html', img: 'card05.jpeg', icon: 'https://img.icons8.com/ios-filled/100/133b26/stethoscope.png' },
  { title: 'Free Medicine Distribution', href: 'Free Medicine Distribution.html', img: 'Free Medicine Distribution.jpeg', icon: 'https://img.icons8.com/ios-filled/100/133b26/pill.png' },
  { title: 'Free Food Distribution', href: 'Free Food Distribution.html', img: 'Free Food Distribution.jpg', icon: 'https://img.icons8.com/ios-filled/100/133b26/soup-plate.png' },
  { title: 'Tree Plantation', href: 'Tree Plantation.html', img: 'Tree Plantation.jpeg', icon: 'https://img.icons8.com/ios-filled/100/133b26/deciduous-tree.png' },
  { title: 'Talent Hunt Scholarship', href: 'Talent Hunt Scholarship.html', img: 'card09.jpeg', icon: 'https://img.icons8.com/ios-filled/100/133b26/trophy.png' },
  { title: 'Old Garments Distribution', href: 'Old Garments Distribution.html', img: 'Old Garments Distribution.png', icon: 'https://img.icons8.com/ios-filled/100/133b26/t-shirt.png' }
];

const amountOptions = [
  { amount: 101, note: '₹101 helps serve warm, nutritious meals through Shitala Canteen!' },
  { amount: 251, note: '₹251 provides essential notebooks and study kits for a student!' },
  { amount: 501, note: '₹501 supports basic health check-ups and medicines for families!' },
  { amount: 1001, note: '₹1,001 helps provide white canes & braille tools under Antardrishti!' },
  { amount: 2501, note: '₹2,501 sponsors skill training & safety kits under Women Empowerment!' }
];

const teamMembers = [
  { name: 'Shambhu Chakraborty', role: 'Founder & Treasurer', img: 'Shambhu Chakraborty.png', desc: 'Guides the Trust and oversees financial management and accountability.', modalDesc: 'Leading our mission with dedication and grassroots commitment across West Bengal.' },
  { name: 'Lipika Chakraborty', role: 'President', img: 'masi.png', desc: "Leads organisational activities and drives the Trust's social mission.", modalDesc: 'Coordinating our initiatives, outreach drives, and community welfare operations.' },
  { name: 'Satyajit Nandy', role: 'Secretary', img: 'Satyajit Nandy.png', desc: 'Manages administration, documentation, communication, and organisational coordination.', modalDesc: 'Ensuring responsible financial management, transparency, and 80G compliance.' },
  { name: 'Suita Nandy', role: 'Executive Member', img: 'munai didi.png', desc: 'Supports team coordination and implementation of social initiatives.', modalDesc: 'Supporting our social initiatives and women empowerment campaigns.' },
  { name: 'Debayan Mukhopadhyay', role: 'Software Engineer', img: 'meprofe.png', desc: 'Powering our digital platform & web solutions.', modalDesc: 'Architecting and maintaining our digital platform, online donation workflows, and technical outreach.' },
  { name: 'Romita Chakraborty', role: 'Digital Marketing', img: 'butu.png', desc: 'Leads digital outreach, social media, and online awareness campaigns.', modalDesc: 'Strengthening community engagement, field coordination, and social welfare drives.' },
  { name: 'Sourav Mondal', role: 'Project Coordinator', img: 'Sourav Mondal.png', desc: 'Supports project planning and coordinates community-level activities.', modalDesc: 'Ensuring responsible financial management, transparency, and 80G compliance.' }
];

const testimonials = [
  { name: 'Mr. Abhimanyu Das', location: 'Howrah, West Bengal', img: 'Abhimanyu Das.png', text: 'Supporting Shyamashree Shitala Maa Charitable Trust has given me immense satisfaction. Their work truly makes a difference.' },
  { name: 'Mrs. Shiuli Dirghangi', location: 'Howrah, West Bengal', img: 'Shiuli Dirghangi.jpg', text: 'I am proud to support this noble Trust. Their dedication towards society is truly commendable.' },
  { name: 'Mr. Samarendra Mukhopadhyay', location: 'Howrah, West Bengal', img: 'Samarendra Mukhopadhyay.jpg', text: 'A heartfelt thanks to the entire team for their selfless service. My small contribution brings big smiles.' },
  { name: 'Mr. Partha Mondal', location: 'Howrah, West Bengal', img: 'Partha Mondal.png', text: 'It is truly inspiring to see how SSMC Trust turns contributions into meaningful support for those in need. I am happy to be a part of this journey of kindness and change.' }
];

const impactItems = [
  { target: 15, prefix: '', suffix: '+', label: 'Initiative Successfully Completed', icon: 'https://img.icons8.com/ios-filled/100/133b26/checked-checkbox.png' },
  { target: 2, prefix: 'Rs ', suffix: ' Lacs+', label: 'Fund Utilized', icon: 'https://img.icons8.com/ios-filled/100/133b26/rupee.png' },
  { target: 3000, prefix: '', suffix: '+', label: 'Beneficiary Interactions', icon: 'https://img.icons8.com/ios-filled/100/133b26/conference-call.png' },
  { target: 2000, prefix: '', suffix: '+', label: 'Garments Distributed', icon: 'https://img.icons8.com/ios-filled/100/133b26/t-shirt.png' },
  { target: 200, prefix: '', suffix: '+', label: 'Books Distributed', icon: 'https://img.icons8.com/ios-filled/100/133b26/books.png' },
  { target: 500, prefix: '', suffix: '+', label: 'Meals Distributed', icon: 'https://img.icons8.com/ios-filled/100/133b26/soup-plate.png' },
  { target: 300, prefix: '', suffix: '+', label: 'Eye & Health Check-up Beneficiaries', icon: 'https://img.icons8.com/ios-filled/100/133b26/stethoscope.png' },
  { target: 200, prefix: '', suffix: '+', label: 'Trees Planted', icon: 'https://img.icons8.com/ios-filled/100/133b26/deciduous-tree.png' },
  { target: 2, prefix: '', suffix: '+', label: 'Active Initiatives', icon: 'https://img.icons8.com/ios-filled/100/133b26/trust.png' },
  { target: 8, prefix: '', suffix: '+', label: 'Upcoming Initiatives', icon: 'https://img.icons8.com/ios-filled/100/133b26/planner.png' }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(501);
  const [impactNote, setImpactNote] = useState(amountOptions[2].note);
  const [learnMoreOpen, setLearnMoreOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('tab-legal');
  const [lightboxMember, setLightboxMember] = useState(null);
  const [teamIdx, setTeamIdx] = useState(0);
  const [testiIdx, setTestiIdx] = useState(0);
  const [impactCounts, setImpactCounts] = useState(impactItems.map(() => 0));
  const [countersStarted, setCountersStarted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    pan: '',
    amount: ''
  });

  const [debuOpen, setDebuOpen] = useState(false);
  const [debuUser, setDebuUser] = useState(null);
  const [debuUserForm, setDebuUserForm] = useState({ name: '', mobile: '' });
  const [debuMessages, setDebuMessages] = useState([]);
  const [debuInput, setDebuInput] = useState('');
  const [debuLang, setDebuLang] = useState('bn-IN');
  const [debuVoiceEnabled, setDebuVoiceEnabled] = useState(true);
  const debuEndRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.id === 'impact' && !countersStarted) {
              setCountersStarted(true);
            }
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, [countersStarted]);

  useEffect(() => {
    if (!countersStarted) return;
    const duration = 1800;
    const startTime = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setImpactCounts(impactItems.map((item) => Math.floor(easeOut * item.target)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [countersStarted]);

  useEffect(() => {
    if (debuEndRef.current) {
      debuEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [debuMessages]);

  const openDonateModal = (prefillAmount) => {
    setFormData((prev) => ({ ...prev, amount: prefillAmount ? String(prefillAmount) : prev.amount }));
    setModalOpen(true);
  };

  const closeDonateModal = () => {
    setModalOpen(false);
    setFormData({ name: '', mobile: '', email: '', address: '', pan: '', amount: '' });
  };

  const handleDonationSubmit = (e) => {
    e.preventDefault();
    const donation = { ...formData };
    const options = {
      key: razorpayKey,
      amount: Number(donation.amount) * 100,
      currency: 'INR',
      name: 'Shyamashree Shitala Maa Charitable Trust',
      description: 'Donation',
      handler: function (response) {
        donation.paymentId = response.razorpay_payment_id;
        fetch(workerAPI, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(donation)
        }).catch(() => {});
        alert('Thank You for Your Generous Donation! Your donation receipt will be sent to you within 24 hours. Contact: 9123340886');
        closeDonateModal();
      }
    };
    if (window.Razorpay) {
      new window.Razorpay(options).open();
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our updates!');
    e.target.reset();
  };

  const moveTeam = (step) => {
    setTeamIdx((prev) => {
      const next = prev + step;
      if (next >= teamMembers.length) return 0;
      if (next < 0) return teamMembers.length - 1;
      return next;
    });
  };

  const moveTesti = (step) => {
    setTestiIdx((prev) => {
      const next = prev + step;
      if (next >= testimonials.length) return 0;
      if (next < 0) return testimonials.length - 1;
      return next;
    });
  };

  const openDebuWhatsApp = (queryText) => {
    const namePart = debuUser?.name ? `Name: ${debuUser.name}\n` : '';
    const mobilePart = debuUser?.mobile ? `Mobile: ${debuUser.mobile}\n` : '';
    const msg = encodeURIComponent(`Namaskar Shyamashree Shitala Maa Charitable Trust!\n${namePart}${mobilePart}Query: ${queryText || ''}`);
    window.open(`https://wa.me/${DEBU_WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener');
  };

  const startDebuChat = (e) => {
    e.preventDefault();
    if (!debuUserForm.name.trim() || !debuUserForm.mobile.trim()) return;
    setDebuUser({ name: debuUserForm.name.trim(), mobile: debuUserForm.mobile.trim() });
    setDebuMessages([
      {
        sender: 'bot',
        text: `নমস্কার ${debuUserForm.name.trim()}! আমি দেবু (Debu)—শ্যামাশ্রী শীতলা মা চ্যারিটেবল ট্রাস্টের গাইড। আমাদের ট্রাস্ট, ফাউন্ডার, প্রেসিডেন্ট, প্রজেক্টস, সার্টিফিকেট বা ডোনেশন—যেকোনো প্রশ্ন জিজ্ঞেস করতে পারো!`
      }
    ]);
  };

  const processDebuQuery = (rawText) => {
    if (!rawText.trim()) return;
    const q = rawText.toLowerCase();
    setDebuMessages((prev) => [...prev, { sender: 'user', text: rawText }]);

    let botReply = {
      sender: 'bot',
      text: 'এই তথ্যটি বর্তমানে এই পেজে উপলব্ধ নেই। সরাসরি আমাদের টিমের সাথে কথা বলার জন্য WhatsApp-এ কানেক্ট করে দিচ্ছি!',
      actionLabel: '💬 Connect on WhatsApp →',
      action: () => openDebuWhatsApp(rawText)
    };

    if (q.includes('founder') || q.includes('shambhu') || q.includes('ফাউন্ডার')) {
      botReply = {
        sender: 'bot',
        text: 'আমাদের ট্রাস্টের প্রতিষ্ঠাতা হলেন মিস্টার শম্ভু চক্রবর্তী (Mr. Shambhu Chakraborty)।',
        actionLabel: 'ফাউন্ডারের বার্তা দেখুন →',
        action: () => document.getElementById('founder')?.scrollIntoView({ behavior: 'smooth' })
      };
    } else if (q.includes('president') || q.includes('lipika') || q.includes('প্রেসিডেন্ট')) {
      botReply = {
        sender: 'bot',
        text: 'আমাদের ট্রাস্টের প্রেসিডেন্ট হলেন লিপিকা চক্রবর্তী (Lipika Chakraborty)।',
        actionLabel: 'প্রেসিডেন্টের বার্তা দেখুন →',
        action: () => document.getElementById('president')?.scrollIntoView({ behavior: 'smooth' })
      };
    } else if (q.includes('donate') || q.includes('ডোনেট')) {
      botReply = {
        sender: 'bot',
        text: 'আপনার প্রতিটি অনুদান অসহায় মানুষদের খাবার, শিক্ষা ও চিকিৎসায় সরাসরি কাজে লাগে।',
        actionLabel: 'ডোনেশন ফর্ম খোলো 💛',
        action: () => openDonateModal(selectedAmount)
      };
    } else if (q.includes('project') || q.includes('প্রজেক্ট')) {
      botReply = {
        sender: 'bot',
        text: 'আমাদের ১০টি প্রধান উদ্যোগ রয়েছে—চক্ষু শিবির, বই বিতরণ, শিশু শিক্ষা, নারী ক্ষমতায়ন, স্বাস্থ্য শিবির ও আরও অনেক কিছু।',
        actionLabel: 'প্রজেক্ট সেকশনে যাও →',
        action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
      };
    }

    setTimeout(() => {
      setDebuMessages((prev) => [...prev, botReply]);
    }, 350);
  };

  return (
    <>
      <div className="top-bar">
        <div className="top-bar-left">
          <img src="https://img.icons8.com/fluency/48/like.png" alt="Heart" style={{ width: 16, height: 16 }} />
          <span>Together, we can build a kinder, healthier and happier society.</span>
        </div>
        <div className="top-bar-right">
          <a href="https://forms.gle/YM9eMceJyt4JrDKy7">Volunteer</a>
          <span>|</span>
          <a href="https://forms.gle/PoaQGv8MBqck7sgk7">Partner With Us</a>
        </div>
      </div>

      <header>
        <div className="logo-container">
          <img src="SSMCT Logo1.png" alt="Trust Logo" className="logo" />
          <div className="logo-text-wrap">
            <strong>Shyamashree Shitala Maa Charitable Trust</strong>
            <span>Serving Humanity with Love, Compassion &amp; Kindness</span>
          </div>
        </div>

        <nav className="desktop-nav">
          <a href="#about">About Us</a>
          <a href="#projects">Projects</a>
          <a href="#impact">Our Impact</a>
          <a href="#resources">Resources</a>
          <a href="ContactUs.html">Contact Us</a>
        </nav>

        <div className="mobile-header-right">
          <button className="global-donate-btn" onClick={() => openDonateModal()}>
            <img src="https://img.icons8.com/ios-filled/50/133b26/like--v1.png" alt="Heart" style={{ width: 15, height: 15 }} />
            DONATE NOW
          </button>
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</div>
        </div>

        <nav className={`mobile-nav ${menuOpen ? 'show' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#impact" onClick={() => setMenuOpen(false)}>Our Impact</a>
          <a href="#resources" onClick={() => setMenuOpen(false)}>Resources</a>
          <a href="ContactUs.html" onClick={() => setMenuOpen(false)}>Contact Us</a>
        </nav>
      </header>

      {modalOpen && (
        <div className="modal" style={{ display: 'block' }} onClick={(e) => e.target.className === 'modal' && closeDonateModal()}>
          <div className="modal-content">
            <span className="close" onClick={closeDonateModal}>&times;</span>
            <h2>Make a General Donation</h2>
            <form onSubmit={handleDonationSubmit}>
              <label>Name *</label>
              <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              <label>Mobile No *</label>
              <input type="tel" required value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} />
              <label>Email *</label>
              <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              <label>Address *</label>
              <input type="text" required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
              <label>PAN (Optional)</label>
              <input type="text" value={formData.pan} onChange={(e) => setFormData({ ...formData, pan: e.target.value })} />
              <label>Donation Amount (₹)*</label>
              <input type="number" required min="1" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />
              <button type="submit">Donate Now ✅</button>
            </form>
          </div>
        </div>
      )}

      <section
        className="hero"
        onClick={(e) => {
          if (e.target.closest('.donate-btn') || e.target.closest('.hero-dots')) return;
          const link = heroSlides[currentSlide].link;
          if (link && link !== '#') window.location.href = link;
        }}
      >
        {heroSlides.map((slide, idx) => (
          <div key={idx} className={`hero-slide ${idx === currentSlide ? 'active' : ''}`} />
        ))}
        <div className="hero-overlay" />
        <div className="hero-badge-right">
          <svg className="hand-heart-svg" viewBox="0 0 64 64" fill="none" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 36C32 36 18 27 18 18C18 13.5 21.5 10 26 10C28.8 10 31.1 11.5 32 13.5C32.9 11.5 35.2 10 38 10C42.5 10 46 13.5 46 18C46 27 32 36 32 36Z" />
            <path d="M12 44C16 42 22 43 28 46H40C42.5 46 44 48 44 50C44 52 42 53 39 53H24L12 49" />
          </svg>
          Kindness<br />Changes<br />Lives
        </div>
        <button className="donate-btn" onClick={() => openDonateModal()}>
          <img src="https://img.icons8.com/fluency/48/like.png" alt="Heart" style={{ width: 20, height: 20 }} />
          DONATE NOW →
        </button>
        <div className="hero-dots">
          {heroSlides.map((_, idx) => (
            <span
              key={idx}
              className={`hero-dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide(idx);
              }}
            />
          ))}
        </div>
      </section>

      <section className="programmes-section reveal" id="projects">
        <div className="section-header-decorated">
          <div className="title-accent-line" />
          <h2>Our Initiatives</h2>
          <p>Together, We Create a Better Tomorrow</p>
        </div>
        <div className="programme-grid">
          {initiatives.map((item) => (
            <a key={item.title} href={item.href} className="programme-card">
              <div className="card-thumb">
                <img className="cover-photo" src={item.img} alt={item.title} />
              </div>
              <div className="card-bottom-bar">
                <div className="card-icon-badge">
                  <img src={item.icon} alt={item.title} />
                </div>
                <h3>{item.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="why-impact-wrapper reveal" id="impact">
        <div className="why-donate-panel">
          <h2>Why Support Us?</h2>
          <p className="subtitle">Your kindness can create lasting change.</p>
          <div className="donate-reasons-list">
            <div className="reason-item">
              <div className="reason-check">✓</div>
              <div><h3>100% Transparency – </h3><p>Clear records of every donation received and how it's used with regular reports &amp; updates.</p></div>
            </div>
            <div className="reason-item">
              <div className="reason-check">✓</div>
              <div><h3>Grassroots Impact – </h3><p>Working directly in underprivileged communities, ensuring maximum reach with minimum overheads.</p></div>
            </div>
            <div className="reason-item">
              <div className="reason-check">✓</div>
              <div><h3>Registered &amp; Compliant – </h3><p>Registered under Indian Registration Act, 1909. Certified for 12AB &amp; 80G. Listed on NITI Aayog Darpan.</p></div>
            </div>
            <div className="reason-item">
              <div className="reason-check">✓</div>
              <div><h3>Community Trust &amp; Volunteer-Led – </h3><p>Deeply rooted locally and driven by passionate volunteers for measurable real-world results.</p></div>
            </div>
          </div>
          <button type="button" className={`learn-more-pill ${learnMoreOpen ? 'open' : ''}`} onClick={() => setLearnMoreOpen(!learnMoreOpen)}>
            LEARN MORE <span className="arrow-icon">→</span>
          </button>
          <div className={`learn-more-dropdown ${learnMoreOpen ? 'open' : ''}`}>
            <div className="dropdown-tabs">
              <button type="button" className={`dropdown-tab-btn ${activeTab === 'tab-legal' ? 'active' : ''}`} onClick={() => setActiveTab('tab-legal')}>Legal &amp; 80G</button>
              <button type="button" className={`dropdown-tab-btn ${activeTab === 'tab-funds' ? 'active' : ''}`} onClick={() => setActiveTab('tab-funds')}>Fund Utilization</button>
              <button type="button" className={`dropdown-tab-btn ${activeTab === 'tab-mission' ? 'active' : ''}`} onClick={() => setActiveTab('tab-mission')}>Our Vision</button>
            </div>
            {activeTab === 'tab-legal' && (
              <div className="dropdown-tab-content">
                <strong>Registered Public Charitable Trust:</strong> Registered under the Indian Registration Act, 1909, with valid <strong>12AB &amp; 80G Tax Exemption</strong> certificates and listed on <strong>NITI Aayog NGO Darpan</strong>.
              </div>
            )}
            {activeTab === 'tab-funds' && (
              <div className="dropdown-tab-content">
                <strong>Direct Impact of Your Giving:</strong> More than 85% of every contribution supports our grassroots initiatives, including nutritious meals, women's health, accessible eye care and education for underprivileged students.
              </div>
            )}
            {activeTab === 'tab-mission' && (
              <div className="dropdown-tab-content">
                <strong>Empowering Communities, Transforming Lives:</strong> We are committed to creating lasting social impact through nutrition, education, healthcare, women’s empowerment and opportunities for underserved communities.
              </div>
            )}
          </div>
        </div>

        <div className="center-hug-photo">
          <img src="whysupport.jpeg" alt="Rural Indian elderly grandmother warmly embracing grandchild" />
          <div className="center-photo-caption">Care, Dignity &amp; Love for Every Generation</div>
        </div>

        <div className="our-impact-panel">
          <h2>Our Impact</h2>
          <div className="impact-stats-grid">
            {impactItems.map((item, idx) => (
              <div key={item.label} className="impact-stat-row">
                <div className="impact-stat-icon">
                  <img src={item.icon} alt={item.label} />
                </div>
                <div className="impact-stat-info">
                  <strong>{item.prefix}{impactCounts[idx].toLocaleString('en-IN')}{item.suffix}</strong>
                  <span>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contribution-strip reveal">
        <div className="contribution-flex-inner">
          <div className="strip-side-left">
            <img src="Donate Now Logo.png" alt="Two hands holding a red heart" />
          </div>
          <div className="contribution-center">
            <h2>
              Every Contribution Counts
              <img className="title-heart-img" src="https://img.icons8.com/fluency/48/like.png" alt="Little Red Heart" />
            </h2>
            <p>Choose a contribution amount and be a part of someone's brighter future.</p>
            <div className="amount-pills">
              {amountOptions.map((opt) => (
                <button
                  key={opt.amount}
                  type="button"
                  className={`amount-pill-btn ${selectedAmount === opt.amount ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedAmount(opt.amount);
                    setImpactNote(opt.note);
                  }}
                >
                  ₹{opt.amount.toLocaleString('en-IN')}
                </button>
              ))}
              <button type="button" className="amount-pill-btn" onClick={() => openDonateModal()}>Custom Amount</button>
            </div>
            <div className="impact-preview-note">{impactNote}</div>
            <button type="button" className="strip-donate-cta" onClick={() => openDonateModal(selectedAmount)}>
              <img src="https://img.icons8.com/fluency/48/like.png" alt="Heart" style={{ width: 18, height: 18 }} />
              DONATE NOW →
            </button>
          </div>
          <div className="strip-side-right">Be the Reason<br />Someone Smiles Today</div>
        </div>
      </section>

      <section className="about-section reveal" id="about">
        <div className="about-container">
          <div className="about-text">
            <h2>About Us</h2>
            <p>
              At <strong>Shyamashree Sitala Maa Charitable Trust</strong>, we are dedicated to creating meaningful change in underserved communities through initiatives focused on food security, education, healthcare, women's empowerment, and social welfare. We believe that every individual deserves dignity, equal opportunities, and access to essential support.
            </p>
            <p>
              <strong>Transparency, accountability, and compassion</strong> are at the heart of everything we do. We are committed to ensuring that every contribution is responsibly utilised and every initiative creates meaningful, measurable impact.
            </p>
            <div className="about-trust-badges">
              <span className="trust-pill">✓ NITI Aayog Darpan</span>
              <span className="trust-pill">✓ 12AB Certified</span>
              <span className="trust-pill">✓ 80G Tax Exemption</span>
              <span className="trust-pill">✓ CSR-1 Registered</span>
            </div>
          </div>
          <div className="about-image-card">
            <img src="About Us.png" alt="Community Impact" />
          </div>
        </div>
      </section>

      <section className="founder-section reveal" id="founder">
        <div className="founder-container">
          <div className="founder-photo-column">
            <div className="founder-frame">
              <div className="founder-frame-inner">
                <img src="founder.png" alt="Founder - Shyamashree Shitala Maa Charitable Trust" />
                <div className="founder-floating-tag"><span>💛</span> Founder, SSMCT</div>
              </div>
            </div>
          </div>
          <div className="founder-message-column">
            <div>
              <div className="founder-header-row">
                <div>
                  <span className="founder-eyebrow">A MESSAGE FROM THE FOUNDER</span>
                  <h2>Founder’s Message</h2>
                </div>
                <div className="founder-subheading">Rooted in Tradition, Committed to Humanity</div>
              </div>
              <div className="founder-body-text">
                <p>For over 300 years, <strong>Shyamashree Shitala Maa Mandir</strong> has carried forward a rich legacy of faith and tradition. Inspired by this heritage, we have been actively involved in social welfare activities for more than 30 years.</p>
                <p>To extend our service beyond boundaries of caste, religion, and background, we established <strong>Shyamashree Shitala Maa Charitable Trust</strong>.</p>
                <p>Our vision is to create a society where everyone has access to dignity, opportunity, and support. I believe that every act of kindness, however small, can make a meaningful difference.</p>
              </div>
            </div>
            <div className="founder-bottom-row">
              <div className="founder-signoff">
                <span>With gratitude and commitment,</span>
                <img src="foundersig.png" alt="Founder Signature" className="signature-img" />
                <span className="founder-person-name">Mr. Shambhu Chakraborty</span>
                <span className="founder-role-line">Founder</span>
                <strong>Shyamashree Shitala Maa Charitable Trust</strong>
              </div>
              <div className="founder-quote-box">“Humanity is not just about helping others; it is about making sure that no one has to face life's challenges alone.”</div>
            </div>
          </div>
        </div>
      </section>

      <section className="founder-section reveal" id="president">
        <div className="president-container">
          <div className="founder-message-column">
            <div>
              <div className="founder-header-row">
                <div>
                  <span className="founder-eyebrow">A MESSAGE FROM THE PRESIDENT</span>
                  <h2>President’s Message</h2>
                </div>
                <div className="founder-subheading">Together for a Better Tomorrow</div>
              </div>
              <div className="founder-body-text">
                <p>At <strong>Shyamashree Shitala Maa Charitable Trust</strong>, we are committed to turning our vision into meaningful action through dedicated teamwork and community participation.</p>
                <p>We strive to make a lasting difference through initiatives in food security, education, healthcare, and women's empowerment, while ensuring transparency and accountability in every effort.</p>
                <p>I sincerely thank our donors, volunteers, and well-wishers for their continued trust and support. Together, we can build a more inclusive society where no one is left behind.</p>
              </div>
            </div>
            <div className="founder-bottom-row">
              <div className="founder-signoff">
                <span>With sincere regards,</span>
                <img src="presig.png" alt="President Signature" className="signature-img" />
                <span className="founder-person-name">Lipika Chakraborty</span>
                <span className="founder-role-line">President</span>
                <strong>Shyamashree Shitala Maa Charitable Trust</strong>
              </div>
              <div className="founder-quote-box">“True progress begins when compassion turns into collective action, ensuring no one in our community is ever left behind.”</div>
            </div>
          </div>
          <div className="founder-photo-column">
            <div className="founder-frame">
              <div className="founder-frame-inner">
                <img src="masi.png" alt="President - Lipika Chakraborty" />
                <div className="founder-floating-tag"><span>💛</span> President, SSMCT</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section reveal" id="team">
        <div className="team-header">
          <div className="team-eyebrow-line"><span>Shyamashree Shitala Maa Charitable Trust</span></div>
          <h2>Meet Our <span className="team-highlight">Team</span></h2>
          <p>Behind every initiative is a team of dedicated individuals working together<br />to create meaningful change. Meet the people who contribute their time and passion.</p>
        </div>
        <div className="team-carousel-container">
          <button type="button" className="circle-arrow-btn prev-btn" onClick={() => moveTeam(-1)}>‹</button>
          <div className="team-viewport">
            <div className="team-track" style={{ transform: `translateX(-${teamIdx * 240}px)` }}>
              {teamMembers.map((m) => (
                <div key={m.name} className="team-card" onClick={() => setLightboxMember(m)}>
                  <div className="team-avatar-ring">
                    <div className="team-avatar-inner">
                      <img src={m.img} alt={m.name} />
                    </div>
                  </div>
                  <h3>{m.name}</h3>
                  <span className="team-role-pill">{m.role}</span>
                  <p>{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <button type="button" className="circle-arrow-btn next-btn" onClick={() => moveTeam(1)}>›</button>
        </div>
      </section>

      {lightboxMember && (
        <div className="partner-lightbox open" onClick={(e) => e.target.className.includes('partner-lightbox') && setLightboxMember(null)}>
          <div className="partner-lightbox-box">
            <button type="button" className="partner-lightbox-close" onClick={() => setLightboxMember(null)}>&times;</button>
            <img className="partner-lightbox-img" src={lightboxMember.img} alt={lightboxMember.name} />
            <h3>{lightboxMember.name}</h3>
            <span className="modal-role-tag">{lightboxMember.role}</span>
            <p>{lightboxMember.modalDesc}</p>
          </div>
        </div>
      )}

      <section className="testimonials-section reveal" id="testimonials">
        <div className="donor-testi-header">
          <div className="donor-title-line"><h2>Testimonials <span>from Donors</span></h2></div>
          <p>Your kindness inspires us to do more...</p>
        </div>
        <div className="testimonial-carousel-wrapper">
          <button type="button" className="circle-arrow-btn prev-btn" onClick={() => moveTesti(-1)}>‹</button>
          <div className="testimonial-viewport">
            <div className="testimonial-track" style={{ transform: `translateX(-${testiIdx * 360}px)` }}>
              {testimonials.map((t) => (
                <div key={t.name} className="testimonial-card">
                  <div className="donor-card-top">
                    <div className="donor-photo-ring">
                      <div className="donor-photo-inner">
                        <img src={t.img} alt={t.name} />
                      </div>
                    </div>
                    <div className="donor-quote-body">
                      <span className="testimonial-stars">★★★★★</span>
                      <p className="testimonial-text">
                        <span className="q-green">“</span>{t.text}<span className="q-gold">”</span>
                      </p>
                    </div>
                  </div>
                  <div className="donor-author-footer">
                    <strong>{t.name}</strong>
                    <span>{t.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button type="button" className="circle-arrow-btn next-btn" onClick={() => moveTesti(1)}>›</button>
        </div>
        <div className="thank-you-banner">
          <div className="thank-you-script">Thank You!</div>
          <div className="thank-you-divider" />
          <div className="thank-you-tagline">Together, we can build a<br />kinder and healthier society.</div>
        </div>
      </section>

      <section className="resources-section reveal" id="resources">
        <div className="resources-container">
          <div className="section-header-decorated">
            <div className="title-accent-line" />
            <h2>Resources</h2>
            <p>Explore our latest updates, reports, and inspiring stories from the field.</p>
          </div>
          <div className="resources-grid">
            <div className="resource-card">
              <h3><a href="Certificates.html">📰 Certificates</a></h3>
              <p>Stay updated with our recent happenings, press releases, and upcoming activities.</p>
            </div>
            <div className="resource-card">
              <h3><a href="report.html">📄 Annual Report 2025-26</a></h3>
              <p>Download our comprehensive impact report outlining our initiatives, financials, and outcomes.</p>
            </div>
            <div className="resource-card">
              <h3><a href="success-stories.html">🌟 Success Stories</a></h3>
              <p>Read real-life stories of individuals and communities transformed by your support.</p>
            </div>
            <div className="resource-card">
              <h3><a href="gallery.html">📸 Gallery &amp; Videos</a></h3>
              <p>Browse photos and videos from our events, outreach programs, and community visits.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Shyamashree Shitala Maa Charitable Trust</h3>
            <p>Serving Humanity with Love, Compassion &amp; Kindness</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="donate.html">Donate</a></li>
              <li><a href="#projects">Our Initiatives</a></li>
              <li><a href="#impact">Our Impact</a></li>
              <li><a href="#resources">Resources</a></li>
              <li><a href="ContactUs.html">Contact Us</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <p><strong>📍 Location:</strong> Howrah District, West Bengal</p>
            <p><strong>📞 Mobile NO:</strong> <a href="https://wa.me/919123340886">9123340886</a></p>
            <p><strong>📧 Email:</strong> <a href="mailto:info@ssmctrust.org">info@ssmctrust.org</a></p>
          </div>
          <div>
            <h4>Subscribe for Updates</h4>
            <form onSubmit={handleSubscribe} className="subscribe-form">
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
          <div>
            <h4>Follow Us</h4>
            <div className="social-icons-row">
              <a href="https://www.facebook.com/share/1Mfy5WXFQ3/" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="Facebook">FB</a>
              <a href="https://www.instagram.com/ssmctrusthowrah?evlk=MW9oOTFwdXluc2cwNw==" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="Instagram">IG</a>
              <a href="https://wa.me/919123340886" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="WhatsApp">WA</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom-bar">
          <p>&copy; 2026 Shyamashree Shitala Maa Charitable Trust. All rights reserved.</p>
          <p>Together for a Kinder and Brighter World</p>
        </div>
      </footer>

      <button type="button" className="debu-launcher" onClick={() => setDebuOpen(!debuOpen)} aria-label="Ask Debu">
        <svg className="debu-mascot-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="52" fill="#EAF3ED" stroke="#EAB308" strokeWidth="3" />
          <circle cx="24" cy="54" r="9" fill="#F6C6A5" stroke="#133B26" strokeWidth="2.5" />
          <circle cx="96" cy="54" r="9" fill="#F6C6A5" stroke="#133B26" strokeWidth="2.5" />
          <path d="M30 105C30 84 42 76 60 76C78 76 90 84 90 105" fill="#133B26" stroke="#133B26" strokeWidth="2.5" />
          <path d="M44 79C49 87 71 87 76 79" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="88" r="4" fill="#FDE047" />
          <circle cx="60" cy="52" r="32" fill="#FDE2C8" stroke="#133B26" strokeWidth="2.8" />
          <path d="M29 48C30 26 44 18 60 18C76 18 90 26 91 48C84 37 73 33 60 33C47 33 36 37 29 48Z" fill="#133B26" />
          <rect x="57.5" y="34" width="5" height="10" rx="2.5" fill="#EAB308" />
          <circle cx="60" cy="39" r="1.8" fill="#DC2626" />
          <circle cx="47" cy="53" r="4.5" fill="#133B26" />
          <circle cx="45.5" cy="51.5" r="1.5" fill="#FFFFFF" />
          <circle cx="73" cy="53" r="4.5" fill="#133B26" />
          <circle cx="71.5" cy="51.5" r="1.5" fill="#FFFFFF" />
          <ellipse cx="39" cy="60" rx="4.5" ry="2.5" fill="#F87171" opacity="0.45" />
          <ellipse cx="81" cy="60" rx="4.5" ry="2.5" fill="#F87171" opacity="0.45" />
          <path d="M51 64C54.5 69 65.5 69 69 64" stroke="#133B26" strokeWidth="3" strokeLinecap="round" />
          <path d="M60 18C60 11 67 8 72 10C70 15 65 18 60 18Z" fill="#2B734D" stroke="#133B26" strokeWidth="1.5" />
        </svg>
        <span className="debu-pill-badge">{debuOpen ? 'Close ✕' : 'Ask Debu!'}</span>
      </button>

      <div className={`debu-widget ${debuOpen ? 'open' : ''}`}>
        <div className="debu-header">
          <div className="debu-header-info">
            <div className="debu-header-avatar">🌿</div>
            <div className="debu-header-title">
              <strong>Debu • Smart Guide</strong>
              <span><i className="debu-online-dot" /> Natural Voice &amp; Chat</span>
            </div>
          </div>
          <div className="debu-header-actions">
            <select value={debuLang} onChange={(e) => setDebuLang(e.target.value)} className="debu-lang-select">
              <option value="bn-IN">বাং</option>
              <option value="en-IN">EN</option>
              <option value="hi-IN">हिं</option>
            </select>
            <button type="button" className="debu-icon-btn" onClick={() => setDebuVoiceEnabled(!debuVoiceEnabled)}>
              {debuVoiceEnabled ? '🔊' : '🔇'}
            </button>
            <button type="button" className="debu-icon-btn" onClick={() => setDebuOpen(false)}>✕</button>
          </div>
        </div>

        {!debuUser ? (
          <div className="debu-onboard-wrap">
            <div className="debu-onboard-card">
              <h4>নমস্কার! আমি দেবু 🌿</h4>
              <p>শুরু করার আগে অনুগ্রহ করে আপনার নাম ও মোবাইল নম্বর দিন—এরপর ট্রাস্টের সমস্ত তথ্য এখানেই পেয়ে যাবেন।</p>
              <form onSubmit={startDebuChat}>
                <label>আপনার নাম (Name) *</label>
                <input type="text" required placeholder="যেমন: রাহুল দাস" value={debuUserForm.name} onChange={(e) => setDebuUserForm({ ...debuUserForm, name: e.target.value })} />
                <label>মোবাইল নম্বর (Mobile No) *</label>
                <input type="tel" required placeholder="10-digit mobile number" value={debuUserForm.mobile} onChange={(e) => setDebuUserForm({ ...debuUserForm, mobile: e.target.value })} />
                <button type="submit" className="debu-onboard-btn">চ্যাট শুরু করুন →</button>
              </form>
            </div>
          </div>
        ) : (
          <>
            <div className="debu-messages">
              {debuMessages.map((msg, i) => (
                <div key={i} className={`debu-msg ${msg.sender}`}>
                  <div>{msg.text}</div>
                  {msg.actionLabel && (
                    <button type="button" className="debu-action-link" onClick={msg.action}>{msg.actionLabel}</button>
                  )}
                </div>
              ))}
              <div ref={debuEndRef} />
            </div>
            <div className="debu-quick-chips">
              <button type="button" className="debu-chip" onClick={() => processDebuQuery('ফাউন্ডার কে?')}>👤 ফাউন্ডার</button>
              <button type="button" className="debu-chip" onClick={() => processDebuQuery('প্রেসিডেন্ট কে?')}>👩 প্রেসিডেন্ট</button>
              <button type="button" className="debu-chip" onClick={() => processDebuQuery('প্রজেক্ট')}>🌱 প্রজেক্টস</button>
              <button type="button" className="debu-chip" onClick={() => processDebuQuery('ডোনেট')}>💛 ডোনেট</button>
            </div>
            <div className="debu-input-bar">
              <input
                type="text"
                value={debuInput}
                onChange={(e) => setDebuInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    processDebuQuery(debuInput);
                    setDebuInput('');
                  }
                }}
                placeholder="বাংলা, English বা हिन्दी-তে লেখো..."
              />
              <button
                type="button"
                className="debu-send-btn"
                onClick={() => {
                  processDebuQuery(debuInput);
                  setDebuInput('');
                }}
              >
                ➤
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}