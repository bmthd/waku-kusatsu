import type { ReactNode } from 'react'
import { Box, Flex, UIProvider } from '~/ui'
import { Footer } from '../components/footer'
import { Header } from '../components/header'

type RootLayoutProps = { children: ReactNode }

export default async function RootLayout({ children }: RootLayoutProps) {
  const data = await getData()

  return (
    <UIProvider>
      <Box fontFamily="Nunito">
        <meta name="description" content={data.description} />
        <link rel="icon" type="image/png" href={data.icon} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          precedence="font"
        />
        <Header />
        <Flex
          as="main"
          m={{ base: 6, lg: 0 }}
          alignItems="center"
          minH={{ base: '64', lg: '100svh' }}
          minW="64"
          justifyContent={{ lg: 'center' }}
        >
          {children}
        </Flex>
        <Footer />
      </Box>
    </UIProvider>
  )
}

const getData = async () => {
  const data = {
    description: 'An internet website!',
    icon: '/images/favicon.png',
  }

  return data
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
