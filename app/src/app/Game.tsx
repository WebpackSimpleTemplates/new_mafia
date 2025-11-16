import { backgroundSelector, setState, store } from "@/share/store";
import { Provider, useSelector } from "react-redux";
import style from './Game.module.css';
import { useEffect, useRef, useState, type ReactNode } from "react";
import useWebSocket from "react-use-websocket";

function Background({ children }: { children: ReactNode }) {
  const background = useSelector(backgroundSelector);

  if (!background) {
    return (
      <div className={style.loading}>
        Загрузка...
      </div>
    );
  }

  return (
    <div className={style.background} style={{ backgroundImage: `url(${background})` }}>
      {children}
    </div>
  )
}

function SyncState({ id }: { id: number }) {
  const [session, setSession] = useState(() => Math.random() * 10000 >> 0);
  const forceRef = useRef(false)

  useEffect(() => () => {
    forceRef.current = true;
  }, []);

  useWebSocket('/ws/games/' + id + '/state?session=' + session, {
    reconnectInterval: 1000,
    retryOnError: true,
    async onOpen() {
      const state = await fetch('/api/games/' + id + '/state').then((res) => res.json());

      store.dispatch(setState(state));
    },
    onMessage(event) {
      store.dispatch(setState(JSON.parse(event.data)));
    },
    onClose() {
      setTimeout(() => {
        if (!forceRef.current) {
          setSession(Math.random() * 10000 >> 0);
        }
      }, 1000);
    },
  });

  return <></>;
}

export function Game({ id }: { id: number }) {
  return (
    <Provider store={store}>
      <SyncState id={id} />
      <Background>
        <></>
      </Background>
    </Provider>
  );
}