import styled from 'styled-components';

import { Box, BoxProps } from 'atoms/Box';

export type GridProps = BoxProps;

export const Grid = styled(Box)<BoxProps>`
  display: grid;
`;
