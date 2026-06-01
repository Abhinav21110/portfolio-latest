import { useEffect, useState, useRef } from "react";

interface TypewriterProps {
  words: string[];
  className?: string;
  speed?: number;
  deleteSpeed?: number;
  pause?: number;
}

export const TypewriterEffect = ({
  words,
  className = "",
  speed = 80,
  deleteSpeed = 45,
  pause = 1800,
}: TypewriterProps) => {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const tick = () => {
      if (!isDeleting) {
        if (displayed.length < currentWord.length) {
          setDisplayed(currentWord.slice(0, displayed.length + 1));
          timerRef.current = setTimeout(tick, speed);
        } else {
          timerRef.current = setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(currentWord.slice(0, displayed.length - 1));
          timerRef.current = setTimeout(tick, deleteSpeed);
        } else {
          setIsDeleting(false);
          setWordIndex((i) => i + 1);
        }
      }
    };

    timerRef.current = setTimeout(tick, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timerRef.current);
  }, [displayed, isDeleting, wordIndex, words, speed, deleteSpeed, pause]);

  return (
    <span className={className}>
      {displayed}
      <span className="typewriter-cursor" />
    </span>
  );
};
