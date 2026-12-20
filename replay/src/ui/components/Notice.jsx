import React from 'react';
import styled, { css } from 'styled-components';

const StyledNotice = styled.p`
  color: #BBB;
  text-align: center;

  ${(props) => props.kind === 'error' && css`
    color: #e3402a;
  `}

  ${(props) => props.kind === 'warning' && css`
    color: #B08C00;
  `}
`;

const Notice = (props) => {
  const { children, kind = 'notice' } = props;
  return (
    <StyledNotice kind={kind}>
      {children}
    </StyledNotice>
  );
};

export default Notice;
