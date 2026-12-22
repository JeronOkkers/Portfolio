import NextLink from 'next/link'
import { Box, Button, Container, Grid, GridItem, Heading, HStack, Link, SimpleGrid, Text } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import SectionHeading from '../components/section-heading'
import Paragraph from '../components/paragraph'
import HeroArt from '../components/hero-art'
import { ProjectCard } from '../components/project-card'
import { featured } from '../data/projects'

const now = [
  {
    title: 'Working in warehouse IT',
    body: 'First dedicated IT support person at a Cape Town distribution centre, and superuser of its warehouse system. I fix what breaks and build what is missing.'
  },
  {
    title: 'Building StatNav',
    body: 'A mobile and web platform for scheduling and tracking field staff at marketing activations.',
    href: '/works/statnav'
  },
  {
    title: 'Studying after hours',
    body: 'SQL in depth for work, Python by hand, and Neovim so I can do both without touching the mouse.'
  }
]

const learned = [
  {
    title: 'Running a project end to end',
    body: 'Proposal, mockups, sign-off, build, handover. The Order Tracker has decision records and a runbook, so it does not depend on me.'
  },
  {
    title: 'SQL on a system people are using',
    body: 'Read-only first, test copy second, live last. I learned to refresh a reporting table in small steps instead of running heavy queries on the live database.'
  },
  {
    title: 'ASP.NET Core outside the classroom',
    body: 'A web app with sign-in, a service account and a health page, running on a small server that starts itself.'
  },
  {
    title: 'Keeping track of change',
    body: 'I moved my warehouse system changes out of folders and a spreadsheet and into Git on Azure DevOps.'
  },
  {
    title: 'Networks, the hard way',
    body: 'Scanners dropping off Wi-Fi, address conflicts, access points and remote access over Tailscale.'
  },
  {
    title: 'Two new kinds of app',
    body: 'An Android launcher in Kotlin and Jetpack Compose, and a 3D browser game in Three.js.'
  }
]

const path = [
  { year: '2005', text: 'Born in Cape Town.' },
  { year: '2020', text: 'Decided I wanted to build software and started teaching myself to code.' },
  { year: '2024', text: 'Started a BSc in Computer Science (Application Development) at Varsity College, now Emeris.' },
  { year: '2026', text: 'Went from packing orders to being the distribution centre’s first dedicated IT support person.' }
]

const toolkit = {
  Languages: 'C#, SQL, JavaScript, TypeScript, Python, Java, Kotlin, PowerShell',
  Frameworks: 'ASP.NET Core, Next.js, React, React Native, Jetpack Compose, Three.js',
  'Data and platforms': 'SQL Server, SSRS, Supabase, PostgreSQL, Docker, Azure DevOps',
  'On the job': 'Warehouse systems, API integrations, label printers, scanners, networking'
}

const Hero = () => (
  <Box position="relative" overflow="hidden">
    <Container
      position="relative"
      zIndex={1}
      maxW="container.xl"
      px={[4, 6, 8]}
      pt={{ base: 20, sm: 28, lg: 40 }}
      minH={{ lg: 'min(860px, 96vh)' }}
    >
      <Heading as="h1" fontSize={{ base: 'clamp(1.9rem, 9vw, 3.2rem)', xl: '4.2rem' }} lineHeight={1.12} maxW="10.5em" mb={{ base: 3, sm: 5 }}>
        Somebody has to know where everything is
      </Heading>
      <Text fontSize={{ base: 'md', sm: 'lg', lg: '1.45rem' }} lineHeight={1.45} maxW="29em" mb={{ base: 5, sm: 8 }}>
        I&apos;m Jeron, a developer in Cape Town. By day I look after the systems
        in a warehouse. After hours it&apos;s apps, games and a lot of anime.
      </Text>
      <HStack spacing={3}>
        <Button as={NextLink} href="/works" variant="ink" h={{ base: '48px', sm: '54px' }} px={{ base: 5, sm: 7 }} fontSize={{ base: 'md', sm: 'lg' }}>
          See my work
        </Button>
        <Button as="a" href="/play/pick-path.html" variant="paper" bg="rgba(11, 22, 38, 0.7)" h={{ base: '48px', sm: '54px' }} px={{ base: 5, sm: 7 }} fontSize={{ base: 'md', sm: 'lg' }}>
          Play the game
        </Button>
      </HStack>
    </Container>
    <HeroArt
      position={{ base: 'relative', lg: 'absolute' }}
      inset={{ lg: 0 }}
      mt={{ base: 3, lg: 0 }}
      h={{ base: '300px', sm: '420px', md: '500px', lg: 'auto' }}
    />
  </Box>
)

