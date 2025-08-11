'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  Play, Pause, Volume2, VolumeX, SkipBack, SkipForward,
  StepForward, StepBack, Fullscreen
} from 'lucide-react'


const videos = [
  {
    src: "/videos/dance.mp4",
    title: "CBM TV: Episode 1"

  }
]

export default function WatchPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)

  const video = videoRef.current

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return

    const onLoadedMetadata = () => {
      setDuration(vid.duration)
      setCurrentTime(vid.currentTime)
    }

    const onTimeUpdate = () => {
      setCurrentTime(vid.currentTime)
    }

    vid.addEventListener('loadedmetadata', onLoadedMetadata)
    vid.addEventListener('timeupdate', onTimeUpdate)

    return () => {
      vid.removeEventListener('loadedmetadata', onLoadedMetadata)
      vid.removeEventListener('timeupdate', onTimeUpdate)
    }
  }, [currentIndex])

  const togglePlay = () => {
    if (!video) return
    if (video.paused) {
      video.play()
      setPlaying(true)
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!video) return
    const value = parseFloat(e.target.value)
    video.currentTime = value
    setCurrentTime(value)
  }

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!video) return
    const value = parseFloat(e.target.value)
    video.volume = value
    setVolume(value)
    setMuted(value === 0)
  }

  const toggleMute = () => {
    if (!video) return
    video.muted = !muted
    setMuted(!muted)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const skip = (seconds: number) => {
    if (!video) return
    video.currentTime += seconds
  }

  const toggleFullscreen = () => {
    if (!video) return
    const container = video.parentElement
    if (!document.fullscreenElement) {
      container?.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  const changeVideo = (dir: 'prev' | 'next') => {
    const newIndex = dir === 'prev' ? currentIndex - 1 : currentIndex + 1
    if (newIndex >= 0 && newIndex < videos.length) {
      setCurrentIndex(newIndex)
      setPlaying(false)
      setCurrentTime(0)
    }
  }

  return (
    <div className="video-player-container">
      <h2 className="video-title">{videos[currentIndex].title}</h2>

      <div className="video-wrapper"  id="cbm-player-wrapper" >
        <div className="video-box">
          <video
            ref={videoRef}
            src={videos[currentIndex].src}
            className="video-element"
            preload="metadata"
          />
        </div>

        <div className="controls">
          {/* Seek bar */}
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            className="seek-bar"
          />

          {/* Control buttons */}
          <div className="buttons-row">
            <button type="button" onClick={() => changeVideo('prev')}><StepBack /></button>
            <button type="button" onClick={() => skip(-10)}><SkipBack /></button>
            <button type="button" onClick={togglePlay}>{playing ? <Pause /> : <Play />}</button>
            <button type="button" onClick={() => skip(10)}><SkipForward /></button>
            <button type="button" onClick={() => changeVideo('next')}><StepForward /></button>

            <div className="volume-section">
              <button type="button" onClick={toggleMute}>
                {muted || volume === 0 ? <VolumeX /> : <Volume2 />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={handleVolume}
              />
            </div>

            <span className="time">{formatTime(currentTime)} / {formatTime(duration)}</span>

            <button type="button" onClick={toggleFullscreen}><Fullscreen /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
