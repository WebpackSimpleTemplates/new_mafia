import { soundVolSelector } from "@/share/store"
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux"

export function Sound({ children, play }: { children: string, play: boolean }) {
  const ref = useRef<HTMLAudioElement>(null);
  const vol = useSelector(soundVolSelector);

  useEffect(() => {
    ref.current.volume = 0;
  }, []);

  useEffect(() => {
    const target = play ? vol : 0;
    const step = Math.abs(ref.current.volume - target) / 50;

    const id = setInterval(() => {
      if (ref.current.volume > target + (step/2)) {
        ref.current.volume = Math.max(0, ref.current.volume - step);
      }

      if (ref.current.volume < target - (step/2)) {
        ref.current.volume = Math.max(0, ref.current.volume + step);
      }

      ref.current.play().catch(() => {});
    }, 20);

    return () => clearInterval(id);
  }, [play, vol]);

  return <audio ref={ref} src={children} loop autoPlay playsInline />;
}
