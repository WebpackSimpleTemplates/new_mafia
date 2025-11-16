import { backgroundSelector } from "@/share/store";
import { useSelector } from "react-redux";
import style from './Background.module.css';
import { useEffect, useState } from "react";

export function Background() {
  const background = useSelector(backgroundSelector);

  const [current, setCurrent] = useState(background);
  const [last, setLast] = useState<string>(null);

  useEffect(() => {
    if (current !== background) {
      setCurrent(background);
      setLast(current);
    }
  }, [background, current]);

  return (
    <>
      <img src={current} className={style.background} />
      {last && <img key={last} src={last} className={style.background + ' ' + style.hide} />}
    </>
  );
}