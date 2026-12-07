import { useEffect, useRef, useState } from 'react';
import { PROFILE } from './data/portfolioData';
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';
import LightboxModal from './components/LightboxModal';
import DocumentModal from './components/DocumentModal';
import Footer from './components/Footer';
import HomeTab from './components/tabs/HomeTab';
import CourseSubjectTab from './components/tabs/CourseSubjectTab';
import ActivitiesTab from './components/tabs/ActivitiesTab';
import ActivityDetailView from './components/tabs/ActivityDetailView';
import ReflectionTab from './components/tabs/ReflectionTab';
import AboutAuthorTab from './components/tabs/AboutAuthorTab';

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return 'home';
  if (
    raw === 'home' ||
    raw === 'course' ||
    raw === 'activities' ||
    raw === 'reflection' ||
    raw === 'author' ||
    /^activity\/\d{2}$/.test(raw)
  ) {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState(parseHashRoute);

  // Audio player state (persists across all routes)
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Modals
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });
  const [activeDoc, setActiveDoc] = useState(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onMeta = () => setDuration(audio.duration || 0);
    const onEnded = () => setIsPlaying(false);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const navigate = (nextRoute) => {
    const targetHash = `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !isMuted;
    audio.muted = next;
    setIsMuted(next);
  };

  const handleSeek = (val) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = val;
    setCurrentTime(val);
  };

  const openImage = (items, index) => {
    setLightboxState({ items, index });
  };

  const activeSection = route.startsWith('activity/') ? 'activities' : route;
  const activityDetailMatch = route.match(/^activity\/(\d{2})$/);

  return (
    <div className="relative flex min-h-screen flex-col text-[#1C102B]">
      {/* Fixed Paper-Grain Texture Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#5B21B6] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Persistent Audio Element */}
      <audio ref={audioRef} src={PROFILE.song.src} loop preload="metadata" />

      <Navbar
        activeSection={activeSection}
        onNavigate={navigate}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
      />

      <main id="main-content" className="flex-1">
        {route === 'home' && (
          <HomeTab
            onNavigate={navigate}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            onOpenImage={openImage}
          />
        )}
        {route === 'course' && <CourseSubjectTab onNavigate={navigate} />}
        {route === 'activities' && <ActivitiesTab onNavigate={navigate} />}
        {activityDetailMatch && (
          <ActivityDetailView
            key={activityDetailMatch[1]}
            activityNumber={activityDetailMatch[1]}
            onNavigate={navigate}
            onOpenImage={openImage}
            onOpenDoc={setActiveDoc}
          />
        )}
        {route === 'reflection' && <ReflectionTab onNavigate={navigate} />}
        {route === 'author' && <AboutAuthorTab onOpenImage={openImage} />}
      </main>

      <Footer onNavigate={navigate} />

      <MusicPlayer
        isPlaying={isPlaying}
        isMuted={isMuted}
        currentTime={currentTime}
        duration={duration}
        onTogglePlay={handleTogglePlay}
        onToggleMute={handleToggleMute}
        onSeek={handleSeek}
      />

      <LightboxModal
        items={lightboxState.items}
        index={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: null })}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) => ({ ...prev, index: nextIdx }))
        }
      />

      <DocumentModal doc={activeDoc} onClose={() => setActiveDoc(null)} />
    </div>
  );
}
