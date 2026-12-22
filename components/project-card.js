import NextLink from 'next/link'
import { Box, Text, LinkBox, LinkOverlay } from '@chakra-ui/react'
import { statusLabel } from '../data/projects'
import { Cover } from './line-art'

const seedOf = slug => [...slug].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 99991

export const ProjectCover = ({ project, height = '190px' }) => (
  <Box h={height} overflow="hidden" borderRadius="6px" sx={{ svg: { display: 'block' }, '.cover-glow': { transition: 'opacity 0.3s', opacity: 0.8 } }}>
    <Cover name={project.drawing} seed={seedOf(project.slug)} />
  </Box>
)

export const ProjectCard = ({ project, big = false }) => (
  <LinkBox
    as="article"
    h="100%"
    display="flex"
    flexDirection="column"
    // the light comes up when you point at it
    sx={{ '&:hover .cover-glow, &:focus-within .cover-glow': { opacity: '1.8 !important', transform: 'scale(1.25)', transformOrigin: '150px 95px' }, '.cover-glow': { transition: 'transform 0.4s' } }}
  >
    <Box flex={big ? '1 1 auto' : '0 0 auto'} display="grid">
      <ProjectCover project={project} height={big ? { base: '220px', lg: '100%' } : '190px'} />
    </Box>
    <LinkOverlay as={NextLink} href={`/works/${project.slug}`} scroll={false} _hover={{ textDecoration: 'underline' }}>
      <Text as="h3" fontFamily="heading" fontSize={big ? ['3xl', '4xl'] : '2xl'} lineHeight={1.2} mt={4} color="var(--ink)">
        {project.title}
      </Text>
    </LinkOverlay>
    <Text fontSize={big ? 'lg' : 'md'} color="var(--ink-soft)" mt={1} lineHeight={1.5} maxW="60ch">
      {project.summary}
    </Text>
    <Text mt={3} fontSize="sm" color="var(--ink-soft)">
      <Box as="span" color="var(--accent)" fontWeight={700} mr={3}>
        {statusLabel[project.status]}
      </Box>
      {project.stack.slice(0, 3).join(', ')}
    </Text>
  </LinkBox>
)
