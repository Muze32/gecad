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
  },
  {
    icon: CreditCard,
    titulo: 'Control de Cuotas',
    descripcion:
      'Asignación por año de cursado, registro de pagos, seguimiento de saldos pendientes y exportación de reportes.',
  },
  {
    icon: BellRing,
    titulo: 'Automatización y Avisos',
    descripcion:
      'Detección programada de vencimientos, actualización periódica y envío automático de notificaciones por correo.',
  },
  {
    icon: BarChart3,
    titulo: 'Tablero e Indicadores',
    descripcion:
      'Métricas de recaudación mensual, deuda acumulada y distribución del alumnado por año y estado.',
  },
];

export default function Welcome() {
  const { auth } = usePage().props;
  const isAuthenticated = Boolean(auth?.user);

  return (
    <>
      <Head title="GECAD — Sistema de Gestión de Cadetes" />

      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        {/* Header institucional */}
        <header className="border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center font-bold text-sm tracking-tight">
                GC
              </div>
              <div className="leading-tight">
                <span className="font-bold text-base tracking-tight block">
                  GECAD
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                  Escuela de Cadetes N° 6044 &ldquo;Alcaide José Luis Herrera&rdquo;
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <Button asChild className="h-9 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200">
                  <Link href="/dashboard">
                    Ir al Panel
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              ) : (
                <Button asChild className="h-9 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200">
                  <Link href="/login">
                    Iniciar sesión
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="flex-1">
          <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Columna izquierda: presentación */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-900 dark:text-slate-100" />
                  Plataforma Administrativa Interna
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-tight">
                  Gestión integral de cadetes, tutores y control financiero de cuotas.
                </h1>

                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  Centraliza la información académica y administrativa en un único entorno seguro, automatiza el seguimiento de vencimientos y facilita la toma de decisiones mediante indicadores en tiempo real.
                </p>
              </div>

              {/* Columna derecha: tarjeta resumen operativa */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Alcance Operativo
                      </p>
                      <p className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        Resumen del Sistema
                      </p>
                    </div>
                    <span className="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                      Acceso por roles
                    </span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/70">
                      <span className="text-slate-600 dark:text-slate-400">Gestión de legajos</span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">Cadetes y Tutores</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/70">
                      <span className="text-slate-600 dark:text-slate-400">Importación / Exportación</span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">Plantillas Excel</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/70">
                      <span className="text-slate-600 dark:text-slate-400">Control de mora</span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">Alertas y ajuste IPC</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5">
                      <span className="text-slate-600 dark:text-slate-400">Reportes y métricas</span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">Dashboard en vivo</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Módulos principales */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MODULOS.map((modulo) => {
                const Icon = modulo.icon;
                return (
                  <div
                    key={modulo.titulo}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3"
                  >
                    <div className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-900 dark:text-slate-100">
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