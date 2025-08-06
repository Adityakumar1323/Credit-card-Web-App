import React, { useState, useEffect, useRef } from 'react';
import { Award, ShieldCheck, Percent, Plane, ShoppingCart, Gift, Fingerprint, CheckCircle, AlertCircle, User, Mail, Phone, Home, DollarSign, Lightbulb, FileText, Search, Sun, Moon } from 'lucide-react';

// --- Mock Data for Cards ---
const cardData = {
  travel: {
    title: 'Odyssey Travel Card',
    tagline: 'Explore the world with unparalleled rewards.',
    bgColor: 'bg-blue-600',
    features: [
      { icon: Plane, text: '3x miles on all travel and dining purchases.' },
      { icon: Award, text: 'Annual $100 airline credit.' },
      { icon: ShieldCheck, text: 'No foreign transaction fees.' },
    ],
  },
  cashback: {
    title: 'Momentum Cashback Card',
    tagline: 'Earn more on every purchase you make.',
    bgColor: 'bg-green-600',
    features: [
      { icon: Percent, text: '5% cashback on groceries and gas.' },
      { icon: ShoppingCart, text: '2% cashback on all other purchases.' },
      { icon: Gift, text: 'No annual fee and simple redemption.' },
    ],
  },
  rewards: {
    title: 'Apex Rewards Card',
    tagline: 'Your everyday spending, rewarded.',
    bgColor: 'bg-purple-600',
    features: [
      { icon: Gift, text: 'Flexible points for gift cards, merchandise, and more.' },
      { icon: ShoppingCart, text: 'Bonus points in rotating categories each quarter.' },
      { icon: Award, text: 'Sign-up bonus of 50,000 points.' },
    ],
  },
};

// --- Main App Component ---
export default function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'application', 'success', 'status'
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [recommendedCard, setRecommendedCard] = useState(null);
  const [verifiedUserData, setVerifiedUserData] = useState(null);
  const [applicationId, setApplicationId] = useState('');
  const [submittedApplications, setSubmittedApplications] = useState({});
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const mainContentRef = useRef(null);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(isDark);
    
    // Simulate initial page load
    setTimeout(() => {
        setIsLoading(false);
    }, 1500);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prevMode => !prevMode);

  const changeView = (newView, data = null) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (data) setVerifiedUserData(data);
      mainContentRef.current?.classList.add('page-exit');
      setTimeout(() => setCurrentView(newView), 400);
  };

  const handleAnimationEnd = () => {
    if (mainContentRef.current?.classList.contains('page-exit')) {
        mainContentRef.current.classList.remove('page-exit');
        setIsTransitioning(false);
    }
  };

  const handleQuizComplete = (cardType) => {
    setRecommendedCard(cardType);
    setTimeout(() => document.getElementById('cards')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 500);
  };

  const handleApplicationSubmit = () => {
      const newId = `FIN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      const statuses = ['In Review', 'Approved', 'Requires More Information'];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      setSubmittedApplications(prev => ({ ...prev, [newId]: { id: newId, status: randomStatus, date: new Date().toLocaleDateString() } }));
      setApplicationId(newId);
      changeView('success');
  };
  
  const resetFlow = () => {
    setRecommendedCard(null);
    setApplicationId('');
    setVerifiedUserData(null);
    changeView('landing');
  }

  const renderContent = () => {
    switch(currentView) {
        case 'application': return <ApplicationFormSection userData={verifiedUserData} onApplicationSubmit={handleApplicationSubmit} />;
        case 'success': return <ApplicationSuccessSection applicationId={applicationId} onDone={resetFlow} />;
        case 'status': return <ApplicationStatusSection applications={submittedApplications} onDone={resetFlow} />;
        case 'landing': default: return (<> <HeroSection onCheckStatus={() => changeView('status')} /> <BenefitsSection /> <RecommendationQuizSection onQuizComplete={handleQuizComplete} /> <CardShowcaseSection recommendedCard={recommendedCard} /> <KYCSection onVerificationSuccess={(userData) => changeView('application', userData)} /> <CTASection /> </>);
    }
  }

  return (
    <>
        <LoadingScreen isLoading={isLoading} />
        <div className={`bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans antialiased transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
            <Header onCheckStatus={() => changeView('status')} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
            <main ref={mainContentRef} className="page-enter" onAnimationEnd={handleAnimationEnd}>
                {renderContent()}
            </main>
            <Footer />
        </div>
    </>
  );
}

