export interface OpcionSelect {
    value: string;
    label: string;
}

export interface FiltroTextoConfig<F> {
    key: Extract<keyof F, string>;
    label: string;
    placeholder?: string;
}

export interface FiltroSelectConfig<F> {
    key: Extract<keyof F, string>;
    label: string;
    placeholder?: string;
    options: OpcionSelect[];
    className?: string;
}

export interface FiltroSwitchConfig<F> {
    key: Extract<keyof F, string>;
    label: string;
    switchLabel: string;
    onImmediateChange?: (checked: boolean) => void;
}