import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IntroFlow } from "./components/screens/IntroFlow";
import { TodaysBrief } from "./components/screens/TodaysBrief";
import { DoTheWork } from "./components/screens/DoTheWork";
import { MuseFed } from "./components/screens/MuseFed";
import { MuseFedMain } from "./components/screens/MuseFedMain";
import { Archive } from "./components/screens/Archive";
import { BriefDetail } from "./components/screens/BriefDetail";
import { PROMPT_BANK, getTodaysBriefIndex } from "./data/prompts";
import {
  hasSeenOnboarding,
  setOnboardingComplete,
  getTodaysBriefData,
  setTodaysBriefData,
  getCompletedBriefs,
  addCompletedBrief,
  getBriefNumber,
  setLastCompletionTime,
  isReadyForNewBrief,
  setTodaysFood,
  getTodaysFood,
  type CompletedBrief,
} from "./utils/storage";

type Screen = "onboarding" | "todaysBrief" | "doWork" | "museFed" | "fedMain" | "archive" | "briefDetail";

const FOOD_COUNT = 9;

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("onboarding");
  const [briefIndex, setBriefIndex] = useState(0);
  const [briefNumber, setBriefNumber] = useState(1);
  const [completedBriefs, setCompletedBriefs] = useState<CompletedBrief[]>([]);
  const [selectedBrief, setSelectedBrief] = useState<CompletedBrief | null>(null);

  useEffect(() => {
    const today = new Date().toDateString();
    const todayIndex = getTodaysBriefIndex();
    const briefs = getCompletedBriefs();

    setBriefNumber(briefs.length + 1);
    setCompletedBriefs(briefs);

    if (!hasSeenOnboarding()) {
      setTodaysBriefData(today, todayIndex);
      setBriefIndex(todayIndex);
      setCurrentScreen("onboarding");
      return;
    }

    // If user has completed a brief within the last 12 hours, show fed state
    if (!isReadyForNewBrief()) {
      setCurrentScreen("fedMain");
      return;
    }

    // Ready for a new brief
    const storedBrief = getTodaysBriefData();
    if (!storedBrief || storedBrief.date !== today) {
      setTodaysBriefData(today, todayIndex);
      setBriefIndex(todayIndex);
    } else {
      setBriefIndex(storedBrief.index);
    }
    setCurrentScreen("todaysBrief");
  }, []);

  const transitionTo = (screen: Screen) => setCurrentScreen(screen);

  const handleOnboardingComplete = () => {
    setOnboardingComplete();
    transitionTo("todaysBrief");
  };

  const handleFeedMuse = () => transitionTo("doWork");

  const handleWorkComplete = (response: string) => {
    const brief = PROMPT_BANK[briefIndex];
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

    const completedBrief: CompletedBrief = {
      number: briefNumber,
      title: brief.text,
      type: brief.type,
      medium: brief.medium,
      date: dateStr,
      response,
    };

    addCompletedBrief(completedBrief);
    setCompletedBriefs(prev => [...prev, completedBrief]);
    setBriefNumber(prev => prev + 1);

    // Record completion time and assign a random food for the belly
    setLastCompletionTime();
    setTodaysFood(Math.floor(Math.random() * FOOD_COUNT));

    transitionTo("museFed");
  };

  // After the MuseFed celebration screen, go to the fed main state
  const handleBackToMuse = () => transitionTo("fedMain");

  const handleOpenArchive = () => transitionTo("archive");

  const handleCloseArchive = () => {
    // Return to fedMain if still within the 12-hour window, else todaysBrief
    if (!isReadyForNewBrief()) {
      transitionTo("fedMain");
    } else {
      transitionTo("todaysBrief");
    }
  };

  const handleOpenBriefDetail = (brief: CompletedBrief) => {
    setSelectedBrief(brief);
    transitionTo("briefDetail");
  };

  const handleCloseBriefDetail = () => transitionTo("archive");

  const handleShuffle = (newIndex: number) => setBriefIndex(newIndex);

  return (
    <div
      className="fixed inset-0 flex justify-center overflow-hidden"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <div
        className="relative h-full overflow-hidden"
        style={{ width: '100%', maxWidth: '390px' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {currentScreen === "onboarding" && (
              <IntroFlow onComplete={handleOnboardingComplete} />
            )}

            {currentScreen === "todaysBrief" && (
              <TodaysBrief
                briefIndex={briefIndex}
                briefNumber={briefNumber}
                onFeedMuse={handleFeedMuse}
                onOpenArchive={handleOpenArchive}
                onShuffle={handleShuffle}
              />
            )}

            {currentScreen === "doWork" && (
              <DoTheWork
                briefText={PROMPT_BANK[briefIndex].text}
                briefMedium={PROMPT_BANK[briefIndex].medium}
                briefDuration={PROMPT_BANK[briefIndex].duration}
                onComplete={handleWorkComplete}
              />
            )}

            {currentScreen === "museFed" && (
              <MuseFed
                briefNumber={briefNumber - 1}
                onRunAnother={handleBackToMuse}
                onSeeArchive={handleOpenArchive}
              />
            )}

            {currentScreen === "fedMain" && (
              <MuseFedMain
                completedCount={completedBriefs.length}
                foodIndex={getTodaysFood()}
                onGoToArchive={handleOpenArchive}
              />
            )}

            {currentScreen === "archive" && (
              <Archive
                completedBriefs={completedBriefs}
                onClose={handleCloseArchive}
                onGoToBrief={handleCloseArchive}
                onOpenDetail={handleOpenBriefDetail}
              />
            )}

            {currentScreen === "briefDetail" && selectedBrief && (
              <BriefDetail
                brief={selectedBrief}
                onBack={handleCloseBriefDetail}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
