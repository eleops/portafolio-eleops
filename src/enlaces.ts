const base = import.meta.env.BASE_URL

export const urlInicio = (ancla = '') => `${base}${ancla ? `#${ancla}` : ''}`
export const urlCaso = (id: string) => `${base}casos/${id}/`
