import { useSelector } from 'react-redux';
import style from './GamersWindows.module.css';
import { gamersIdsSelector } from '@/share/store';
import { Gamer } from './Gamer';

export function GamersWindows() {
  const gamersIds = useSelector(gamersIdsSelector);

  return (
    <div className={style.column}>
      {gamersIds.map((id) => <Gamer key={id} id={id} />)}
    </div>
  );
}