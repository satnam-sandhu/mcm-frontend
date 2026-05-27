import Radio from "antd/lib/radio";
import { InputFieldBase, Text } from "atoms";
import React from "react";
import styled from "styled-components";
// import { themeGet } from '@styled-system/theme-get';

const StyledButton = styled(Radio.Button)<RadioBtnGrpProps>`
  margin-left: 0.75rem;
  border-radius: 5rem !important;
  border: none !important;
  &:before {
    display: none !important;
  }
  &.ant-radio-button-wrapper {
    background-color: ${({ theme }) =>
      `${theme.colors.grey["600"]} !important`};
    font-weight: ${({ theme }) => `${theme.fontWeights.medium} !important`};
    font-family: "Inter-Medium";
    border-radius: 5rem !important;
    border: none !important;
    & .ant-radio-button-checked {
      border-radius: 5rem !important;
      border: none !important;
      background-color: ${({ theme }) =>
        `${theme.colors.secondary["0"]} !important`};
      color: white !important;
    }
    &.ant-radio-button-wrapper-checked {
      span {
        color: white !important;
      }
    }
    &:first-child {
      margin-left: 0;
    }
  }
`;

type ItemBtnType = {
  value: any;
  label: string;
};

export interface RadioBtnGrpProps {
  label?: string;
  labelHide?: boolean;
  selectedValue?: string;
  items?: Array<ItemBtnType>;
  onChange?: (value: any) => void;
  disabled?: boolean;
}

export const RadioButtonGroup: React.FC<RadioBtnGrpProps> = ({
  label,
  items = [],
  selectedValue,
  onChange,
  disabled = false,
  ...props
}: RadioBtnGrpProps) => {
  return (
    <InputFieldBase>
      <Text
        textTransform="uppercase"
        as="label"
        fontSize="h3"
        color="primary.50"
        fontFamily="medium"
      >
        {label}
      </Text>
      <Radio.Group
        value={selectedValue}
        onChange={({ target }) => onChange && onChange(target.value)}
        disabled={disabled}
      >
        {items.map((x: ItemBtnType) => (
          <StyledButton key={x.value} value={x.value} {...props}>
            {x.label}
          </StyledButton>
        ))}
      </Radio.Group>
    </InputFieldBase>
  );
};
