import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import type { Tutor } from "@/types";

interface Props {
  tutores: Tutor[];
  value: number | null;
  onChange: (tutorId: number) => void;
}

export default function TutorCombobox({ tutores, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const seleccionado = tutores.find((tutor) => tutor.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="h-10 w-full justify-between bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-normal"
        >
          {seleccionado
            ? `${seleccionado.apellido} ${seleccionado.nombre}`
            : "Seleccionar tutor"}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="w-[--radix-popover-trigger-width] p-0 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
        align="start"
      >
        <Command>
          <CommandInput placeholder="Buscar tutor..." />
          <CommandList>
            <CommandEmpty>No se encontraron tutores.</CommandEmpty>
            <CommandGroup>
              {tutores.map((tutor) => (
                <CommandItem
                  key={tutor.id}
                  value={`${tutor.apellido} ${tutor.nombre} ${tutor.id}`}
                  onSelect={() => {
                    onChange(tutor.id);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${
                      value === tutor.id ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {tutor.apellido} {tutor.nombre}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}