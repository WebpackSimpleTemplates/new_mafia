import { useEffect } from "react";
import { SoundsList } from "./SpundsList";

export function Sounds() {
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ audio: true });
  }, []);

  return <SoundsList />;
}