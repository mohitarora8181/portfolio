'use client'

import React, { useEffect, useState } from 'react'
import Navbar from '../components/youtube/Navbar'
import Sidebar from '../components/youtube/Sidebar'
import MainContent from '../components/youtube/MainContent'
import { ProductTour } from '../components/tour/ProductTour'
import { YOUTUBE_TOUR_KEY, youtubeTourSteps } from '../components/tour/tours'

const Page = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.innerWidth > 746) {
        setIsSidebarOpen(true);
      }
    }
  }, [])

  return (
    <div className='min-h-dvh w-full bg-white text-black'>
      <Navbar setIsSidebarOpen={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className='flex pt-14'>
        {isSidebarOpen && (
          <aside className='w-[220px] flex-shrink-0 p-2 pt-4 max-sm:hidden'>
            <Sidebar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          </aside>
        )}
        <main className={`${isSidebarOpen ? 'w-[calc(100%-220px)] max-sm:w-full' : 'w-full'}`}>
          <MainContent
            sidebarOpen={isSidebarOpen}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </main>
      </div>
      <ProductTour storageKey={YOUTUBE_TOUR_KEY} steps={youtubeTourSteps} delayMs={500} />
    </div>
  )
}

export default Page
