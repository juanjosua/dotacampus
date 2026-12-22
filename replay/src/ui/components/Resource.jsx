import React, { useCallback, useState } from 'react';
import styled from 'styled-components';

import {
  abilityResourceFor,
  heroResourceFor,
  itemResourceFor,
  teamLogoResourceFor,
  unitResourceFor,
} from '../../lib/resources.js';

const StyledResource = styled.img`
  user-select: none;
`;

const Resource = (props) => {
  const { alt, src, title, onError } = props;

  const preventDragging = useCallback((e) => {
    e.preventDefault();
  }, []);

  return (
    <StyledResource
      src={src}
      draggable="false"
      // TODO: Determine alt text for these resources
      alt={alt}
      title={title}
      onError={onError}
      onDragStart={preventDragging}
    />
  );
};

const AbilityResource = React.memo((props) => {
  const { name, refname } = props;
  return <Resource alt={name} src={abilityResourceFor(refname)} title={name} />;
});

const HeroResource = React.memo((props) => {
  const { refname, variant } = props;
  return <Resource src={heroResourceFor(refname, variant)} />;
});

const ItemResource = React.memo((props) => {
  const { name, refname } = props;
  return <Resource alt={name} src={itemResourceFor(refname)} title={name} />;
});

const TeamLogoResource = React.memo((props) => {
  const { alt, teamID } = props;
  const [failed, setFailed] = useState(false);
  if (failed) return <span>{alt}</span>; // Valve has no logo for many smaller teams
  return <Resource alt={alt} src={teamLogoResourceFor(teamID)} title={alt} onError={() => setFailed(true)} />;
});

const UnitResource = React.memo((props) => {
  const { refname, variant } = props;
  const src = unitResourceFor(refname, variant);
  if (!src) return null;
  return <Resource src={src} />;
});

const UnitOrHeroResource = React.memo((props) => {
  const { unit, unit: { refname }, variant } = props;
  if (unit.type === 'hero') {
    return <HeroResource refname={refname} variant={variant} />;
  }
  return <UnitResource refname={refname} variant={variant} />;
});

export {
  AbilityResource,
  HeroResource,
  ItemResource,
  TeamLogoResource,
  StyledResource,
  UnitOrHeroResource,
  UnitResource,
};
