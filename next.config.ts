import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdfkit"],
  transpilePackages: ["@weirdsstudios/users-core"],

  typescript: {
    ignoreBuildErrors: false,
  },

  /**
   * Optimizador de imágenes.
   * - Calidades aceptadas: 75 es la de siempre; 85 la usan las fotos donde
   *   la calidad es prioridad: el Hero (B1d) y, desde B5, tarjetas, servicios,
   *   «Quién responde» y los círculos del cierre. 50, desde C4b, las franjas
   *   de «¿Qué necesitas?»: solo se ve una banda de 72–88 px de alto y
   *   cargan con la página en móvil.
   * - AVIF primero (con WebP de respaldo): a igual detalle pesa ~45 % menos.
   *   Next no permite elegir formato por imagen, así que aplica a todas.
   */
  images: {
    qualities: [50, 75, 85],
    formats: ["image/avif", "image/webp"],
  },

  /**
   * Redirecciones permanentes de URLs que cambiaron de slug.
   *
   * El artículo de ACTIIVA se renombró en la Fase 6: el título anterior
   * afirmaba que el producto ya había resuelto algo, cuando sigue en
   * desarrollo. La URL vieja puede estar indexada o compartida.
   */
  async redirects() {
    return [
      {
        source: "/blog/como-actiiva-resolvio-el-problema-de-administracion-de-un-gimnasio-real",
        destination: "/blog/lo-que-aprendimos-trabajando-con-gimnasios",
        // 301 explícito. `permanent: true` emitiría 308, que los buscadores
        // tratan igual, pero 301 es la señal universalmente reconocida para un
        // cambio de URL de contenido.
        statusCode: 301,
      },
      {
        // Plan de optimización V1, fase 1: el artículo deja de llevar ACTIIVA en su URL.
        source: "/blog/de-un-gimnasio-en-ecatepec-al-desarrollo-de-actiiva",
        destination: "/blog/lo-que-aprendimos-trabajando-con-gimnasios",
        statusCode: 301,
      },
      {
        // C11 (COPY_DECK_V2 §8): /productos se retira del sitio. La página
        // sigue en app/productos pero ya no se alcanza: next.config resuelve
        // las redirecciones antes que las rutas.
        source: "/productos",
        destination: "/soluciones",
        statusCode: 301,
      },
    ];
  },

  /**
   * Cabeceras de seguridad.
   *
   * Se incluyen las que no dependen de conocer todo lo que la página carga:
   * son seguras hoy y lo seguirán siendo al agregar campañas o herramientas.
   *
   * NO SE INCLUYE Content-Security-Policy a propósito. Una CSP útil para una
   * app de Next necesita nonce por petición, y eso obliga a render dinámico en
   * todas las rutas: hoy 29 de ellas son estáticas. La alternativa —permitir
   * 'unsafe-inline'— daría la apariencia de protección sin la protección. Se
   * documenta como pendiente con su plan, en vez de fingir que está resuelto.
   *
   * Strict-Transport-Security ya la emite Vercel en el dominio (verificado en
   * producción: max-age=63072000), así que no se duplica aquí.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Impide que el navegador adivine el tipo de un archivo y lo
          // ejecute como algo que no es.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Nadie debería poder incrustar el sitio en un iframe: es la
          // defensa contra clickjacking sobre los CTA.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Al salir hacia otro dominio solo viaja el origen, nunca la ruta
          // completa —que puede llevar parámetros de campaña.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // El sitio no usa ninguna de estas capacidades. Negarlas evita que
          // un script incrustado las pida en nuestro nombre.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
          },
        ],
      },
      ...["/admin/:path*", "/crm/:path*", "/cuenta/:path*", "/acceso", "/auth/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "private, no-store, max-age=0" }],
      })),
      {
        source: "/users-workspace-sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'; connect-src 'self'; object-src 'none'" },
        ],
      },
      ...["/cuenta/activar", "/cuenta/expedientes/activar", "/auth/confirm"].map((source) => ({
        source,
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      })),
      ...["/verificar/:path*"].map((source) => ({
        source,
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      })),
    ];
  },
};

export default nextConfig;
