import { FormEvent, useState } from 'react';
import {
  Box,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Stack,
  Text,
} from '@chakra-ui/react';
import { login } from '../services/login';
import { Button } from './Button';
import './Card.css';

export const Card = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    login();
  };

  return (
    <Flex
      width='100%'
      maxWidth='800px'
      direction={{ base: 'column', md: 'row' }}
      alignItems='center'
      position='relative'
    >
      {/* Painel lateral de marca inspirado na composição assimétrica */}
      <Box
        className='card-hero-wrapper'
        width={{ base: '100%', md: '320px' }}
        flexShrink={0}
        marginBottom={{ base: '-20px', md: '0' }}
      >
        <Flex
          className='card-hero-panel card-hero-mobile-bg'
          direction='column'
          justifyContent='center'
          position='relative'
          overflow='hidden'
          color='white'
          minHeight={{ base: '210px', md: '470px' }}
          paddingLeft={{ base: 8, md: 10 }}
          paddingRight={{ base: 8, md: 14 }}
          paddingY={{ base: 8, md: 12 }}
        >
          {/* Fundo vetorial com cantos arredondados e ponta angular suave (desktop) */}
          <Box
            display={{ base: 'none', md: 'block' }}
            position='absolute'
            inset='0'
            pointerEvents='none'
            aria-hidden='true'
          >
            <svg
              width='100%'
              height='100%'
              viewBox='0 0 320 470'
              preserveAspectRatio='none'
            >
              <defs>
                <linearGradient id='dioHeroGrad' x1='0%' y1='0%' x2='100%' y2='100%'>
                  <stop offset='0%' stopColor='#b24bf3' />
                  <stop offset='48%' stopColor='#9413dc' />
                  <stop offset='100%' stopColor='#650da3' />
                </linearGradient>
                <radialGradient id='dioGlowTop' cx='15%' cy='10%' r='50%'>
                  <stop offset='0%' stopColor='rgba(255,255,255,0.2)' />
                  <stop offset='100%' stopColor='rgba(255,255,255,0)' />
                </radialGradient>
                <radialGradient id='dioGlowBottom' cx='85%' cy='92%' r='45%'>
                  <stop offset='0%' stopColor='rgba(255,255,255,0.14)' />
                  <stop offset='100%' stopColor='rgba(255,255,255,0)' />
                </radialGradient>
                <clipPath id='dioChevronClip'>
                  <path d='M 18 0 L 266 0 Q 282 0 284 16 L 317 220 Q 320 235 317 250 L 284 454 Q 282 470 266 470 L 18 470 Q 0 470 0 452 L 0 18 Q 0 0 18 0 Z' />
                </clipPath>
              </defs>
              <g clipPath='url(#dioChevronClip)'>
                <rect width='320' height='470' fill='url(#dioHeroGrad)' />
                <rect width='320' height='470' fill='url(#dioGlowTop)' />
                <rect width='320' height='470' fill='url(#dioGlowBottom)' />
              </g>
            </svg>
          </Box>

          {/* Brilho geométrico sutil para mobile */}
          <Box
            display={{ base: 'block', md: 'none' }}
            position='absolute'
            top='-60px'
            left='-60px'
            width='200px'
            height='200px'
            borderRadius='full'
            backgroundColor='rgba(255, 255, 255, 0.12)'
            pointerEvents='none'
          />
          <Box
            display={{ base: 'block', md: 'none' }}
            position='absolute'
            bottom='-70px'
            right='-30px'
            width='190px'
            height='190px'
            borderRadius='full'
            backgroundColor='rgba(255, 255, 255, 0.08)'
            pointerEvents='none'
          />

          <Stack spacing={3} position='relative'>
            <Text
              fontSize='xs'
              fontWeight='700'
              letterSpacing='0.18em'
              textTransform='uppercase'
              color='rgba(255, 255, 255, 0.88)'
            >
              Conta Digital
            </Text>
            <Heading
              as='h2'
              fontSize={{ base: '2xl', md: '3xl' }}
              fontWeight='800'
              lineHeight='1.1'
              letterSpacing='-0.02em'
            >
              DIO BANK
            </Heading>
            <Text
              fontSize='sm'
              lineHeight='1.6'
              color='rgba(255, 255, 255, 0.9)'
              maxWidth='220px'
            >
              Gerencie suas finanças com segurança, agilidade e controle total
              na palma da mão.
            </Text>
            <Box
              width='36px'
              height='3px'
              borderRadius='full'
              backgroundColor='#ffa726'
              marginTop={2}
            />
          </Stack>
        </Flex>
      </Box>

      {/* Painel do formulário de login */}
      <Box
        as='form'
        onSubmit={handleSubmit}
        backgroundColor='#FFFFFF'
        borderRadius='25px'
        width='100%'
        flex='1'
        minHeight={{ base: 'auto', md: '410px' }}
        display='flex'
        flexDirection='column'
        justifyContent='center'
        position='relative'
        zIndex={1}
        marginLeft={{ base: 0, md: '-38px' }}
        paddingTop={{ base: '44px', md: '44px' }}
        paddingBottom={{ base: '36px', md: '44px' }}
        paddingLeft={{ base: 7, md: '84px' }}
        paddingRight={{ base: 7, md: '48px' }}
        boxShadow='0 24px 60px -12px rgba(101, 13, 163, 0.16), 0 8px 20px -8px rgba(0, 0, 0, 0.05)'
      >
        <Box marginBottom={8}>
          <Heading
            as='h3'
            fontSize='2xl'
            fontWeight='700'
            color='gray.700'
            letterSpacing='-0.02em'
          >
            Faça o login
          </Heading>
          <Text fontSize='sm' color='gray.500' marginTop={1.5}>
            Informe seus dados para acessar sua conta.
          </Text>
        </Box>

        <Stack spacing={6}>
          <FormControl
            _focusWithin={{
              '& label': { color: '#319795' },
            }}
          >
            <FormLabel
              htmlFor='email'
              fontSize='xs'
              fontWeight='600'
              color='gray.500'
              marginBottom={1}
              transition='color 0.2s ease'
            >
              E-mail
            </FormLabel>
            <Input
              id='email'
              type='email'
              variant='flushed'
              placeholder='seuemail@diobank.com'
              fontSize='sm'
              color='gray.800'
              borderColor='gray.200'
              focusBorderColor='#319795'
              paddingY={2}
              _placeholder={{ color: 'gray.400' }}
            />
          </FormControl>

          <FormControl
            _focusWithin={{
              '& label': { color: '#319795' },
            }}
          >
            <FormLabel
              htmlFor='password'
              fontSize='xs'
              fontWeight='600'
              color='gray.500'
              marginBottom={1}
              transition='color 0.2s ease'
            >
              Senha
            </FormLabel>
            <InputGroup>
              <Input
                id='password'
                type={showPassword ? 'text' : 'password'}
                variant='flushed'
                placeholder='Digite sua senha'
                fontSize='sm'
                color='gray.800'
                borderColor='gray.200'
                focusBorderColor='#319795'
                paddingY={2}
                paddingRight='2.5rem'
                _placeholder={{ color: 'gray.400' }}
              />
              <InputRightElement height='100%'>
                <IconButton
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  variant='ghost'
                  size='sm'
                  color='gray.400'
                  _hover={{ color: '#319795', backgroundColor: 'transparent' }}
                  onClick={() => setShowPassword((prev) => !prev)}
                  icon={
                    showPassword ? (
                      <svg
                        width='18'
                        height='18'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      >
                        <path d='M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94' />
                        <path d='M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19' />
                        <line x1='1' y1='1' x2='23' y2='23' />
                      </svg>
                    ) : (
                      <svg
                        width='18'
                        height='18'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      >
                        <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
                        <circle cx='12' cy='12' r='3' />
                      </svg>
                    )
                  }
                />
              </InputRightElement>
            </InputGroup>
          </FormControl>
        </Stack>

        <Flex
          marginTop={9}
          justifyContent={{ base: 'center', md: 'flex-start' }}
        >
          <Button type='button' onClick={login}>
            Entrar
          </Button>
        </Flex>
      </Box>
    </Flex>
  );
};