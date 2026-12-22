import { ChakraProvider } from '@chakra-ui/react'
import theme from '../libs/theme'

// The site has one look, so ignore any light/dark choice an earlier version
// saved in the visitor's cookies.
const alwaysDark = { type: 'cookie', ssr: true, get: () => 'dark', set: () => {} }

export default function Chakra({ children }) {
  return (
    <ChakraProvider theme={theme} colorModeManager={alwaysDark}>
      {children}
    </ChakraProvider>
  )
}
