/** Backend отсутствует — MSW включён по умолчанию во всех окружениях. */
export const shouldEnableMocks = () => import.meta.env.VITE_ENABLE_MSW !== 'false'
