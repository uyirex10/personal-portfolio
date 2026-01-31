import { useEffect, useState } from 'react'

/**
 * @param {string[]} words - Array of strings to cycle through
 * @param {number} [typingSpeed=80] - ms per character when typing
 * @param {number} [pauseMs=1500] - ms to pause on full word before deleting
 */
export function useTypingEffect(words, typingSpeed = 80, pauseMs = 1500) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const word = words[index] ?? ''
  const displayText = word.slice(0, subIndex)

  useEffect(() => {
    if (words.length === 0) return

    if (isPaused) {
      const id = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, pauseMs)
      return () => clearTimeout(id)
    }

    if (isDeleting) {
      if (subIndex === 0) {
        setIsDeleting(false)
        setIndex((i) => (i + 1) % words.length)
        return
      }
      const id = setTimeout(() => setSubIndex((s) => s - 1), typingSpeed / 2)
      return () => clearTimeout(id)
    }

    if (subIndex < word.length) {
      const id = setTimeout(() => setSubIndex((s) => s + 1), typingSpeed)
      return () => clearTimeout(id)
    }

    setIsPaused(true)
  }, [words, index, subIndex, isDeleting, isPaused, word, typingSpeed, pauseMs])

  return { displayText, isDeleting: isDeleting || isPaused }
}
