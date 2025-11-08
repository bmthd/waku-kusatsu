import { Link } from 'waku'
import { Box, Heading, Text, TextLink } from '~/ui'
// import { Counter } from '../components/counter'

export default async function HomePage() {
  const data = await getData()

  return (
    <Box>
      <title>{data.title}</title>
      <Heading size="4xl" fontWeight="bold" letterSpacing="tight">
        {data.headline}
      </Heading>
      <Text>{data.body}</Text>
      {/* <Counter /> */}
      <TextLink
        as={Link}
        to="/about"
        mt={4}
        display="inline-block"
        textDecoration="underline"
      >
        About page
      </TextLink>
    </Box>
  )
}

const getData = async () => {
  const data = {
    title: 'Waku',
    headline: 'Waku',
    body: 'Hello world!',
  }

  return data
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
