# PawLife — Frontend

Frontend en **Next.js (App Router) + TypeScript** que consume la API REST de
PawLife (NestJS). Corte 3 de Desarrollo de Entornos Digitales Web.

- Backend: https://github.com/Desarrollo-de-Entornos-Digitales/backend-PawLife-260

## Requisitos

- Node.js 22 (ver `.nvmrc`)
- El backend corriendo (local o en Railway)

## Configuración local (Git Bash)

```bash
# 1. Clonar e instalar
git clone https://github.com/Desarrollo-de-Entornos-Digitales/frontend-PawLife-260.git
cd frontend-PawLife-260
npm install

# 2. Variables de entorno: copiar el ejemplo y ajustar la URL del backend
cp .env.example .env.local

# 3. Levantar en desarrollo (http://localhost:3001)
npm run dev
```

El frontend corre en el puerto **3001** para no chocar con el backend, que
usa el **3000**. Si cambias el puerto del backend, ajusta `NEXT_PUBLIC_API_URL`.

## Variables de entorno

| Variable              | Descripción                                   | Ejemplo local              | Producción                         |
| --------------------- | --------------------------------------------- | -------------------------- | ---------------------------------- |
| `NEXT_PUBLIC_API_URL` | URL base del backend. El prefijo `NEXT_PUBLIC_` es obligatorio para que llegue al navegador. | `http://localhost:3000`    | `https://<app>.up.railway.app`     |

## Estructura de carpetas

```
src/
  app/              Rutas (App Router), layout raíz y página de inicio
  components/
    ui/             Componentes genéricos (Button, Card, Badge, Avatar, Modal, Skeleton)
    layout/         Navbar, UserMenu
    pets/           Feed y detalle de mascota
    vaccines/       Vacunas
    appointments/   Citas
  hooks/            Hooks reutilizables (useAuth, usePets, useDebounce, ...)
  services/         Llamadas a la API por dominio (auth.service, pets.service, ...)
  lib/              Infraestructura: api.ts (cliente HTTP), session.ts, config.ts
  styles/           Tokens y estilos del sistema de diseño
  types/            Tipos del contrato con el backend
```

Los componentes de `components/ui` no llevan lógica de negocio: reciben todo
por props (ver `src/components/types.ts`).

## Contrato con el backend

- Toda respuesta exitosa viene como `{ status: 'ok', data }`; `src/lib/api.ts`
  desenvuelve `data` automáticamente.
- El login (`POST /auth/login`) devuelve `access_token` y `user`. El token se
  guarda en `localStorage` y viaja en cada petición como
  `Authorization: Bearer <token>`.
- El JWT trae `permissions` (arreglo de nombres), que define qué puede hacer
  el usuario. Roles del sistema: `veterinarian` y `owner`.

## Scripts

| Comando         | Qué hace                                  |
| --------------- | ----------------------------------------- |
| `npm run dev`   | Desarrollo en http://localhost:3001       |
| `npm run build` | Build de producción                       |
| `npm start`     | Sirve el build                            |
| `npm run lint`  | ESLint                                     |

## Despliegue

- **Frontend (Vercel):** _pendiente — agregar enlace de producción al desplegar `main` en Vercel._
- **Backend (Railway):** https://backend-pawlife-260-production.up.railway.app (documentación Swagger en https://backend-pawlife-260-production.up.railway.app/api).
- **Variable de entorno en producción (`NEXT_PUBLIC_API_URL`):** En Vercel debe configurarse `NEXT_PUBLIC_API_URL` apuntando a la URL base de Railway (sin barra final). El prefijo `NEXT_PUBLIC_` es obligatorio: sin él, Next.js solo expone la variable en el servidor y los Client Components no pueden verla ni hacer peticiones al backend desde el navegador.
- **Figma:** _pendiente — agregar enlace al prototipo._

## Documentación técnica

<!-- Cada responsable completa su sección (ver reparto). -->

- **Autenticación y autorización:** _pendiente (Sofía)._
- **Manejo de estado:** _pendiente (Sofía)._
- **Estrategia de paginación (Juliana):**
  - **Estrategia seleccionada:** Paginación por páginas numeradas basada en desplazamiento por *offset* (`page` y `limit`).
  - **Contrato con la API:** El cliente envía los parámetros opcionales `page` (base 1, por defecto 1) y `limit` (por defecto 9 mascotas por página). El backend ejecuta una consulta `findAndCount` en TypeORM utilizando `skip: (page - 1) * limit` y `take: limit`, devolviendo una respuesta con estructura `{ items: Pet[], meta: { page, limit, total, totalPages } }`.
  - **Justificación técnica y comparativa:**
    1. *Previsibilidad y control de usuario:* En un sistema de gestión clínica y catálogo de mascotas, el usuario necesita saber con certeza el volumen total de registros (`total`), cuántas páginas existen (`totalPages`) y poder avanzar o retroceder de forma discreta sin saltos abruptos.
    2. *Preservación del contexto de navegación:* A diferencia del *infinite scroll*, la paginación numerada permite que cuando el usuario entra al detalle de una mascota (`/pets/[id]`) y decide volver (`← Volver al feed`), no pierda su posición ni tenga que scrollear indefinidamente para recuperar el registro que estaba consultando.
    3. *Payload constante y consumo predecible de memoria:* Cada petición transfiere un número fijo de elementos (9 mascotas), reduciendo el consumo de ancho de banda y evitando sobrecargar el DOM del navegador en clientes móviles.
    4. *Coordinación con filtros reactivos:* Al aplicar filtros de texto (`useDebounce`), especie o sexo, la aplicación reinicia atómicamente a la página 1 (`resetAnd`), garantizando que no existan inconsistencias de rango al cambiar los criterios de búsqueda.
    5. *Compatibilidad con la API publicada:* `petsService.list` soporta tanto la respuesta paginada `{ items, meta }` como un arreglo plano (aplicando paginación local temporal) mientras todas las rutas del backend completan su despliegue.