const Home = () => {
  const [lead, ...rest] = featured

  return (
    <Layout>
      <Hero />

      <Container maxW="container.xl" px={[4, 6, 8]} pt={{ base: 16, md: 24 }}>
        <Box as="section" mb={{ base: 20, md: 28 }}>
          <SectionHeading>Things I&apos;ve built</SectionHeading>
          <Grid templateColumns={{ base: '1fr', md: '1fr 1fr', lg: 'repeat(3, 1fr)' }} columnGap={8} rowGap={12}>
            <GridItem colSpan={{ base: 1, md: 2 }} rowSpan={{ base: 1, lg: 2 }}>
              <ProjectCard project={lead} big />
            </GridItem>
            {rest.map(p => (
              <GridItem key={p.slug}>
                <ProjectCard project={p} />
              </GridItem>
            ))}
          </Grid>
          <Button as={NextLink} href="/works" variant="paper" size="lg" mt={12}>
            See all projects
          </Button>
        </Box>

        <Box as="section" id="now" scrollMarginTop="90px" mb={{ base: 20, md: 28 }}>
          <SectionHeading>What I&apos;m doing now</SectionHeading>
          <SimpleGrid columns={[1, 1, 3]} spacing={{ base: 8, md: 10 }}>
            {now.map(item => (
              <Box key={item.title} borderTop="1px solid var(--line)" pt={4}>
                <Text as="h3" fontFamily="heading" fontSize="2xl" lineHeight={1.2} mb={2}>
                  {item.href ? (
                    <Link as={NextLink} href={item.href}>
                      {item.title}
                    </Link>
                  ) : (
                    item.title
                  )}
                </Text>
                <Text color="var(--ink-soft)" lineHeight={1.55}>
                  {item.body}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      </Container>

      <Box as="section" bg="var(--card)" py={{ base: 14, md: 20 }} mb={{ base: 20, md: 28 }}>
        <Container maxW="container.xl" px={[4, 6, 8]}>
          <Heading as="h2" fontSize={['3xl', '4xl', '5xl']} lineHeight={1.2} mb={10}>
            What 2026 taught me
          </Heading>
          <SimpleGrid columns={[1, 2, 3]} columnGap={10} rowGap={9}>
            {learned.map(l => (
              <Box key={l.title}>
                <Text as="h3" fontSize="xl" fontWeight={700} lineHeight={1.3} mb={1}>
                  {l.title}
                </Text>
                <Text color="var(--ink-soft)" lineHeight={1.55}>{l.body}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Container maxW="container.xl" px={[4, 6, 8]}>
        <SimpleGrid as="section" columns={[1, 1, 2]} spacing={{ base: 16, md: 20 }} mb={{ base: 20, md: 28 }}>
          <Box>
            <SectionHeading>About me</SectionHeading>
            <Paragraph>
              I started out packing orders and kept noticing small things in the
              system that slowed everyone down, so I offered to fix them. Now I
              look after the scanners, printers, network and warehouse system at
              a distribution centre in Cape Town, and build the tools that take
              manual work off the people around me.
            </Paragraph>
            <Paragraph>
              Being that close to the floor shaped how I build. I like software
              that solves one everyday problem and keeps working when it gets
              busy.
            </Paragraph>
            <Paragraph>
              After hours it&apos;s art, music, drawing, anime and calisthenics.
              My <Link as={NextLink} href="/health">health page</Link> keeps me
              honest about the last one.
            </Paragraph>
          </Box>
          <Box>
            <SectionHeading>How I got here</SectionHeading>
            {path.map(p => (
              <Grid key={p.year} templateColumns="88px 1fr" gap={4} py={4} borderTop="1px solid var(--line)">
                <Text fontFamily="heading" fontSize="2xl" lineHeight={1.2}>
                  {p.year}
                </Text>
                <Text color="var(--ink-soft)" lineHeight={1.55}>
                  {p.text}
                </Text>
              </Grid>
            ))}
          </Box>
        </SimpleGrid>

        <SimpleGrid as="section" columns={[1, 1, 2]} spacing={{ base: 16, md: 20 }}>
          <Box>
            <SectionHeading>What I work with</SectionHeading>
            {Object.entries(toolkit).map(([group, items]) => (
              <Box key={group} mb={5}>
                <Text as="h3" fontWeight={700} fontSize="lg">
                  {group}
                </Text>
                <Text color="var(--ink-soft)" lineHeight={1.55}>
                  {items}
                </Text>
              </Box>
            ))}
          </Box>
          <Box>
            <SectionHeading>Find me</SectionHeading>
            {[
              { label: 'GitHub', handle: '@JeronOkkers', href: 'https://github.com/JeronOkkers' },
              { label: 'Instagram', handle: '@mr_president_jjo', href: 'https://instagram.com/mr_president_jjo' }
            ].map(l => (
              <Link
                key={l.label}
                href={l.href}
                target="_blank"
                display="flex"
                justifyContent="space-between"
                alignItems="baseline"
                gap={4}
                borderTop="1px solid var(--line)"
                py={4}
                textDecoration="none"
                _hover={{ color: 'var(--accent)' }}
              >
                <Text fontFamily="heading" fontSize="2xl">
                  {l.label}
                </Text>
                <Text>{l.handle}</Text>
              </Link>
            ))}
          </Box>
        </SimpleGrid>
      </Container>
    </Layout>
  )
}

export default Home
