import { Box, HStack, Link, Text } from '@chakra-ui/react'

const Footer = () => (
  <Box mt={20} pt={6} borderTop="1px solid var(--line)">
    <HStack justify="space-between" flexWrap="wrap" spacing={4}>
      <Text fontSize="sm" color="var(--ink-soft)" maxW="68ch">
        © {new Date().getFullYear()} Jeron Okkers, Cape Town
      </Text>
      <Link
        href="https://github.com/JeronOkkers/Portfolio"
        target="_blank"
        fontSize="sm"
      >
        View source
      </Link>
    </HStack>
  </Box>
)

export default Footer
