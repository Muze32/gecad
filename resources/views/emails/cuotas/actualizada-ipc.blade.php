@extends('emails.layout')

@section('title', 'Actualización de Cuota por IPC - GECAD')

@section('content')
<p style="margin-top: 0; margin-bottom: 16px; font-size: 18px; color: #0f172a; font-weight: 600;">
    Estimado/a {{ $data['cadete_nombre'] }},
</p>

<p style="margin-top: 0; margin-bottom: 24px; color: #475569;">
    Te informamos que el importe de una cuota vencida asignada a tu legajo ha sido actualizado según la variación del Índice de Precios al Consumidor (IPC).
</p>

<!-- Tarjeta de Detalle -->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; border-radius: 8px; margin-bottom: 24px; border: 1px solid #e2e8f0;">
    <!-- Concepto y Estado -->
    <tr>
        <td style="padding: 18px 24px; border-bottom: 1px solid #e2e8f0;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                    <td style="text-align: left;">
                        <p style="margin: 0 0 4px 0; font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Concepto / Período</p>
                        <p style="margin: 0; font-size: 15px; color: #0f172a; font-weight: 600;">{{ $data['concepto'] }}</p>
                    </td>
                    <td style="text-align: right; vertical-align: middle;">
                        <span style="display: inline-block; background-color: #fef2f2; color: #dc2626; border: 1px solid #fecaca; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 9999px; letter-spacing: 0.5px; text-transform: uppercase;">
                            Vencida · Actualizada
                        </span>
                    </td>
                </tr>
            </table>
        </td>
    </tr>

    <!-- Vencimiento e IPC (si está disponible) -->
    <tr>
        <td style="padding: 18px 24px; border-bottom: 1px solid #e2e8f0;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                    <td style="text-align: left; vertical-align: top;">
                        <p style="margin: 0 0 4px 0; font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Fecha de Vencimiento</p>
                        <p style="margin: 0; font-size: 15px; color: #0f172a; font-weight: 500;">{{ $data['fecha_vencimiento'] }}</p>
                    </td>
                    @if(!empty($data['porcentaje_ipc']))
                        <td style="text-align: right; vertical-align: top;">
                            <p style="margin: 0 0 4px 0; font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Variación IPC Aplicada</p>
                            <p style="margin: 0; font-size: 15px; color: #0f172a; font-weight: 600;">{{ $data['porcentaje_ipc'] }}</p>
                        </td>
                    @endif
                </tr>
            </table>
        </td>
    </tr>

    <!-- Importes -->
    <tr>
        <td style="padding: 18px 24px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                    @if(!empty($data['monto_anterior']))
                        <td width="50%" style="text-align: left; vertical-align: top;">
                            <p style="margin: 0 0 4px 0; font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Importe Anterior</p>
                            <p style="margin: 0; font-size: 15px; color: #64748b; font-weight: 500; text-decoration: line-through;">$ {{ $data['monto_anterior'] }}</p>
                        </td>
                        <td width="50%" style="text-align: right; vertical-align: top;">
                            <p style="margin: 0 0 4px 0; font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Importe Actualizado</p>
                            <p style="margin: 0; font-size: 17px; color: #0f172a; font-weight: 700;">$ {{ $data['monto_actualizado'] }}</p>
                        </td>
                    @else
                        <td style="text-align: left; vertical-align: top;">
                            <p style="margin: 0 0 4px 0; font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Importe Actualizado</p>
                            <p style="margin: 0; font-size: 17px; color: #0f172a; font-weight: 700;">$ {{ $data['monto_actualizado'] }}</p>
                        </td>
                    @endif
                </tr>
            </table>
        </td>
    </tr>
</table>

<!-- Aviso -->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #fffbeb; border: 1px solid #fef3c7; border-left: 4px solid #f59e0b; border-radius: 6px; margin-bottom: 24px;">
    <tr>
        <td style="padding: 16px 20px;">
            <p style="margin: 0; color: #92400e; font-size: 13px; line-height: 1.5; font-weight: 500;">
                <strong>Recordatorio:</strong> El registro permanece en estado vencido. Te solicitamos regularizar el importe actualizado a través de la administración institucional o de tu tutor responsable.
            </p>
        </td>
    </tr>
</table>

<p style="margin: 0; font-size: 13px; color: #64748b;">
    <em>Si ya efectuaste el pago antes de recibir este aviso, desestima este mensaje mientras se completa su verificación.</em>
</p>
@endsection