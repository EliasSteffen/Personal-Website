import { useContext } from 'react'
import { ServiceContext } from '@/context/ServiceContext'

export function useServices() {
  const services = useContext(ServiceContext)

  if (!services) {
    throw new Error('ServiceContext is not initialized')
  }

  return services
}
