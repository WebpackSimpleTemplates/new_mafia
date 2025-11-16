import { soundSelector } from "@/share/store"
import { useEffect, useState } from "react";
import { useSelector } from "react-redux"
import { Sound } from "./Sound";

export function SoundsList() {
  const sound = useSelector(soundSelector);

  const [queue, setQueue] = useState<string[]>(sound ? [ sound ] : []);
  
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ audio: true })
      // .then((stream) => stream.getTracks().forEach((t) => t.stop()));
  }, []);

  useEffect(() => {
    if (queue.at(-1) === sound) {
      return;
    }

    setQueue((q) => [...q, sound]);

    return () => {
      setTimeout(() => {
        setQueue(([, ...q]) => q);
      }, 2000);
    }
  }, [sound]);

  return (
    <>
      {queue.map((sound, id) => sound && (
        <Sound key={sound} play={id === queue.length - 1}>{sound}</Sound>
      ))}
    </>
  );
}
