import React, { useEffect, useState } from 'react';

interface TypingAnimationProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delayBetweenWords?: number;
}

export const TypingAnimation: React.FC<TypingAnimationProps> = ({
  words,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenWords = 2000,
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullWord = words[currentWordIndex];

    if (isDeleting) {
      // Deleting effect
      timer = setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      // Typing effect
      timer = setTimeout(() => {
        setCurrentText(currentFullWord.slice(0, currentText.length + 1));
      }, typingSpeed);
    }

    // Word transition state rules
    if (!isDeleting && currentText === currentFullWord) {
      // Full word typed, delay before deleting starts
      timer = setTimeout(() => setIsDeleting(true), delayBetweenWords);
    } else if (isDeleting && currentText === '') {
      // Deleted fully, switch to next word
      setIsDeleting(false);
      setCurrentWordIndex(prev => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords]);

  return (
    <span className="inline-block min-h-[1.5em] font-mono text-blue-500 dark:text-blue-400">
      {currentText}
      <span className="animate-pulse font-light text-blue-500 dark:text-blue-400">|</span>
    </span>
  );
};
