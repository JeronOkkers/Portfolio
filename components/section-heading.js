import { Heading } from '@chakra-ui/react'

const SectionHeading = ({ children, size = undefined, ...rest }) => (
  <Heading as="h2" fontSize={size === 'small' ? '3xl' : ['3xl', '4xl', '5xl']} lineHeight={1.2} mb={8} {...rest}>
    {children}
  </Heading>
)

export default SectionHeading
