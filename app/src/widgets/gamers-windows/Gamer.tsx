import { useSelector } from 'react-redux';
import style from './Gamer.module.css';
import { gamerSelector } from '@/share/store';

export function Gamer({ id }: { id: number }) {
  const user = useSelector(gamerSelector(id));

  if (!user) {
    return <></>;
  }

  return (
    <div className={style.window}>
      <img src={user.avatar} className={style.avatar} />
    </div>
  );
}