'use client'

import React, { useState } from 'react'
import Footer from '../components/gmeet/Footer'
import VideoTiles from '../components/gmeet/VideoTiles'
import Sidebar from '../components/gmeet/Sidebar'
import { defaultGmeetTopic } from '../components/gmeet/gmeetPortfolio'
import { ProductTour } from '../components/tour/ProductTour'
import { GMEET_TOUR_KEY, gmeetTourSteps } from '../components/tour/tours'
import type { GmeetPanel, GmeetTopic } from '../components/gmeet/gmeetPortfolio'

const Page = () => {
    const [activePanel, setActivePanel] = useState<GmeetPanel>(null);
    const [selectedTopic, setSelectedTopic] = useState<GmeetTopic>(defaultGmeetTopic);
    const [micOn, setMicOn] = useState(true);
    const [cameraOn, setCameraOn] = useState(true);
    const [handRaised, setHandRaised] = useState(false);

    const togglePanel = (panel: Exclude<GmeetPanel, null>) => {
        setActivePanel((currentPanel) => currentPanel === panel ? null : panel);
    };

    return (
        <div className='h-dvh w-full overflow-hidden bg-[#202124]'>
            <VideoTiles
                activePanel={activePanel}
                selectedTopic={selectedTopic}
                onSelectTopic={setSelectedTopic}
                micOn={micOn}
                cameraOn={cameraOn}
                handRaised={handRaised}
            />
            <Sidebar
                activePanel={activePanel}
                onClose={() => setActivePanel(null)}
                selectedTopic={selectedTopic}
                onSelectTopic={setSelectedTopic}
            />
            <Footer
                activePanel={activePanel}
                onTogglePanel={togglePanel}
                micOn={micOn}
                cameraOn={cameraOn}
                handRaised={handRaised}
                onToggleMic={() => setMicOn((value) => !value)}
                onToggleCamera={() => setCameraOn((value) => !value)}
                onToggleHand={() => setHandRaised((value) => !value)}
            />
            <ProductTour
                storageKey={GMEET_TOUR_KEY}
                steps={gmeetTourSteps}
                delayMs={500}
                popoverClass="portfolio-tour-dark"
                buttonClassName="fixed bottom-28 left-6 z-[80] flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#1b1f27] px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#242a35]"
            />
        </div>
    )
}

export default Page
