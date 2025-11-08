import { Link } from 'waku'
import { Box, Heading, Text, TextLink } from '~/ui'

export default async function AboutPage() {
  const data = await getData()

  return (
    <Box>
      <title>{data.title}</title>
      <Heading size="4xl" fontWeight="bold" letterSpacing="tight">
        {data.headline}
      </Heading>
      <Text>{data.body}</Text>
      <TextLink
        as={Link}
        to="/"
        mt={4}
        display="inline-block"
        textDecoration="underline"
      >
        Return home
      </TextLink>
    </Box>
  )
}

const getData = async () => {
  const data = {
    title: 'About',
    headline: 'About Waku',
    body: 'The minimal React framework',
  }

  return data
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
