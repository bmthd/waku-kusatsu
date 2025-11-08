import Dashboard from './dashboard'

export default function HomePage() {
  return <Dashboard />
}

export const getConfig = async () => {
  return {
    render: 'dynamic',
  } as const
}
