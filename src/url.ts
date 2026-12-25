/** Path inside the site, with whatever base the host puts in front. */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`
