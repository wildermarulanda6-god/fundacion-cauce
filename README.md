Fundación Cauce

App móvil de una fundación ficticia, hecha con React Native + Expo SDK 58 + TypeScript estricto. Dominio: donors (donantes), projects (proyectos), beneficiaries (beneficiarios) y reports (informes). Proyecto de aprendizaje, semanas 1 a 8, basado en la guía bc-reactnative.

Qué hace
Pantalla	Descripción
Inicio de sesión y registro	Formularios con validación en español; sesión con tokens de acceso y refresco; botón "Continuar con GitHub" (OAuth PKCE)
Proyectos	Lista con búsqueda sin distinguir tildes, filtro por estado, pull-to-refresh, estados de carga, error y vacío, y aviso de "Sin conexión"
Detalle de proyecto	Avance, donantes, beneficiarios, informes y formulario para donar (crear y eliminar donaciones)
Crear y editar proyecto	Un formulario reutilizable (React Hook Form + Zod) con errores inline y errores del servidor
Favoritos	Pestaña con badge dinámico; los favoritos se recuerdan al cerrar la app
Donantes, Beneficiarios, Informes	Listas por entidad
Ajustes	Cuenta y cierre de sesión, preferencia "Mostrar imágenes", y perfil de donante cifrado
Semanas y conceptos aplicados
Base: TypeScript estricto, tema propio ("Cauce"), componentes y datos de ejemplo.
FlatList y búsqueda: useMemo, useCallback, KeyboardAvoidingView, estado vacío.
React Navigation: stack + pestañas inferiores tipadas, detalle con parámetros.
Zustand: store con slices (filtros, favoritos, preferencias) y selectores.
Axios + TanStack Query v5: instancia con interceptores, useQuery, useMutation, invalidación de caché.
React Hook Form + Zod: FormField reutilizable, zodResolver, formularios de crear y editar con defaultValues.
Persistencia local: MMKV (preferencias, síncrono), caché offline de TanStack Query en AsyncStorage y datos sensibles en SecureStore.
Autenticación: tokens de acceso y refresco en SecureStore, useAuthStore, refresco automático en el interceptor, navegación condicional y OAuth PKCE con Expo AuthSession.
Stack

Expo SDK 58 · React Native · TypeScript estricto · React Navigation · Zustand · TanStack Query v5 · Axios · React Hook Form · Zod · MMKV · Expo SecureStore · Expo AuthSession · pnpm con versiones exactas (ver package.json).

Estructura
src/
├── api/          cliente Axios, API simulada, hooks de TanStack Query, caché persistida
├── components/   componentes de interfaz (tarjetas, formularios, estados)
├── data/         datos de ejemplo del dominio
├── hooks/        hooks de conexión y perfil
├── navigation/   navegadores y tipos de rutas
├── schemas/      esquemas de validación (Zod)
├── screens/      pantallas
├── storage/      MMKV y SecureStore
├── store/        stores de Zustand
├── theme/        colores, espaciado y tipografía
├── types/        tipos del dominio
└── utils/        utilidades
Cómo ejecutarla

Requiere un development build (MMKV y OAuth necesitan código nativo; no funciona en Expo Go).

bash
pnpm install
cp .env.example .env     # completa las variables de GitHub (ver más abajo)
pnpm typecheck
pnpm exec expo start --dev-client

El development build se genera una vez con EAS (eas build --profile development --platform android) o con pnpm exec expo run:android, y se instala en el teléfono.

Usuario de prueba: demo@cauce.org / Cauce2026.

Inicio con GitHub: crea una OAuth App en GitHub (callback fundacioncauce://redirect) y pon su Client ID y Client Secret en .env. El archivo .env no se sube al repositorio.

Decisiones de diseño
API simulada: no hay servidor real. Axios usa un adapter propio que responde con los datos de ejemplo, con latencia, errores HTTP y rutas protegidas. Los datos del servidor simulado viven en memoria y se reinician al cerrar la app; el usuario demo siempre existe.
Sesión: el token de acceso dura 60 segundos para poder ver el refresco automático; el de refresco dura 7 días. Los tokens se guardan solo en SecureStore.
Estado: lo que viene del servidor vive en TanStack Query; lo que decide el usuario (filtros, favoritos, preferencias) vive en Zustand.
Al cerrar sesión se borran los tokens y la caché de datos.
Sin estilos inline ni librerías de interfaz: todo con StyleSheet.create y constantes de tema.
Limitaciones conocidas
El intercambio de código de GitHub requiere client_secret, que en una app móvil no es realmente secreto. Aquí se usa una OAuth App desechable solo con fines de aprendizaje; en producción ese paso lo haría un backend.
Los usuarios registrados en el servidor simulado se pierden al reiniciar la app.
Solo se probó en Android.
Convenciones

pnpm con versiones exactas · Conventional Commits (commitlint + husky) · una rama por semana (week-XX) con un único Pull Request.
