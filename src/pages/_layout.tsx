import type { ReactNode } from 'react'
import { Box, UIProvider } from '~/ui'

type RootLayoutProps = { children: ReactNode }

export default async function RootLayout({ children }: RootLayoutProps) {
  const data = await getData()

  return (
    <UIProvider>
      <Box fontFamily="Nunito" minH="100vh">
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
        {children}
      </Box>
    </UIProvider>
  )
}

const getData = async () => {
  const data = {
    description: 'React Tokyo タスク管理システム',
    icon: '/images/favicon.png',
  }

  return data
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
