import type { MetadataRoute } from "next"
import { BLOG_POSTS } from "@/lib/blog"
import { PROJECTS } from "@/lib/projects"
import { SOLUTIONS } from "@/lib/solutions"
import { siteConfig } from "@/lib/site-config"
import { ultimoCommit } from "@/lib/lastmod"

/**
 * Sitemap (C12).
 *
 * lastmod: fecha del último commit que tocó el archivo de la página y, en las
 * rutas que salen de datos (casos, soluciones, blog, ayuda), también el de su
 * archivo de datos; se toma la más reciente. Sin git, la fecha de build
 * (lib/lastmod). No hay fechas fijas.
 *
 * Solo rutas públicas que existen: los casos salen de PROJECTS (los que tienen
 * página), no de CASOS. Fuera /productos (redirige a /soluciones) y las rutas
 * privadas que bloquea robots.ts (/acceso, /auth, /admin, /crm, /cuenta, /api).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = siteConfig

  const entrada = (
    ruta: string,
    archivos: string[],
    changeFrequency: "weekly" | "monthly" | "yearly",
    priority: number
  ) => ({
    url: ruta === "/" ? url : `${url}${ruta}`,
    lastModified: ultimoCommit(...archivos),
    changeFrequency,
    priority,
  })

  const solutionUrls = SOLUTIONS.map((s) =>
    entrada(`/soluciones/${s.slug}`, [`app/soluciones/${s.slug}/page.tsx`, "lib/solutions.ts"], "monthly", 0.8)
  )
  const projectUrls = PROJECTS.map((p) =>
    entrada(`/proyectos/${p.slug}`, ["app/proyectos/[slug]/page.tsx", "lib/projects.ts"], "monthly", 0.8)
  )
  const blogUrls = BLOG_POSTS.map((post) =>
    entrada(`/blog/${post.slug}`, ["app/blog/[slug]/page.tsx", "lib/blog.ts"], "monthly", 0.6)
  )

  return [
    entrada("/", ["app/page.tsx"], "weekly", 1),
    entrada("/analisis", ["app/analisis/page.tsx"], "monthly", 0.9),
    entrada("/calculadora", ["app/calculadora/page.tsx"], "monthly", 0.6),
    entrada("/soluciones", ["app/soluciones/page.tsx"], "monthly", 0.9),
    ...solutionUrls,
    entrada("/consultoria", ["app/consultoria/page.tsx"], "monthly", 0.8),
    entrada("/proyectos", ["app/proyectos/page.tsx"], "monthly", 0.9),
    entrada("/nosotros", ["app/nosotros/page.tsx"], "monthly", 0.8),
    entrada("/contacto", ["app/contacto/page.tsx"], "monthly", 0.8),
    ...projectUrls,
    entrada("/blog", ["app/blog/page.tsx", "lib/blog.ts"], "monthly", 0.7),
    entrada("/ayuda", ["app/ayuda/page.tsx", "lib/knowledge-base.ts"], "monthly", 0.6),
    entrada("/aviso-de-privacidad", ["app/aviso-de-privacidad/page.tsx"], "yearly", 0.3),
    entrada("/centro-de-atencion", ["app/centro-de-atencion/page.tsx"], "monthly", 0.6),
    ...blogUrls,
  ]
}
