'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ValentinesDayPage() {
  const [showCelebration, setShowCelebration] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const noButtonRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Track mouse position globally (with throttling to reduce updates)
  useEffect(() => {
    let lastUpdate = 0
    const throttleDelay = 100 // Update every 100ms max

    const handleMouseMove = (e: MouseEvent) => {
      if (showCelebration) return

      const now = Date.now()
      if (now - lastUpdate < throttleDelay) return
      lastUpdate = now

      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [showCelebration])

  // Move NO button away from mouse cursor
  useEffect(() => {
    if (showCelebration || !noButtonRef.current) return

    const buttonRect = noButtonRef.current.getBoundingClientRect()
    const buttonCenterX = buttonRect.left + buttonRect.width / 2
    const buttonCenterY = buttonRect.top + buttonRect.height / 2

    // Calculate distance between mouse and button center
    const distanceX = mousePosition.x - buttonCenterX
    const distanceY = mousePosition.y - buttonCenterY
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY)

    // Define proximity threshold - when mouse gets this close, button moves
    const proximityThreshold = 150

    if (distance < proximityThreshold && distance > 0) {
      // Calculate direction away from mouse
      const directionX = -distanceX / distance
      const directionY = -distanceY / distance

      // Move distance - closer mouse = bigger move
      const moveAmount = (1 - distance / proximityThreshold) * 80

      let newX = noButtonPosition.x + directionX * moveAmount
      let newY = noButtonPosition.y + directionY * moveAmount

      // Get viewport dimensions
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight

      // Calculate button size
      const buttonWidth = buttonRect.width
      const buttonHeight = buttonRect.height

      // Original button position (when x=0, y=0)
      const originalLeft = buttonRect.left - noButtonPosition.x
      const originalTop = buttonRect.top - noButtonPosition.y

      // Calculate screen boundaries to keep button visible
      const minX = Math.max(-150, -originalLeft) // Can't go off left edge
      const maxX = Math.min(150, viewportWidth - originalLeft - buttonWidth) // Can't go off right edge
      const minY = Math.max(-150, -originalTop) // Can't go off top edge
      const maxY = Math.min(150, viewportHeight - originalTop - buttonHeight) // Can't go off bottom edge

      newX = Math.max(minX, Math.min(newX, maxX))
      newY = Math.max(minY, Math.min(newY, maxY))

      setNoButtonPosition({ x: newX, y: newY })
    }
  }, [mousePosition, noButtonPosition, showCelebration])

  const handleYesClick = () => {
    setShowCelebration(true)
    createConfetti()
  }

  const createConfetti = () => {
    const colors = ['#ff6b6b', '#ff8787', '#fa5252', '#fcc2d7', '#ffec99', '#69db7c', '#4dabf7']
    
    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div')
        confetti.style.cssText = `
          position: fixed;
          width: ${Math.random() * 10 + 5}px;
          height: ${Math.random() * 10 + 5}px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          left: ${Math.random() * 100}vw;
          top: -20px;
          border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
          pointer-events: none;
          z-index: 9999;
          animation: fall ${Math.random() * 3 + 2}s linear forwards;
        `
        document.body.appendChild(confetti)
        
        setTimeout(() => confetti.remove(), 5000)
      }, i * 30)
    }
  }

  // Add confetti animation style
  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `
      @keyframes fall {
        to {
          transform: translateY(100vh) rotate(720deg);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-pink-200 flex flex-col relative overflow-hidden">
      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <AnimatePresence mode="wait">
          {!showCelebration ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-8 max-w-lg w-full"
            >
              {/* GIF Display */}
              <div>
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50 bg-white/20 backdrop-blur-sm">
                  <img
                    src="/upload/dudu.gif"
                    alt="Dudu gif"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Question Text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center space-y-4"
              >
                <h1 className="text-2xl md:text-3xl font-bold text-red-700 leading-relaxed">
                  ကိုကို့ရဲ့ Valentine's Day ဖြစ်ပေးမှာလား ကလေးလေး
                </h1>
                <p className="text-lg md:text-xl text-pink-600">
                  Will you be my Valentine? 💖
                </p>
              </motion.div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-6 items-center justify-center relative"
                style={{ minHeight: '80px' }}
              >
                {/* YES Button */}
                <motion.button
                  onClick={handleYesClick}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  YES 💝
                </motion.button>

                {/* NO Button - Runaway Effect */}
                <motion.button
                  ref={noButtonRef}
                  animate={{ x: noButtonPosition.x, y: noButtonPosition.y }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="px-4 py-3 bg-gray-400 text-white font-bold rounded-full shadow-lg select-none flex items-center gap-2"
                >
                  <span>NO</span>
                  <img src="/upload/dudu.png" alt="Dudu" className="w-8 h-8 object-contain" />
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="flex flex-col items-center gap-8 max-w-2xl w-full text-center"
            >
              {/* Celebration Emoji */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 360, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-8xl md:text-9xl"
              >
                💕
              </motion.div>

              {/* Success Message */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
              >
                <h1 className="text-3xl md:text-5xl font-bold text-red-700">
                  ချစ်တဲ့ကလေးလေး! 💖
                </h1>
                <p className="text-xl md:text-2xl text-pink-600">
                  I Love You! You're the best thing that ever happened to me!
                </p>
              </motion.div>

              {/* Couple Photo Placeholder */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="relative"
              >
                <div className="w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-2xl border-8 border-white/50 bg-white/30 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center p-8 space-y-4">
                    <div className="text-6xl">👫</div>
                    <p className="text-lg text-gray-600">
                      Your couple photo will appear here!
                    </p>
                    <p className="text-sm text-gray-500">
                      (သင့်နှင့်သင့်ကောင်မလေးရဲ့ဓာတ်ပုံကို ဤနေရာတွင်ထည့်သွင်းနိုင်ပါသည်)
                    </p>
                  </div>
                </div>
                
                {/* Decorative hearts around the photo */}
                <motion.div
                  className="absolute -top-4 -left-4 text-4xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  💕
                </motion.div>
                <motion.div
                  className="absolute -top-4 -right-4 text-4xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                >
                  💖
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -left-4 text-4xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                >
                  💗
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -right-4 text-4xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 }}
                >
                  💝
                </motion.div>
              </motion.div>

              {/* Additional love messages */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="space-y-2 text-pink-700 font-medium"
              >
                <p className="text-lg">❤️ You make my heart smile</p>
                <p className="text-lg">💕 Every moment with you is precious</p>
                <p className="text-lg">🌹 You're my forever valentine</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-4 text-center text-pink-700/70 text-sm">
        <p>Made with 💖 for my special someone</p>
      </footer>
    </div>
  )
}
