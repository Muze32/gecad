<h2>Notificación de cuota vencida</h2>

<p>Hola {{ $cadete->nombre }} {{ $cadete->apellido }},</p>

<p>
    Te informamos que la cuota correspondiente a
    {{ $cuota->mes }}/{{ $cuota->anio }}
    se encuentra vencida.
</p>

<p>
    Fecha de vencimiento:
    {{ $cuota->fecha_vencimiento }}
</p>

<p>
    Por favor, regularizá tu situación.
</p>