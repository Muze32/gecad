import type { ReactNode } from "react";
import { Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  title: string;
  description: string;
  backHref?: string;
  useHistoryBack?: boolean;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function CadetePageHeader({
  title,
  description,
  backHref = "/cadetes",
  useHistoryBack = false,
  actions,
  children,
  className = "space-y-6",
}: Props) {
  const buttonClass =
    "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer";

  return (
    <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
      <div className={`flex-1 max-w-5xl mx-auto ${className}`}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-4">
            {useHistoryBack ? (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => window.history.back()}
                className={buttonClass}
                aria-label="Volver"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="outline"
                size="icon"
                asChild
                className={buttonClass}
              >
                <Link href={backHref} aria-label="Volver">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
            )}

            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {title}
              </h2>
              <p className="text-muted-foreground">{description}</p>
            </div>
          </div>

          {actions && <div className="flex sm:ml-auto">{actions}</div>}
        </div>

        {children}
      </div>
    </div>
  );
}