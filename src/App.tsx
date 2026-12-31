import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Receipt, Stamp } from 'lucide-react';
import { BillTab } from './components/BillTab';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StampTab } from './components/StampTab';
import { fetchInitialCounts, getInitialCounts, hitCounter } from './utils/fomo';
import { trackSheetEvent } from './utils/tracker';

type TabKey = 'bill' | 'stamp';

export function App() {
  const [activeTab, setActiveTab] = useState<TabKey>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('tab') === 'stamp' ? 'stamp' : 'bill';
  });
  const [userName, setUserName] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('u') ?? '';
  });
  const [billsCount, setBillsCount] = useState(() => getInitialCounts().bills);
  const [stampsCount, setStampsCount] = useState(() => getInitialCounts().stamps);
  const workspaceRef = useRef<HTMLElement>(null);

  useEffect(() => {
    trackSheetEvent('page_visit', window.location.search || 'direct');
  }, []);

  useEffect(() => {
    let mounted = true;
    void fetchInitialCounts().then((counts) => {
      if (!mounted) return;
      setBillsCount((prev) => Math.max(prev, counts.bills));
      setStampsCount((prev) => Math.max(prev, counts.stamps));
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleBillPrint = (survivalScore: string) => {
    trackSheetEvent('cta_print_bill', survivalScore);
    setBillsCount((prev) => prev + 1);
    void hitCounter('bill').then((value) => {
      if (value !== null) setBillsCount(value);
    });
  };

  const handleStampCreated = (goal?: string) => {
    if (goal !== undefined) {
      trackSheetEvent('cta_create_stamp', goal);
    }
    setStampsCount((prev) => prev + 1);
    void hitCounter('stamp').then((value) => {
      if (value !== null) setStampsCount(value);
    });
  };

  const handleWitnessSigned = (promisor: string, witness: string) => {
    trackSheetEvent('cta_witness_signed', `${promisor} x ${witness}`);
  };

  const handleWhatsAppShare = () => {
    trackSheetEvent('cta_whatsapp_share', activeTab);
  };

  const handleStoryDownload = (includeNominations: boolean) => {
    trackSheetEvent(
      'cta_story_download',
      includeNominations ? 'with_tags' : 'clean'
    );
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'stamp') {
      setTimeout(() => {
        workspaceRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 120);
    }
  }, []);

  const switchToTab = (tab: TabKey, shouldScroll = false) => {
    setActiveTab(tab);
    if (shouldScroll) {
      setTimeout(() => {
        workspaceRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 40);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 w-full">
          <HeroSection
            billsCount={billsCount}
            stampsCount={stampsCount}
            onOpenBill={() => switchToTab('bill', true)}
            onOpenStamp={() => switchToTab('stamp', true)}
          />

          {/* Main Interactive Workspace */}
          <section
            ref={workspaceRef}
            id="workspace"
            className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-16 scroll-mt-4"
          >
            {/* 2-Tab Chunky Pill Switcher with layoutId="activeTabPill" */}
            <div className="flex justify-center mb-6 lg:mb-8">
              <div
                role="tablist"
                aria-label="26×27 Workspace Tabs"
                className="inline-grid grid-cols-2 p-1.5 bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] gap-1.5 w-full max-w-md"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'bill'}
                  onClick={() => switchToTab('bill')}
                  className={`relative cursor-pointer py-2.5 px-4 font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 transition-colors ${
                    activeTab === 'bill' ? 'text-[#111111]' : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  {activeTab === 'bill' && (
                    <motion.span
                      layoutId="activeTabPill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 26,
                      }}
                      className="absolute inset-0 bg-[#FFB703] border-2 border-[#111111]"
                    />
                  )}
                  <Receipt className="relative z-10 w-4 h-4 stroke-[2.3]" />
                  <span className="relative z-10">2026 BILL</span>
                </button>

                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'stamp'}
                  onClick={() => switchToTab('stamp')}
                  className={`relative cursor-pointer py-2.5 px-4 font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 transition-colors ${
                    activeTab === 'stamp' ? 'text-[#FAF7EE]' : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  {activeTab === 'stamp' && (
                    <motion.span
                      layoutId="activeTabPill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 26,
                      }}
                      className="absolute inset-0 bg-[#0D6E6E] border-2 border-[#111111]"
                    />
                  )}
                  <Stamp className="relative z-10 w-4 h-4 stroke-[2.3]" />
                  <span className="relative z-10">2027 STAMP</span>
                </button>
              </div>
            </div>

            {/* Tab Content Container */}
            <div className="w-full">
              <AnimatePresence mode="wait">
                {activeTab === 'bill' ? (
                  <motion.div
                    key="bill"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                  >
                    <BillTab
                      name={userName}
                      onNameChange={setUserName}
                      onPrint={handleBillPrint}
                      onGoToStamp={() => switchToTab('stamp', true)}
                      onWhatsAppShare={handleWhatsAppShare}
                      onStoryDownload={handleStoryDownload}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="stamp"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                  >
                    <StampTab
                      name={userName}
                      onNameChange={setUserName}
                      onStampCreated={handleStampCreated}
                      onWitnessSigned={handleWitnessSigned}
                      onWhatsAppShare={handleWhatsAppShare}
                      onStoryDownload={handleStoryDownload}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </main>

        <footer className="w-full border-t-2 border-[#111111] bg-white py-4 px-4 text-center">
          <p className="font-mono text-[11px] font-bold tracking-wide text-[#111111]/75">
            26 × 27 • NO LOGIN • NO TRACKING • ALL FUN, NOVELTY STAMP ONLY
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
