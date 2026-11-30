'use client'
import React, { useCallback, useState } from 'react'
import Navbar from '../components/spotify/Navbar'
import Footer from '../components/spotify/Footer'
import Content from '../components/spotify/Content'
import { nowPlaying as defaultNowPlaying } from '../components/spotify/spotifyPortfolio'
import { ProductTour } from '../components/tour/ProductTour'
import { SPOTIFY_TOUR_KEY, spotifyTourSteps } from '../components/tour/tours'
import type { SpotifyAlbum, SpotifyPlaylist } from '../components/spotify/spotifyPortfolio'

const Page = () => {
  const [query, setQuery] = useState('')
  const [nowPlaying, setNowPlaying] = useState<SpotifyAlbum | SpotifyPlaylist>(defaultNowPlaying)
  const updateNowPlaying = useCallback((item: SpotifyAlbum | SpotifyPlaylist) => {
    setNowPlaying(item)
  }, [])

  return (
    <div className='h-dvh w-full bg-black overflow-hidden'>
      <Navbar query={query} onQueryChange={setQuery} />
      <Content query={query} onQueryChange={setQuery} onNowPlayingChange={updateNowPlaying} />
      <Footer nowPlaying={nowPlaying} />
      <ProductTour
        storageKey={SPOTIFY_TOUR_KEY}
        steps={spotifyTourSteps}
        delayMs={500}
        popoverClass="portfolio-tour-dark"
        buttonClassName="fixed bottom-28 left-6 z-[80] flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#1b1f27] px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#242a35]"
      />
    </div>
  )
}

export default Page
