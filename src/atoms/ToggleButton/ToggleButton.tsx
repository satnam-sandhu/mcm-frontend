import React, { FC } from 'react';
import styled from 'styled-components';

import { Box } from 'atoms/Box';

const StyledBox = styled(Box)`
  position: relative;
  display: inline-block;
  width: 48px;
  height: 27px;

  input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  span {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${(prop) => prop.theme.colors.grey[300]};
    -webkit-transition: 0.4s;
    transition: 0.4s;
  }

  span:before {
    position: absolute;
    content: '';
    height: 20px;
    width: 20px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    -webkit-transition: 0.4s;
    transition: 0.4s;
  }

  input:checked + span {
    background-color: ${(prop) => prop.theme.colors.secondary[50]};
  }

  input:focus + span {
    box-shadow: 0 0 1px ${(prop) => prop.theme.colors.secondary[50]};
  }

  input:checked + span:before {
    transform: translateX(21px);
  }

  span {
    border-radius: 34px;
  }

  span:before {
    border-radius: 50%;
  }
`;

export type ToggleButtonProps = {
  name?: string;
  value?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const ToggleButton: FC<ToggleButtonProps> = ({ name, value, onChange }) => {
  return (
    <StyledBox as="label">
      <Box as="input" type="checkbox" name={name} checked={value} onChange={onChange} />
      <Box as="span" />
    </StyledBox>
  );
};
