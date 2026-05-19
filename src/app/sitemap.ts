import { MetadataRoute } from 'next'

export const dynamic = 'force-static'
 
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://vanguardmarketing.mx', // Ajustar al dominio final
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    // Puedes agregar más rutas aquí si las creas en el futuro
  ]
}
