import SectionHeading from '../components/section-heading'
import {
  SimpleGrid,
  Box,
  Text,
  Link,
  Divider
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import Section from '../components/section'
import Layout from '../components/layouts/article'
import { ProjectCard } from '../components/project-card'
import projects from '../data/projects'

const Works = ({ repos }) => {
  const current = projects.filter(p => p.status !== 'archived')
  const earlier = projects.filter(p => p.status === 'archived')

  return (
    <Layout title="Works">
      <Box>
        <SectionHeading as="h1">
          Things I&apos;ve built
        </SectionHeading>

        <Section>
          <SimpleGrid columns={[1, 2, 3]} columnGap={8} rowGap={12}>
            {current.map(p => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </SimpleGrid>
        </Section>

        <Section>
          <Divider my={12} borderColor="var(--line)" opacity={1} />
          <SectionHeading size="small">Earlier projects</SectionHeading>
          <SimpleGrid columns={[1, 2, 3]} columnGap={8} rowGap={12}>
            {earlier.map(p => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </SimpleGrid>
        </Section>

        {repos.length > 0 && (
          <Section>
            <Divider my={12} borderColor="var(--line)" opacity={1} />
            <SectionHeading size="small">More on GitHub</SectionHeading>
            <SimpleGrid columns={[1, 2]} gap={3}>
              {repos.map(r => (
                <Box key={r.id}>
                  <Link href={r.html_url} target="_blank" fontWeight="bold">
                    {r.name} <ExternalLinkIcon mx="2px" />
                  </Link>
                  <Text fontSize="sm" color="var(--ink-soft)">
                    {r.description || r.language || ''}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          </Section>
        )}
      </Box>
    </Layout>
  )
}

export async function getStaticProps() {
  let repos = []
  try {
    const res = await fetch(
      'https://api.github.com/users/JeronOkkers/repos?sort=pushed&per_page=12',
      { headers: { Accept: 'application/vnd.github+json' } }
    )
    if (res.ok) {
      const data = await res.json()
      repos = data
        .filter(r => !r.fork && !r.archived)
        .slice(0, 8)
        .map(r => ({
          id: r.id,
          name: r.name,
          description: r.description,
          language: r.language,
          html_url: r.html_url
        }))
    }
  } catch (e) {
    // GitHub rate-limited or offline — the curated list still renders.
  }

  return { props: { repos }, revalidate: 86400 }
}

export default Works