// --- Loading Screen Component ---
const LoadingScreen = ({ isLoading }) => (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-opacity duration-500 ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 animate-pulse">
            Financify
        </div>
    </div>
);


// --- Section Components ---

const Header = ({ onCheckStatus, isDarkMode, toggleDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => { const handleScroll = () => setIsScrolled(window.scrollY > 10); window.addEventListener('scroll', handleScroll); return () => window.removeEventListener('scroll', handleScroll); }, []);
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Financify</div>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#benefits" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Benefits</a>
          <a href="#quiz" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Find My Card</a>
          <button onClick={onCheckStatus} className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Check Status</button>
          <a href="#kyc" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Apply</a>
        </nav>
        <div className="flex items-center space-x-2">
            <button onClick={toggleDarkMode} className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-indigo-500" />}
            </button>
            <a href="#kyc" className="hidden md:block bg-indigo-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-indigo-700 transition-transform hover:scale-105">Apply Now</a>
        </div>
        <button className="md:hidden text-gray-600 dark:text-gray-300"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg></button>
      </div>
    </header>
  );
};

const HeroSection = ({ onCheckStatus }) => (
  <section className="relative pt-24 pb-32 text-center bg-white dark:bg-gray-900">
     <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-indigo-100 dark:from-indigo-900/20 to-transparent"></div>
    <div className="relative z-10 container mx-auto px-6">
      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4 animate-fade-in-up">The Perfect Card for <span className="text-indigo-600 dark:text-indigo-400">Your Lifestyle</span>.</h1>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>Discover exclusive benefits, rewards, and cashback opportunities tailored just for you.</p>
      <div className="flex justify-center items-center space-x-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <a href="#quiz" className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">Find My Card</a>
        <button onClick={onCheckStatus} className="bg-white dark:bg-gray-700 text-gray-800 dark:text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border border-gray-200 dark:border-gray-600">Check Status</button>
      </div>
    </div>
  </section>
);

const SectionWrapper = ({ id, title, subtitle, children, alternateBg = false }) => (
    <section id={id} className={`py-20 ${alternateBg ? 'bg-gray-100 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'}`}>
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">{title}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">{subtitle}</p>
            {children}
        </div>
    </section>
);

const BenefitsSection = () => {
    const benefits = [ { icon: Award, title: 'Exclusive Rewards', description: 'Earn points on every purchase and redeem them for travel, merchandise, and more.'}, { icon: ShieldCheck, title: 'Top-Tier Security', description: 'Shop with confidence thanks to fraud protection and chip technology.'}, { icon: Percent, title: 'Great Rates', description: 'Enjoy competitive interest rates and low fees on all our credit cards.'} ];
    return (<SectionWrapper id="benefits" title="Benefits That Matter" subtitle="We focus on providing real value to make your financial life simpler and more rewarding."><div className="grid md:grid-cols-3 gap-8">{benefits.map((benefit, index) => (<div key={index} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"><div className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-6"><benefit.icon className="w-8 h-8"/></div><h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{benefit.title}</h3><p className="text-gray-600 dark:text-gray-400">{benefit.description}</p></div>))}</div></SectionWrapper>);
};

