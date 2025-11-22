import { useSelector } from 'react-redux';
import { gamerSelector } from '@/share/store';
import { useEffect, useRef, useState } from 'react';
import style from './ImageStatus.module.css';

function Item({ src, open, noShowAnimation }: { src: string, open: boolean, noShowAnimation?: boolean }) {
  const [noAnimation] = useState(noShowAnimation);

  if (!src) {
    return <></>;
  }

  return (
    <img
      src={src}
      className={style.image
        + (open && !noAnimation ? ' ' + style.show : '')
        + (!open ? ' ' + style.hide : '')
      }
    />
  );
}

export function ImageStatus({ id }: { id: number }) {
  const { image_status } = useSelector(gamerSelector(id));

  const [queue, setQueue] = useState<string[]>([image_status]);

  const [isFirstRender, setIsFirstRender] = useState(true);

  useEffect(() => {
    if (queue.at(-1) === image_status) {
      return;
    }

    setQueue((q) => [...q, image_status]);
    setIsFirstRender(false);

    return () => {
      setTimeout(() => {
        setQueue(([, ...q]) => q);
      }, 150);
    }
  }, [image_status]);

  return (
    <>
      {queue.map((src, id) => (
        <Item key={src} src={src} open={id === queue.length - 1} noShowAnimation={isFirstRender} />
      ))}
    </>
  );
}
