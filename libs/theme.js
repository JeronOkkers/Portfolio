import { extendTheme } from '@chakra-ui/react'

// Colours live in CSS variables (see components/fonts.js). Chakra just points
// at those variables.
const styles = {
  global: {
    body: { bg: 'var(--paper)', color: 'var(--ink)', fontSize: 'md' },
    'h1, h2, h3, h4': { color: 'var(--ink)' }
  }
}

const components = {
  Heading: { baseStyle: { fontWeight: 400, letterSpacing: 0 } },
  Link: {
    baseStyle: {
      color: 'var(--ink)',
      textDecoration: 'underline',
      textDecorationColor: 'var(--accent)',
      textUnderlineOffset: '5px',
      _hover: { color: 'var(--accent)' }
    }
  },
  Button: {
    baseStyle: { borderRadius: '28px', fontWeight: 700 },
    variants: {
      ink: {
        bg: '#fff',
        color: '#0b1626',
        textDecoration: 'none',
        _hover: { bg: 'var(--accent)', color: '#0b1626', textDecoration: 'none' }
      },
      paper: {
        bg: 'transparent',
        color: 'var(--ink)',
        border: '1px solid #7fa2b8',
        textDecoration: 'none',
        _hover: { borderColor: 'var(--accent)', color: 'var(--accent)', textDecoration: 'none' }
      }
    }
  }
}

const fonts = {
  heading: "'Marcellus', Georgia, serif",
  body: "'Alegreya Sans', system-ui, sans-serif",
  mono: "'Alegreya Sans', system-ui, sans-serif"
}

// Alegreya Sans runs small, so every step is a little larger than Chakra's.
const fontSizes = { xs: '0.95rem', sm: '1.05rem', md: '1.18rem', lg: '1.3rem', xl: '1.42rem' }

const config = { initialColorMode: 'dark', useSystemColorMode: false }

export default extendTheme({ config, styles, components, fonts, fontSizes })
