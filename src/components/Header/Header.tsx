import { Box, Flex, Heading, HStack, Text } from "@chakra-ui/react";

export const Header = () => {
  return (
    <Box as="header" className="header" width="100%">
      <Flex
        maxWidth="1120px"
        margin="0 auto"
        alignItems="center"
        justifyContent="space-between"
      >
        <HStack spacing={2.5}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            width="34px"
            height="34px"
            borderRadius="10px"
            backgroundColor="rgba(255, 255, 255, 0.22)"
            aria-hidden="true"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21h18" />
              <path d="M5 21V10" />
              <path d="M9 21V10" />
              <path d="M15 21V10" />
              <path d="M19 21V10" />
              <path d="M12 3l9 5H3l9-5z" />
            </svg>
          </Box>
          <Heading
            as="h1"
            fontSize="xl"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            Dio Bank
          </Heading>
        </HStack>

        <HStack
          spacing={1.5}
          opacity={0.95}
          display={{ base: "none", sm: "flex" }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <Text
            fontSize="xs"
            fontWeight="600"
            letterSpacing="0.04em"
            textTransform="uppercase"
          >
            Ambiente seguro
          </Text>
        </HStack>
      </Flex>
    </Box>
  );
};
