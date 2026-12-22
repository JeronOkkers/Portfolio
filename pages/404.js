import NextLink from 'next/link'
import { Button, Heading, Text } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import { LineIcon } from '../components/line-art'

const NotFound = () => (
  <Layout title="Page not found">
    <svg viewBox="0 0 80 80" width="150" height="150" aria-hidden="true">
      <LineIcon name="lantern" />
    </svg>
    <Heading as="h1" fontSize={['4xl', '5xl']} mt={4} mb={3}>
      Nothing on this shelf
    </Heading>
    <Text color="var(--ink-soft)" mb={8}>
      The page may have moved. Every project is listed under Work.
    </Text>
    <Button as={NextLink} href="/works" variant="ink" size="lg">
      See my work
    </Button>
  </Layout>
)

export default NotFound
