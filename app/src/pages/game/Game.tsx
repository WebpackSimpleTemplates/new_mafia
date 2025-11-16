import { setState, store } from "@/share/store";
import { Provider } from "react-redux";
import useWebSocket from "react-use-websocket";
import { useState } from "react";
import { Sounds } from "@/widgets/sounds";
import { Background } from "@/widgets/background";
import { GamersWindows } from "@/widgets/gamers-windows";
import style from './Game.module.css';

function SyncState({ id }: { id: number }) {
  const [session, setSession] = useState(() => Math.random() * 100000 >> 0);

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
    onClose(event) {
      if (event.code !== 1005) {
        setTimeout(() => setSession(Math.random() * 100000 >> 0), 1000);
      }
    },
  });

  return <></>;
}

export function Game({ id }: { id: number }) {
  return (
    <Provider store={store}>
      <SyncState id={id} />
      <Sounds />
      <Background />
      <div className={style.game}>
        <GamersWindows />
      </div>
    </Provider>
  );
}