import React from 'react';
import styled from 'styled-components';
import { observer } from 'mobx-react-lite';

import { HStack, TeamLogo } from '../../../components/index.js';
import { TEAM_DIRE, TEAM_RADIANT } from '../../../../lib/constants.js';

import Clock from './Clock.jsx';
import HeroList from './HeroList.jsx';
import Score from './Score.jsx';

const StyledTopbar = styled(HStack)`
  align-items: center;
  min-height: 48px;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  background: rgba(0, 0, 0, .5);

  /* ten portraits and the clock are about 860 px wide: scale the bar down on narrow screens */
  @media screen and (max-width: 900px) { zoom: .8; }
  @media screen and (max-width: 720px) { zoom: .6; }
  @media screen and (max-width: 540px) { zoom: .43; }
  @media screen and (max-width: 380px) { zoom: .36; }
`;

const Topbar = observer((props) => {
  const { game, setSelection, teams } = props;

  const radiant = teams.byID.get(TEAM_RADIANT);
  const dire = teams.byID.get(TEAM_DIRE);
  if (!radiant || !dire) {
    return null;
  }

  return (
    <StyledTopbar>
      {radiant.isProTeam && <TeamLogo alt={radiant.name} teamID={radiant.proID} />}
      <HeroList heroes={radiant.heroes} setSelection={setSelection} />
      <Score value={radiant.kills} />
      <Clock game={game} />
      <Score value={dire.kills} />
      <HeroList heroes={dire.heroes} setSelection={setSelection} />
      {dire.isProTeam && <TeamLogo alt={dire.name} teamID={dire.proID} />}
    </StyledTopbar>
  );
});

export default Topbar;
