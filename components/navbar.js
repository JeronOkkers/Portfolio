import { forwardRef } from 'react'
import NextLink from 'next/link'
import {
  Container,
  Box,
  Link,
  HStack,
  Text,
  Menu,
  MenuItem,
  MenuList,
  MenuButton,
  IconButton
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'

const links = [
  { href: '/works', label: 'Work' },
  { href: '/#now', label: 'Now' },
  { href: '/health', label: 'Health' }
]

const NavLink = ({ href, path, children }) => {
  const active = href.startsWith('/') && !href.includes('#') && (path === href || path.startsWith(href + '/'))
  return (
    <Link
      as={NextLink}
      href={href}
      scroll={false}
      textDecoration="none"
      fontSize="md"
      color={active ? 'var(--ink)' : 'var(--ink-soft)'}
      fontWeight={500}
      _hover={{ color: 'var(--ink)', textDecoration: 'none' }}
      position="relative"
      _after={
        active
          ? {
              content: '""',
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: '-6px',
              height: '2px',
              bg: 'var(--accent)'
            }
          : undefined
      }
    >
      {children}
    </Link>
  )
}

const MenuLink = forwardRef((props, ref) => <Link ref={ref} as={NextLink} {...props} />)
MenuLink.displayName = 'MenuLink'

const Navbar = ({ path }) => (
  <Box
    position="fixed"
    as="nav"
    w="100%"
    zIndex={10}
    bg="rgba(11, 22, 38, 0.94)"
  >
    <Container maxW="container.xl" px={[4, 6, 8]} py={2} display="flex" alignItems="center">
      <Link as={NextLink} href="/" textDecoration="none" _hover={{ textDecoration: 'none' }} display="flex" alignItems="center" gap={2}>
        <Text fontFamily="heading" fontSize="2xl" lineHeight={1.5} color="var(--ink)">
          Jeron Okkers
        </Text>
      </Link>

      <HStack spacing={8} ml="auto" display={{ base: 'none', md: 'flex' }}>
        {links.map(l => (
          <NavLink key={l.href} href={l.href} path={path}>
            {l.label}
          </NavLink>
        ))}
        <Link
          href="/play/pick-path.html"
          fontSize="md"
          fontWeight={500}
          textDecoration="none"
          color="var(--ink-soft)"
          _hover={{ color: 'var(--ink)', textDecoration: 'none' }}
        >
          Game
        </Link>
        <Link
          href="https://github.com/JeronOkkers"
          target="_blank"
          fontSize="md"
          fontWeight={500}
          textDecoration="none"
          color="var(--ink-soft)"
          _hover={{ color: 'var(--ink)', textDecoration: 'none' }}
        >
          GitHub
        </Link>
      </HStack>

      <HStack spacing={2} ml={{ base: 'auto', md: 0 }}>
        <Box display={{ base: 'inline-block', md: 'none' }}>
          <Menu isLazy id="navbar-menu">
            <MenuButton
              as={IconButton}
              icon={<HamburgerIcon />}
              variant="outline"
              color="var(--ink)"
              borderColor="var(--line)"
              aria-label="Menu"
              borderRadius="6px"
            />
            <MenuList bg="var(--card)" borderColor="var(--line)" borderRadius="6px">
              <MenuItem as={MenuLink} href="/" bg="transparent">Home</MenuItem>
              {links.map(l => (
                <MenuItem key={l.href} as={MenuLink} href={l.href} bg="transparent">
                  {l.label}
                </MenuItem>
              ))}
              <MenuItem as="a" href="/play/pick-path.html" bg="transparent">
                Play Pick Path
              </MenuItem>
              <MenuItem as={Link} href="https://github.com/JeronOkkers" target="_blank" bg="transparent">
                GitHub
              </MenuItem>
            </MenuList>
          </Menu>
        </Box>
      </HStack>
    </Container>
  </Box>
)

export default Navbar
