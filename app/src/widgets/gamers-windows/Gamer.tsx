import { useSelector } from 'react-redux';
import style from './Gamer.module.css';
import { gamersCountSelector, gamerSelector } from '@/share/store';
import { ImageStatus } from './ImageStatus';

export function Gamer({ id }: { id: number }) {
  const user = useSelector(gamerSelector(id));
  const count = useSelector(gamersCountSelector);

  let size = style.big;

  if (count > 4) {
    size = style.medium;
  }

  if (count > 8) {
    size = style.small;
  }

  if (count > 16) {
    size = style.xs;
  }

  if (!user) {
    return <></>;
  }

  return (
    <div className={style.window + ' ' + size}>
      <div className={style.username}>
        {user.username}
      </div>
      <img src={user.avatar} className={style.avatar + (user.image_status ? ' ' + style.hide : '')} />
      <ImageStatus id={id} />
    </div>
  );
}