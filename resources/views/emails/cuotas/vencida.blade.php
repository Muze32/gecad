@extends('emails.layout')

@section('title', 'Aviso de Cuota Vencida - GECAD')

@section('content')
<p style="margin-top: 0; margin-bottom: 16px; font-size: 18px; color: #0f172a; font-weight: 600;">
    Estimado/a {{ $data['tutor_nombre'] ?? 'Tutor/a' }},
</p>

<p style="margin-top: 0; margin-bottom: 24px; color: #475569;">
    Te informamos que se ha registrado el vencimiento de una cuota correspondiente al cursado del cadete <strong>{{ $data['cadete_nombre'] }}</strong> en la institución. A continuación encontrarás el detalle del comprobante pendiente:
</p>

<!-- Tarjeta de Detalle de Cuota -->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; border-radius: 8px; margin-bottom: 24px; border: 1px solid #e2e8f0;">
    <!-- Fila Estado y Concepto -->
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
                            Vencida
                        </span>
                    </td>
                </tr>
            </table>
        </td>
    </tr>

    <!-- Fila Fecha de Vencimiento e Importe -->
    <tr>
        <td style="padding: 18px 24px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                    <td width="50%" style="text-align: left; vertical-align: top;">
                        <p style="margin: 0 0 4px 0; font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Fecha de Vencimiento</p>
                        <p style="margin: 0; font-size: 15px; color: #0f172a; font-weight: 500;">{{ $data['fecha_vencimiento'] }}</p>
                    </td>
                    <td width="50%" style="text-align: right; vertical-align: top;">
                        <p style="margin: 0 0 4px 0; font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Importe Adeudado</p>
                        <p style="margin: 0; font-size: 17px; color: #0f172a; font-weight: 700;">$ {{ $data['monto'] }}</p>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>

<!-- Nota de Regularización -->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #fef2f2; border: 1px solid #fee2e2; border-left: 4px solid #ef4444; border-radius: 6px; margin-bottom: 24px;">
    <tr>
        <td style="padding: 16px 20px;">
            <p style="margin: 0; color: #991b1b; font-size: 13px; line-height: 1.5; font-weight: 500;">
                <strong>Acción requerida:</strong> Te solicitamos regularizar el pago a la brevedad comunicándote con la administración de la Escuela de Cadetes.
            </p>
        </td>
    </tr>
</table>

<p style="margin: 0; font-size: 13px; color: #64748b;">
    <em>Nota: Si ya realizaste el pago correspondiente en las últimas horas, por favor desestima este aviso mientras se procesa la acreditación.</em>
</p>
@endsection