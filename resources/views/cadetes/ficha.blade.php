<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ficha del Cadete - {{ $cadete->apellido }}</title>
    <style>
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-size: 11px;
            color: #333;
            margin: 0;
            padding: 15px;
        }
        h1 { font-size: 18px; margin-bottom: 2px; }
        h2 { font-size: 13px; margin-top: 15px; border-bottom: 1px solid #ddd; padding-bottom: 4px; color: #111; }
        h3 { font-size: 12px; background-color: #f3f4f6; padding: 5px 8px; margin-top: 12px; border-left: 4px solid #2563eb; }
        .subtitle { font-size: 10px; color: #666; margin-bottom: 15px; }
        
        /* Tarjeta de datos */
        .card {
            border: 1px solid #e5e7eb;
            border-radius: 6px;
            padding: 12px;
            margin-bottom: 15px;
            background-color: #f9fafb;
        }
        .grid-4 {
            width: 100%;
            border-collapse: collapse;
        }
        .grid-4 td {
            vertical-align: top;
            padding: 4px;
            width: 25%;
        }
        .label { font-size: 9px; font-weight: bold; color: #6b7280; text-transform: uppercase; }
        .value { font-size: 11px; margin-top: 2px; }

        /* Tablas de cuotas */
        table.data-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 4px;
            margin-bottom: 10px;
        }
        table.data-table th, table.data-table td {
            border: 1px solid #e5e7eb;
            padding: 5px 6px;
            text-align: left;
            font-size: 10px;
        }
        table.data-table th {
            background-color: #f3f4f6;
            font-weight: bold;
            color: #374151;
        }
        
        /* Badges de estado */
        .badge {
            padding: 2px 5px;
            border-radius: 3px;
            font-size: 9px;
            font-weight: bold;
        }
        .badge-pagada { background-color: #d1fae5; color: #065f46; }
        .badge-pendiente { background-color: #fef3c7; color: #92400e; }
        .badge-vencida { background-color: #fee2e2; color: #991b1b; }
    </style>
</head>
<body>

    <!-- Cabecera -->
    <h1>Ficha Detallada del Cadete</h1>
    <div class="subtitle">Visualización completa de datos académicos y contables.</div>

    <!-- Datos Personales e Institucionales -->
    <div class="card">
        <h2>Datos Personales e Institucionales</h2>
        <table class="grid-4">
            <tr>
                <td>
                    <div class="label">DNI</div>
                    <div class="value"><strong>{{ $cadete->dni }}</strong></div>
                    <br>
                    <div class="label">Dirección Cursado</div>
                    <div class="value">{{ $cadete->direccion_cursado ?? 'N/D' }}</div>
                </td>
                <td>
                    <div class="label">Apellido y Nombre</div>
                    <div class="value"><strong>{{ $cadete->apellido }}, {{ $cadete->nombre }}</strong></div>
                    <br>
                    <div class="label">Dirección Real</div>
                    <div class="value">{{ $cadete->direccion_real ?? 'N/D' }}</div>
                </td>
                <td>
                    <div class="label">Teléfono</div>
                    <div class="value">{{ $cadete->telefono ?? 'N/D' }}</div>
                    <br>
                    <div class="label">Año del Cadete</div>
                    <div class="value">{{ $cadete->anio ?? 'N/D' }}</div>
                </td>
                <td>
                    <div class="label">Correo Electrónico</div>
                    <div class="value">{{ $cadete->email ?? 'N/D' }}</div>
                </td>
            </tr>
        </table>
    </div>

    <!-- Historial Académico y Financiero Completo -->
    <h2>Historial Académico y Financiero Completo</h2>

    @php
        $meses = [
            1 => "Enero", 2 => "Febrero", 3 => "Marzo", 4 => "Abril", 
            5 => "Mayo", 6 => "Junio", 7 => "Julio", 8 => "Agosto", 
            9 => "Septiembre", 10 => "Octubre", 11 => "Noviembre", 12 => "Diciembre"
        ];
    @endphp

    @forelse($cuotasCadeteAgrupadas as $anioCursado => $registros)
        <h3>Año de Cursado: {{ $anioCursado }}</h3>
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID Cuota</th>
                    <th>Mes / Periodo</th>
                    <th>Monto</th>
                    <th>Estado</th>
                    <th>Fecha de Pago</th>
                </tr>
            </thead>
            <tbody>
                @foreach($registros as $registro)
                    <tr>
                        <td>{{ $registro->cuota->id ?? '-' }}</td>
                        <td>{{ $meses[$registro->cuota->mes] ?? $registro->cuota->mes }}</td>
                        <td>${{ number_format($registro->cuota->monto ?? 0, 2) }}</td>
                        <td>
                            <span class="badge {{ 
                                optional($registro->estado)->nombre == 'Pagada' ? 'badge-pagada' : 
                                (optional($registro->estado)->nombre == 'Pendiente' ? 'badge-pendiente' : 'badge-vencida') 
                            }}">
                                {{ optional($registro->estado)->nombre ?? 'Sin estado' }}
                            </span>
                        </td>
                        <td>{{ $registro->fecha_pago ?? '-' }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    @empty
        <p style="text-align: center; color: #666; padding: 15px;">No hay cuotas registradas para este cadete.</p>
    @endforelse

</body>
</html>