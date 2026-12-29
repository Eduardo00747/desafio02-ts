import { Box, ChakraProvider, Flex } from '@chakra-ui/react';
import { Card } from './components/Card';
import { Header } from './components/Header/Header';
import { theme } from './theme';

function App() {
  return (
    <ChakraProvider theme={theme}>
      <Flex
        direction='column'
        minHeight='100vh'
        position='relative'
        overflow='hidden'
        bgGradient='linear(135deg, #f3e8ff 0%, #e9d5ff 52%, #f5edff 100%)'
      >
        {/* Detalhes suaves de profundidade no fundo */}
        <Box
          position='absolute'
          top='-120px'
          right='-100px'
          width='420px'
          height='420px'
          borderRadius='full'
          background='radial-gradient(circle, rgba(148, 19, 220, 0.14) 0%, rgba(148, 19, 220, 0) 70%)'
          pointerEvents='none'
        />
        <Box
          position='absolute'
          bottom='-140px'
          left='-100px'
          width='420px'
          height='420px'
          borderRadius='full'
          background='radial-gradient(circle, rgba(49, 151, 149, 0.12) 0%, rgba(49, 151, 149, 0) 70%)'
          pointerEvents='none'
        />

        <Box position='relative' zIndex={3}>
          <Header />
        </Box>

        <Flex
          as='main'
          flex='1'
          alignItems='center'
          justifyContent='center'
          padding={{ base: 5, md: 10 }}
          position='relative'
          zIndex={2}
        >
          <Card />
        </Flex>
      </Flex>
    </ChakraProvider>
  );
}

export default App;
