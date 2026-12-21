import React, { useState } from 'react';
import styled from 'styled-components';
import { useHistory, useLocation, useParams } from 'react-router-dom';

import Replay from '../../lib/replay/Replay.js';
import ReplayView from '../replay/ReplayView.jsx';
import db from '../../lib/database/index.js';
import { ErrorBoundary, Icon, Link } from '../components/index.js';
import { useAsyncEffect, useTitle } from '../hooks/index.js';

const StyledCloseLink = styled(Link)`
  position: absolute;
  top: 16px;
  right: 15px;
  z-index: 5;

  /* the hero bar is centred at the top: on medium screens it reaches the corner, so the links sit above the timeline */
  @media screen and (min-width: 601px) and (max-width: 1440px) {
    top: auto;
    bottom: 64px;
  }

  @media screen and (max-width: 600px) {
    top: 26px;
    font-size: .85rem;
  }

  i {
    position: relative;
    top: 1px;
  }
`;

const StyledMatchPage = styled.div`
  /* a full-screen app: the map pans inside, the page itself never scrolls */
  position: fixed;
  inset: 0;
  overflow: hidden;
  text-shadow: 1px 1px 1px #111,
               -1px 1px 1px #111,
               1px -1px 1px #111,
               -1px -1px 1px #111;
`;

const MatchPage = () => {
  const history = useHistory();
  const { id } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const startAt = query.has('t') ? +query.get('t') : null;
  const focusSlot = query.has('p') ? +query.get('p') : null;
  const isMatchID = /^\d+$/.test(id);

  const [replay, setReplay] = useState(null);

  useTitle(`Match ${id}`);
  useAsyncEffect(async () => {
    // TODO: Errors thrown here are not caught/handled
    let match;
    if (isMatchID) {
      match = await db.models.Match.query.get({ matchID: +id });
    } else {
      match = await db.models.Match.query.get({ uuid: id });
    }
    if (!match) {
      if (isMatchID) {
        // Forward the user to a pre-filled 'Find match by ID'-modal
        history.push(`/matches/find/${id}`);
      } else {
        history.push('/');
      }
      return;
    }

    const buffer = await match.replay.blob.arrayBuffer();
    setReplay(new Replay(buffer, { patch: match.patch }));
  }, () => {
    // TODO: Dispose of replay
  }, [id, isMatchID]);

  if (!replay) {
    return null;
  }

  return (
    <StyledMatchPage>
      <StyledCloseLink to="/">
        <Icon name="times" /> Close Replay
      </StyledCloseLink>
      <StyledCloseLink to={`/matches/${id}/report`} style={{ right: '140px' }}>
        Coach report
      </StyledCloseLink>

      <ErrorBoundary context="replay">
        <ReplayView replay={replay} startAt={startAt} focusSlot={focusSlot} />
      </ErrorBoundary>
    </StyledMatchPage>
  );
};

const SafeMatchPage = () => (
  <ErrorBoundary context="database">
    <MatchPage />
  </ErrorBoundary>
);

export default SafeMatchPage;
