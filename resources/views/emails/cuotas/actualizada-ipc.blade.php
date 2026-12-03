@extends('emails.layout')

@section('title', 'Actualización de Cuota por IPC - GECAD')

@section('content')
<p style="margin-top: 0; margin-bottom: 16px; font-size: 18px; color: #0f172a; font-weight: 600;">
    Estimado/a {{ $data['tutor_nombre'] ?? 'Tutor/a' }},
</p>

<p style="margin-top: 0; margin-bottom: 24px; color: #475569;">
    Le informamos que, al encontrarse vencida la cuota correspondiente al cadete
    <strong style="color: #0f172a;">{{ $data['cadete_nombre'] }}</strong>,
    se ha aplicado la actualización establecida según la variación del Índice de Precios al Consumidor (IPC).
</p>

<!-- Tabla de resumen -->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse; margin-bottom: 24px; font-size: 14px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
    <tr>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 45%;">Cadete</td>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #0f172a;">{{ $data['cadete_nombre'] }}</td>
    </tr>
    <tr>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #64748b;">Concepto</td>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">{{ $data['concepto'] }}</td>
    </tr>
    <tr>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #64748b;">Fecha de vencimiento</td>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">{{ $data['fecha_vencimiento'] }}</td>
    </tr>
    <tr>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #64748b;">Monto original</td>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">$ {{ $data['monto_original'] }}</td>
    </tr>
    <tr>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #64748b;">Variación IPC aplicada</td>
        <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #b45309; font-weight: 700;">{{ $data['porcentaje_ipc'] }}</td>
    </tr>
    <tr style="background-color: #eff6ff;">
        <td style="padding: 12px 14px; font-weight: 700; color: #1e3a8a; font-size: 15px;">Nuevo monto a abonar</td>
        <td style="padding: 12px 14px; font-weight: 700; color: #1e3a8a; font-size: 16px;">$ {{ $data['monto_actualizado'] }}</td>
    </tr>
</table>

<p style="margin: 0; font-size: 13px; line-height: 1.5; color: #64748b;">
    <em>Ante cualquier consulta o si ya regularizó su situación recientemente, por favor comuníquese con la administración.</em>
</p>
@endsection