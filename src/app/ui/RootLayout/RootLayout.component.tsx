import { FC } from 'react'

import { Devtools, Layout } from '@/app'
import { Providers } from '@/app/providers'

export const RootLayout: FC = () => {
  return (
    <Providers>
      <Layout />
      <Devtools />
    </Providers>
  )
}