const RecommendationQuizSection = ({ onQuizComplete }) => {
    const [selection, setSelection] = useState(null); const [isCalculating, setIsCalculating] = useState(false);
    const questions = [ { id: 'travel', icon: '✈️', text: 'Earning miles for travel' }, { id: 'cashback', icon: '🛒', text: 'Getting cashback on daily spending' }, { id: 'rewards', icon: '🎁', text: 'Maximizing flexible rewards points' }, ];
    const handleSelect = (id) => { setSelection(id); setIsCalculating(true); setTimeout(() => { onQuizComplete(id); setIsCalculating(false); }, 1500); };
    return (<SectionWrapper id="quiz" title="Not Sure Which Card to Choose?" subtitle="Answer one simple question to find your perfect match." alternateBg><div className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-md max-w-3xl mx-auto"><h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">What's your primary goal for a new credit card?</h3><div className="grid md:grid-cols-3 gap-4">{questions.map(q => (<button key={q.id} onClick={() => handleSelect(q.id)} disabled={isCalculating} className={`p-6 border-2 rounded-lg text-center transition-all duration-200 disabled:cursor-not-allowed ${selection === q.id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/40 dark:border-indigo-500' : 'border-gray-200 dark:border-gray-600 hover:border-indigo-400 dark:hover:border-indigo-500'}`}><div className="text-4xl mb-3">{q.icon}</div><span className="font-semibold text-gray-800 dark:text-gray-200">{q.text}</span></button>))}</div>{isCalculating && <div className="mt-6 flex items-center justify-center text-blue-600 dark:text-blue-400"><svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Calculating your best match...</div>}{selection && !isCalculating && <div className="mt-6 flex items-center justify-center text-green-600 dark:text-green-400 font-semibold"><CheckCircle className="w-5 h-5 mr-2" />We've found your match! See below.</div>}</div></SectionWrapper>);
};

const CardShowcaseSection = ({ recommendedCard }) => {
  const [activeCard, setActiveCard] = useState('travel'); const card = cardData[activeCard]; const cardRef = useRef(null);
  useEffect(() => { if (recommendedCard) setActiveCard(recommendedCard); }, [recommendedCard]);
  useEffect(() => { if (cardRef.current) { cardRef.current.classList.remove('animate-card-enter'); void cardRef.current.offsetWidth; cardRef.current.classList.add('animate-card-enter'); } }, [activeCard]);
  return (<SectionWrapper id="cards" title="Find Your Perfect Match" subtitle=""><div className="flex justify-center space-x-2 md:space-x-4 mb-10">{Object.keys(cardData).map((key) => (<button key={key} onClick={() => setActiveCard(key)} className={`px-4 py-2 md:px-6 md:py-3 font-semibold rounded-full transition-all duration-300 ${activeCard === key ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}><span className="capitalize">{key}</span></button>))}</div><div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-0 bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"><div ref={cardRef} className={`p-8 md:p-12 flex flex-col justify-between text-white ${card.bgColor}`}><div><h3 className="text-2xl font-bold mb-2">{card.title}</h3><p className="opacity-80 mb-8">{card.tagline}</p></div><div><div className="font-mono text-2xl tracking-widest mb-6">**** **** **** 3456</div><div className="flex justify-between items-end"><div><p className="text-xs opacity-70">Card Holder</p><p className="font-medium">Your Name</p></div><div><p className="text-xs opacity-70">Brand</p><p className="font-medium text-xl italic">VISA</p></div></div></div></div><div className="p-8 md:p-12"><h4 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Key Features</h4><ul className="space-y-5">{card.features.map((feature, index) => (<li key={index} className="flex items-start"><div className="bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 rounded-full h-8 w-8 flex-shrink-0 flex items-center justify-center mr-4 mt-1"><feature.icon className="w-5 h-5" /></div><span className="text-gray-700 dark:text-gray-300">{feature.text}</span></li>))}</ul></div></div></SectionWrapper>);
};

const KYCSection = ({ onVerificationSuccess }) => {
    const [pan, setPan] = useState(''); const [aadhaar, setAadhaar] = useState(''); const [status, setStatus] = useState('idle'); const [errorMessage, setErrorMessage] = useState('');
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('verifying');
        setErrorMessage('');

        try {
            const response = await fetch('http://localhost:5000/api/verify-kyc', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ pan, aadhaar }),
            });

            const data = await response.json();

            if (data.success) {
                setStatus('verified');
                setTimeout(() => onVerificationSuccess(data.user), 1500); 
            } else {
                setStatus('error');
                setErrorMessage(data.message);
            }
        } catch (error) {
            setStatus('error');
            setErrorMessage('Could not connect to the server. Is it running?');
            console.error('Fetch error:', error);
        }
    };

    const getStatusMessage = () => { switch (status) { case 'verifying': return <div className="flex items-center justify-center text-blue-600 dark:text-blue-400"><svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Securely verifying your details...</div>; case 'verified': return <div className="flex items-center justify-center text-green-600 dark:text-green-400"><CheckCircle className="w-5 h-5 mr-2" />Verification successful! Proceeding to application...</div>; case 'error': return <div className="flex items-center justify-center text-red-600 dark:text-red-400"><AlertCircle className="w-5 h-5 mr-2" />{errorMessage}</div>; default: return null; } }
    return (<SectionWrapper id="kyc" title="Start with Online Verification" subtitle="Complete your KYC digitally in minutes." alternateBg><div className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-md max-w-2xl mx-auto"><div className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-6"><Fingerprint className="w-8 h-8"/></div><form onSubmit={handleSubmit} className="space-y-6"><div><label htmlFor="pan" className="block text-left text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">PAN Number</label><FormInput id="pan" type="text" value={pan} onChange={(e) => setPan(e.target.value.toUpperCase())} placeholder="ABCDE1234F" maxLength="10" disabled={status === 'verifying' || status === 'verified'}/></div><div><label htmlFor="aadhaar" className="block text-left text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Aadhaar Number</label><FormInput id="aadhaar" type="text" value={aadhaar} onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))} placeholder="123456789012" maxLength="12" disabled={status === 'verifying' || status === 'verified'}/></div><button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:bg-indigo-400 disabled:cursor-not-allowed" disabled={status === 'verifying' || status === 'verified'}>{status === 'idle' || status === 'error' ? 'Verify & Proceed' : 'Verifying...'}</button></form><div className="mt-6 h-6 text-sm font-medium">{getStatusMessage()}</div></div></SectionWrapper>);
};

