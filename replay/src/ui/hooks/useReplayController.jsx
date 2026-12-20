import { useCallback, useEffect, useState } from 'react';

import { GAME_PHASE } from '../../lib/constants.js';

import useDebugging from './useDebugging.jsx';
import useInterval from './useInterval.jsx';

const useReplayController = (replay, { startAt = null, focusSlot = null } = {}) => {
  const [freeCamera, setFreeCamera] = useState({
    relX: 0, relY: 0, width: 0, height: 0,
  });
  const [cameraID, setCameraID] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectionID, setSelectionID] = useState(null);

  const isFreeCamera = cameraID === -1;
  const camera = isFreeCamera ? freeCamera : replay?.players.get(cameraID)?.camera;

  // TODO: Replay clean-up on component unmount
  useEffect(() => {
    replay.on('warn', console.warn); // eslint-disable-line no-console
    replay.start();

    // Jump to the pre-game (skipping any draft) and a few ticks more to ensure
    // heroes are assigned to all players
    replay.jumpTo(GAME_PHASE.PRE_GAME);
    replay.seek(replay.tick + replay.ticksPerSecond);

    // Deep link from the coach report (?t=<game seconds>&p=<player slot>): jump close by tick, then step to the second
    if (startAt !== null) {
      replay.jumpTo(GAME_PHASE.GAME_IN_PROGRESS);
      const horn = replay.tick - (replay.game.clockTime || 0) * replay.ticksPerSecond;
      const target = Math.round(horn + startAt * replay.ticksPerSecond);
      if (target - replay.tick > 1000) replay.jump(target);
      for (let i = 0; i < 5000 && replay.parser.parsing && (replay.game.clockTime ?? -Infinity) < startAt; i++) {
        replay.seek(replay.tick + replay.ticksPerSecond);
      }
    }
    if (focusSlot !== null) {
      const player = replay.players.find((p) => p.isPlayer && p.slot === focusSlot);
      if (player) setCameraID(player.id);
    }
  }, [replay]);

  // Replay files seem to (mostly) hop over every other tick, so decrease the
  // tick rate by a factor two
  useInterval(() => {
    replay.step(2);
  }, replay && playing ? replay.ticksPerSecond * 2 * (1 / playbackSpeed) : null);

  const selectedUnit = replay?.units.find((u) => u.handle === selectionID);

  const requestTick = useCallback((target) => {
    // TODO: Remove this optimization once `jump` is optimized and not broken
    const diff = target - replay.tick;
    if (diff < 1000) {
      replay.seek(target);
    } else {
      replay.jump(target);
    }
  }, [replay]);

  const setSelection = useCallback((id) => {
    if (id === selectionID && isFreeCamera) {
      setFreeCamera((current) => ({
        ...current,
        relX: selectedUnit.position.relX,
        relY: selectedUnit.position.relY,
      }));
    }
    setSelectionID(id);
  }, [isFreeCamera, selectionID, selectedUnit, setFreeCamera, setSelectionID]);

  useDebugging(replay, selectedUnit);

  return {
    camera,
    cameraID,
    isFreeCamera,
    playbackSpeed,
    playing,
    requestTick,
    selectedUnit,
    setCameraID,
    setFreeCamera,
    setPlaybackSpeed,
    setPlaying,
    setSelection,
  };
};

export default useReplayController;
