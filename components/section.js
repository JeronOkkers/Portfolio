import { Box } from '@chakra-ui/react'

const Section = ({ children, ...rest }) => (
  <Box mb={6} {...rest}>
    {children}
  </Box>
)

export default Section
