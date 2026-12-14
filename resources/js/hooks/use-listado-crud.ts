import { router } from "@inertiajs/react";
import { useState, type FormEvent } from "react";

interface ConfigListado<F extends Record<string, unknown>> {
    baseUrl: string;
    filtrosIniciales: F;
    defaultOrden?: string;
    defaultDireccion?: "asc" | "desc";
    allValues?: string[];
}

export function useListadoCrud<F extends Record<string, unknown>>({
    baseUrl,
    filtrosIniciales,
    defaultOrden = "id",
    defaultDireccion = "asc",
    allValues = ["all"],
}: ConfigListado<F>) {
    const [filtrosState, setFiltrosState] = useState<F>(filtrosIniciales);
    const [orden, setOrden] = useState<string>(
        String(filtrosIniciales.orden ?? defaultOrden),
    );
    const [direccion, setDireccion] = useState<string>(
        String(filtrosIniciales.direccion ?? defaultDireccion),
    );

    // Estado del modal de eliminación
    const [idSeleccionado, setIdSeleccionado] = useState<number | string | null>(
        null,
    );
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const setFiltro = <K extends keyof F>(campo: K, valor: F[K]) => {
        setFiltrosState((prev) => ({
            ...prev,
            [campo]: valor,
        }));
    };

    const normalizarParams = (overrides: Record<string, unknown> = {}) => {
        const raw: Record<string, unknown> = {
            ...filtrosState,
            orden,
            direccion,
            ...overrides,
        };

        const limpios: Record<string, string | number | boolean> = {};

        for (const [clave, valor] of Object.entries(raw)) {
            if (valor === undefined || valor === null) continue;
            if (typeof valor === "string" && allValues.includes(valor)) {
                limpios[clave] = "";
            } else if (
                typeof valor === "string" ||
                typeof valor === "number" ||
                typeof valor === "boolean"
            ) {
                limpios[clave] = valor;
            }
        }

        return limpios;
    };

    const visitar = (overrides: Record<string, unknown> = {}) => {
        router.get(baseUrl, normalizarParams(overrides), {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const aplicarFiltros = (e?: FormEvent) => {
        e?.preventDefault();
        visitar();
    };

    const limpiarFiltros = () => {
        setFiltrosState(filtrosIniciales);
        router.get(baseUrl, {}, { preserveScroll: true });
    };

    const ordenarPor = (campo: string) => {
        const nuevaDireccion =
            orden === campo && direccion === "asc" ? "desc" : "asc";

        setOrden(campo);
        setDireccion(nuevaDireccion);

        visitar({
            orden: campo,
            direccion: nuevaDireccion,
        });
    };

    const abrirModalEliminar = (id: number | string) => {
        setIdSeleccionado(id);
        setIsModalOpen(true);
    };

    const handleModalOpenChange = (open: boolean) => {
        if (isDeleting) return;
        setIsModalOpen(open);
        if (!open) {
            setIdSeleccionado(null);
        }
    };

    const confirmarEliminacion = (deleteUrlBuilder?: (id: number | string) => string) => {
        if (idSeleccionado === null) return;

        const url = deleteUrlBuilder
            ? deleteUrlBuilder(idSeleccionado)
            : `${baseUrl}/${idSeleccionado}`;

        setIsDeleting(true);
        router.delete(url, {
            preserveScroll: true,
            onSuccess: () => {
                setIsModalOpen(false);
                setIdSeleccionado(null);
            },
            onFinish: () => setIsDeleting(false),
        });
    };

    return {
        filtros: filtrosState,
        setFiltro,
        orden,
        direccion,
        ordenarPor,
        aplicarFiltros,
        limpiarFiltros,
        visitar,
        // Modal eliminar
        isModalOpen,
        setIsModalOpen: handleModalOpenChange,
        isDeleting,
        abrirModalEliminar,
        confirmarEliminacion,
    };
}