import Head from 'next/head'
import Navbar from '../navbar'
import Footer from '../footer'
import { Box, Container } from '@chakra-ui/react'

const description =
  'Jeron Okkers, developer in Cape Town, who looks after warehouse systems by day and builds apps and games after hours.'

const Main = ({ children, router }) => {
  const isHome = router.pathname === '/'
  return (
    <Box as="main" pb={8}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta name="author" content="Jeron Okkers" />
        <meta property="og:site_name" content="Jeron Okkers" />
        <meta property="og:type" content="website" />
        <meta property="og:description" content={description} />
        <meta name="twitter:card" content="summary" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <title>Jeron Okkers, developer</title>
      </Head>

      <Navbar path={router.asPath} />

      {/* the home page runs edge to edge and sets its own containers */}
      {isHome ? (
        children
      ) : (
        <Container maxW={router.pathname === '/works' ? 'container.xl' : 'container.md'} pt={28} px={[4, 6, 8]}>
          {children}
        </Container>
      )}
      <Container maxW="container.xl" px={[4, 6, 8]}>
        <Footer />
      </Container>
    </Box>
  )
}

export default Main
