import { Button as ChakraButton } from '@chakra-ui/react';
import { MouseEventHandler, ReactNode } from 'react';

interface IButton {
  onClick: MouseEventHandler<HTMLButtonElement>;
  children?: ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

export const Button = ({
  onClick,
  children = 'Entrar',
  type = 'button',
}: IButton) => {
  return (
    <ChakraButton
      type={type}
      onClick={onClick}
      colorScheme='teal'
      bgGradient='linear(to-r, #38B2AC, #319795)'
      color='white'
      borderRadius='full'
      height='46px'
      minWidth='176px'
      paddingX='36px'
      fontSize='xs'
      fontWeight='700'
      letterSpacing='0.1em'
      textTransform='uppercase'
      boxShadow='0 12px 24px -6px rgba(49, 151, 149, 0.55)'
      transition='all 0.2s ease'
      _hover={{
        bgGradient: 'linear(to-r, #319795, #2C7A7B)',
        transform: 'translateY(-1px)',
        boxShadow: '0 16px 28px -6px rgba(49, 151, 149, 0.65)',
      }}
      _active={{
        transform: 'translateY(0)',
        boxShadow: '0 8px 16px -4px rgba(49, 151, 149, 0.5)',
      }}
      _focusVisible={{
        boxShadow:
          '0 0 0 3px rgba(56, 178, 172, 0.45), 0 12px 24px -6px rgba(49, 151, 149, 0.55)',
      }}
    >
      {children}
    </ChakraButton>
  );
};
