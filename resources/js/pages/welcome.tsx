import { Head, Link, usePage } from '@inertiajs/react';
import {
  ArrowRight,
  BarChart3,
  BellRing,
  CreditCard,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const MODULOS = [
  {
    icon: Users,
    titulo: 'Cadetes y Tutores',
    descripcion:
      'Administración centralizada de legajos, vinculación familiar, estados académicos y búsqueda con filtros combinados.',
    iconStyle:
      'bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70',
  },
  {
    icon: CreditCard,
    titulo: 'Control de Cuotas',
    descripcion:
      'Asignación por año de cursado, registro de pagos, seguimiento de saldos pendientes y exportación de reportes.',
    iconStyle:
      'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
  },
  {
    icon: BellRing,
    titulo: 'Automatización y Avisos',
    descripcion:
      'Detección programada de vencimientos, actualización periódica y envío automático de notificaciones por correo.',
    iconStyle:
      'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
  },
  {
    icon: BarChart3,
    titulo: 'Tablero e Indicadores',
    descripcion:
      'Métricas de recaudación mensual, deuda acumulada y distribución del alumnado por año y estado.',
    iconStyle:
      'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
  },
];

const RESUMEN = [
  { label: 'Gestión de legajos', value: 'Cadetes y Tutores' },
  { label: 'Importación / Exportación', value: 'Plantillas Excel' },
  { label: 'Control de mora', value: 'Alertas y ajuste IPC' },
  { label: 'Reportes y métricas', value: 'Dashboard en vivo' },
];

export default function Welcome() {
  const { auth } = usePage().props as { auth?: { user?: unknown } };
  const isAuthenticated = Boolean(auth?.user);

  return (
    <>
      <Head title="GECAD — Sistema de Gestión de Cadetes" />

      <div className="relative min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-x-hidden">
        {/* Glow ambiental sutil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-blue-600/10 via-indigo-500/5 to-transparent dark:from-blue-500/15 dark:via-emerald-500/5 dark:to-transparent"
        />

        {/* Header institucional */}
        <header className="sticky top-0 z-10 border-b border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full overflow-hidden shrink-0">
                <img
                  src="/images/gecad-logo.png"
                  alt="Logo GECAD"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="leading-tight">
                <span className="font-bold text-base tracking-tight block text-slate-900 dark:text-white">
                  GECAD
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                  Escuela de Cadetes N° 6044 &ldquo;Alcaide José Luis Herrera&rdquo;
                </span>
              </div>
            </div>

            <Button
              asChild
              className="h-9 bg-blue-700 hover:bg-blue-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500 shadow-xs"
            >
              <Link href={isAuthenticated ? '/dashboard' : '/login'}>
                {isAuthenticated ? 'Ir al Panel' : 'Iniciar sesión'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="relative flex-1">
          <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Columna izquierda */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 dark:border-blue-800/70 bg-blue-50/90 dark:bg-blue-950/60 px-3 py-1 text-xs font-medium text-blue-800 dark:text-blue-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Plataforma Administrativa Interna
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                  Gestión integral de cadetes, tutores y{' '}
                  <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-emerald-600 dark:from-blue-400 dark:via-indigo-300 dark:to-emerald-400 bg-clip-text text-transparent">
                    control financiero de cuotas.
                  </span>
                </h1>

                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  Centraliza la información académica y administrativa en un único entorno seguro, automatiza el seguimiento de vencimientos y facilita la toma de decisiones mediante indicadores en tiempo real.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    asChild
                    size="lg"
                    className="bg-blue-700 hover:bg-blue-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <Link href={isAuthenticated ? '/dashboard' : '/login'}>
                      {isAuthenticated ? 'Abrir tablero' : 'Acceder al sistema'}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Columna derecha: tarjeta resumen */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-6 shadow-sm space-y-5 relative overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500" />

                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 pt-1">
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/gecad-logo.png"
                        alt=""
                        className="h-10 w-10 rounded-full object-cover shrink-0"
                      />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                          Alcance Operativo
                        </p>
                        <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                          Resumen del Sistema
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center rounded-md bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800/70 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      Acceso por roles
                    </span>
                  </div>

                  <div className="space-y-3 text-sm">
                    {RESUMEN.map((item, idx) => (
                      <div
                        key={item.label}
                        className={`flex items-center justify-between py-1.5 ${
                          idx < RESUMEN.length - 1
                            ? 'border-b border-slate-100 dark:border-slate-800/70'
                            : ''
                        }`}
                      >
                        <span className="text-slate-600 dark:text-slate-400">{item.label}</span>
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Módulos principales */}
          <section id="modulos" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 scroll-mt-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MODULOS.map((modulo) => {
                const Icon = modulo.icon;
                return (
                  <div
                    key={modulo.titulo}
                    className="group rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs hover:border-blue-300 dark:hover:border-blue-700/80 transition-colors space-y-3"
                  >
                    <div
                      className={`h-9 w-9 rounded-lg border flex items-center justify-center ${modulo.iconStyle}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {modulo.titulo}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {modulo.descripcion}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>GECAD · Sistema de Gestión de Cadetes</span>
            <span>Escuela de Cadetes N° 6044 &ldquo;Alcaide José Luis Herrera&rdquo;</span>
          </div>
        </footer>
      </div>
    </>
  );
}