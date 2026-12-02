@extends('emails.layout')

@section('content')
<p style="margin-top: 0; margin-bottom: 16px; font-size: 18px; color: #0f172a; font-weight: 600;">
    Hola, {{ $data['name'] }}:
</p>

<p style="margin-top: 0; margin-bottom: 24px; color: #475569;">
    Te informamos que se han actualizado los datos de tu cuenta en el sistema <strong>GECAD</strong>. A continuación se detallan los cambios registrados:
</p>

<!-- Tarjeta de datos con diseño moderno -->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; border-radius: 8px; margin-bottom: 24px; border: 1px solid #e2e8f0;">
    <tr>
        <td style="padding: 20px 24px; border-bottom: 1px solid #e2e8f0;">
            <p style="margin: 0 0 4px 0; font-size: 12px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Usuario</p>
            <p style="margin: 0; font-size: 15px; color: #0f172a; font-weight: 600;">{{ $data['user_nombre'] }}</p>
        </td>
    </tr>
    <tr>
        <td style="padding: 20px 24px;">
            <p style="margin: 0 0 4px 0; font-size: 12px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Correo Electrónico</p>
            <p style="margin: 0; font-size: 15px; color: #0f172a; font-weight: 600;">{{ $data['user_email'] }}</p>
        </td>
    </tr>
</table>

<!-- Alerta de seguridad refinada -->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #fffbeb; border: 1px solid #fef3c7; border-left: 4px solid #f59e0b; border-radius: 6px; margin-bottom: 0;">
    <tr>
        <td style="padding: 16px 20px;">
            <p style="margin: 0; color: #92400e; font-size: 13px; line-height: 1.5; font-weight: 500;">
                <strong>¿No reconoces esta acción?</strong> Si no realizaste este cambio, comunícate de inmediato con el administrador del sistema para proteger tu cuenta.
            </p>
        </td>
    </tr>
</table>
@endsection