const ApplicationFormSection = ({ userData, onApplicationSubmit }) => {
    const [isSubmitting, setIsSubmitting] = useState(false); const handleSubmit = (e) => { e.preventDefault(); setIsSubmitting(true); setTimeout(() => { onApplicationSubmit(); }, 2000); };
    return (<SectionWrapper id="application-form" title="Complete Your Application" subtitle="Just a few more details to get your card on its way."><div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md max-w-3xl mx-auto"><form onSubmit={handleSubmit} className="space-y-8"><div className="space-y-4"><h3 className="text-xl font-semibold flex items-center text-gray-900 dark:text-white"><User className="mr-3 text-indigo-500 dark:text-indigo-400"/>Personal Details</h3><div className="grid md:grid-cols-2 gap-4"><FormInput label="First Name" id="firstName" type="text" defaultValue={userData?.firstName} /><FormInput label="Last Name" id="lastName" type="text" defaultValue={userData?.lastName} /></div><FormInput label="Date of Birth" id="dob" type="date" defaultValue={userData?.dob} /></div><div className="space-y-4"><h3 className="text-xl font-semibold flex items-center text-gray-900 dark:text-white"><Mail className="mr-3 text-indigo-500 dark:text-indigo-400"/>Contact Information</h3><FormInput label="Email Address" id="email" type="email" defaultValue={userData?.email} /><FormInput label="Mobile Number" id="mobile" type="tel" defaultValue={userData?.mobile} /></div><div className="space-y-4"><h3 className="text-xl font-semibold flex items-center text-gray-900 dark:text-white"><Home className="mr-3 text-indigo-500 dark:text-indigo-400"/>Residential Address</h3><FormInput label="Street Address" id="address" type="text" defaultValue={userData?.address} /><div className="grid md:grid-cols-3 gap-4"><FormInput label="City" id="city" type="text" defaultValue={userData?.city} /><FormInput label="State" id="state" type="text" defaultValue={userData?.state} /><FormInput label="Pincode" id="pincode" type="text" defaultValue={userData?.pincode} /></div></div><div className="space-y-4"><h3 className="text-xl font-semibold flex items-center text-gray-900 dark:text-white"><DollarSign className="mr-3 text-indigo-500 dark:text-indigo-400"/>Financial Information</h3><div><label htmlFor="employment" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Employment Type</label><select id="employment" className="w-full px-4 py-3 rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:border-indigo-500 focus:ring-indigo-500"><option>Salaried</option><option>Self-Employed</option><option>Student</option><option>Other</option></select></div><FormInput label="Annual Income (INR)" id="income" type="number" placeholder="500000"/></div><div className="pt-4"><button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:bg-indigo-400 disabled:cursor-not-allowed">{isSubmitting ? 'Submitting...' : 'Submit Application'}</button></div></form></div></SectionWrapper>);
};

const ApplicationSuccessSection = ({ applicationId, onDone }) => (
    <SectionWrapper id="success-page" title="Application Submitted!" subtitle="Thank you for applying. We've received your details and our team will begin the review process shortly."><div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md max-w-2xl mx-auto"><div className="bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-12 h-12"/></div><div><h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">Your Application ID</h3><p className="text-2xl font-mono tracking-wider text-gray-900 dark:text-white">{applicationId}</p><p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Please save this ID for future reference.</p></div><div className="text-left bg-gray-50 dark:bg-gray-700 p-8 rounded-xl mt-8"><h3 className="text-xl font-semibold flex items-center text-gray-900 dark:text-white mb-4"><FileText className="mr-3 text-indigo-500 dark:text-indigo-400"/>What's Next?</h3><ul className="space-y-3 text-gray-600 dark:text-gray-300"><li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0"/><span>You will receive a confirmation email at the address you provided.</span></li><li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0"/><span>Our team will review your application. This typically takes 2-3 business days.</span></li><li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0"/><span>We will notify you of our decision via email and SMS.</span></li></ul></div><button onClick={onDone} className="mt-12 bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">Back to Homepage</button></div></SectionWrapper>
);

