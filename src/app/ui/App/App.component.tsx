import '@/shared/styles/global.css'

import { FC } from 'react'
import { RouterProvider } from '@tanstack/react-router'

import { router } from '@/app/router'

export const App: FC = () => {
  return <RouterProvider router={router} />
}
