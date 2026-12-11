import { useState } from 'react';
import { Loader } from './components/Hero/Loader.jsx';
import { Hero } from './components/Hero/Hero.jsx';
import { Statistics } from './components/Statistics/Statistics.jsx';
import { People } from './components/People/People.jsx';
import { Projects } from './components/Projects/Projects.jsx';
import { Zeroqu } from './components/Zeroqu/Zeroqu.jsx';
import { Memories } from './components/Memories/Memories.jsx';
import { Timeline } from './components/Timeline/Timeline.jsx';
import { GlobalReach } from './components/GlobalReach/GlobalReach.jsx';
import { HaloClients } from './components/Clients/HaloClients.jsx';
import { Closing } from './components/Closing/Closing.jsx';
import { LightboxProvider } from './components/shared/Lightbox.jsx';
import { ScrollProgress } from './components/shared/ScrollProgress.jsx';
import { TextReveal } from './components/ui/TextReveal.jsx';
import { interludes as i } from './data/story.js';

/**
 * The site reads as one continuous story — no navigation.
 * Prologue → eight chapters, each introduced by a scroll-linked
 * interlude → Epilogue.
 */
export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <LightboxProvider>
      <Loader onDone={() => setReady(true)} />
      <ScrollProgress />
      <main>
        <Hero ready={ready} />

        <TextReveal {...i.beforeYear} />
        <Statistics />

        <TextReveal {...i.beforePeople} />
        <People />

        <TextReveal {...i.beforeProjects} />
        <Projects />

        <TextReveal {...i.beforeZeroqu} />
        <Zeroqu />

        <TextReveal {...i.beforeMoments} />
        <Memories />

        <TextReveal {...i.beforeTimeline} />
        <Timeline />

        <GlobalReach />

        <TextReveal {...i.beforeClients} />
        <HaloClients />

        <TextReveal {...i.beforeEpilogue} />
        <Closing />
      </main>
    </LightboxProvider>
  );
}