const ApplicationStatusSection = ({ applications, onDone }) => {
    const [appId, setAppId] = useState(''); const [result, setResult] = useState(null); const [error, setError] = useState('');
    const handleCheck = (e) => { e.preventDefault(); setError(''); setResult(null); const application = applications[appId.toUpperCase()]; if (application) { setResult(application); } else { setError('Application ID not found. Please check the ID and try again.'); } };
    const getStatusColor = (status) => {
        switch(status) {
            case 'Approved': return 'text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/50';
            case 'In Review': return 'text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/50';
            case 'Requires More Information': return 'text-yellow-700 dark:text-yellow-300 bg-yellow-100 dark:bg-yellow-900/50';
            default: return 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700';
        }
    }
    return (
        <SectionWrapper id="status-page" title="Check Application Status" subtitle="Enter your application ID below to see the current status of your request."><div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md max-w-2xl mx-auto">
            <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-2">
                <FormInput type="text" value={appId} onChange={e => setAppId(e.target.value)} placeholder="Enter Application ID (e.g., FIN-XXXXX)" />
                <button type="submit" className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">Check Status</button>
            </form>
            {error && <div className="mt-6 text-red-600 dark:text-red-400 font-semibold">{error}</div>}
            {result && (<div className="mt-8 text-left bg-gray-50 dark:bg-gray-700 p-8 rounded-xl animate-fade-in-up"><h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Application Details</h3><div className="space-y-3"><div className="flex justify-between"><span className="font-semibold text-gray-500 dark:text-gray-400">Application ID:</span><span className="font-mono text-gray-800 dark:text-gray-200">{result.id}</span></div><div className="flex justify-between"><span className="font-semibold text-gray-500 dark:text-gray-400">Submitted On:</span><span className="text-gray-800 dark:text-gray-200">{result.date}</span></div><div className="flex justify-between items-center"><span className="font-semibold text-gray-500 dark:text-gray-400">Current Status:</span><span className={`px-3 py-1 text-sm font-bold rounded-full ${getStatusColor(result.status)}`}>{result.status}</span></div></div></div>)}
        </div><button onClick={onDone} className="mt-12 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300">Back to Homepage</button></SectionWrapper>
    );
};

const FormInput = (props) => (<div>{props.label && <label htmlFor={props.id} className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">{props.label}</label>}<input {...props} className="w-full px-4 py-3 rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-indigo-500 dark:focus:ring-indigo-400 placeholder:text-gray-400"/></div>);
const CTASection = () => (<SectionWrapper id="apply" title="Have Questions?" subtitle="Our team is here to help you choose the best card and guide you through the application process." alternateBg><button className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">Contact Support</button></SectionWrapper>);
const Footer = () => (<footer className="bg-gray-800 dark:bg-black"><div className="container mx-auto px-6 py-12"><div className="grid md:grid-cols-4 gap-8"><div><h4 className="text-lg font-bold mb-4 text-white">Financify</h4><p className="text-gray-400">Your trusted financial partner.</p></div><div><h5 className="font-semibold mb-4 text-white">Cards</h5><ul className="space-y-2"><li><a href="#cards" className="text-gray-400 hover:text-white">Travel</a></li><li><a href="#cards" className="text-gray-400 hover:text-white">Cashback</a></li><li><a href="#cards" className="text-gray-400 hover:text-white">Rewards</a></li></ul></div><div><h5 className="font-semibold mb-4 text-white">Support</h5><ul className="space-y-2"><li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li><li><a href="#" className="text-gray-400 hover:text-white">FAQs</a></li><li><a href="#" className="text-gray-400 hover:text-white">Security</a></li></ul></div><div><h5 className="font-semibold mb-4 text-white">Legal</h5><ul className="space-y-2"><li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li><li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li></ul></div></div><div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">&copy; {new Date().getFullYear()} Financify. All rights reserved.</div></div></footer>);

// Add some CSS for animations
const style = document.createElement('style');
style.innerHTML = `html.dark { color-scheme: dark; } @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } } .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; } @keyframes card-enter { from { opacity: 0; transform: scale(0.95) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } } .animate-card-enter { animation: card-enter 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; } @keyframes page-enter-anim { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } } .page-enter { animation: page-enter-anim 0.5s ease-out forwards; } @keyframes page-exit-anim { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(-30px); } } .page-exit { animation: page-exit-anim 0.4s ease-in forwards; }`;
document.head.appendChild(style);