<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Ficha de cadete</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 12px;
        }

        h1 {
            text-align: center;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        th,
        td {
            border: 1px solid #000;
            padding: 6px;
            text-align: left;
        }
    </style>
</head>

<body>
    <h1>Ficha de cadete</h1>
    <h2>{{ $cadete->nombre }} - {{ $cadete->apellido }}</h2>

    <table>
        <thead>
            <tr>
                <th>Periodo</th>
                <th>Monto</th>
                <th>Año</th>
                <th>Fecha Pendiente</th>
                <th>Fecha Vencimiento</th>
            </tr>
        </thead>

        <tbody>
            @foreach ($cadete->cuotas as $cuota)
            <tr>
                <td>{{ $cuota->periodo }}</td>
                <td>{{ $cuota->monto }}</td>
                <td>{{ $cuota->anio }}</td>
                <td>{{ $cuota->fecha_pendiente }}</td>
                <td>{{ $cuota->fecha_vencimiento }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <p>Numeros de cuotas del cadete: {{ $cadete->cuotas->count() }}</p>
    <p>Fecha en la que se genero el documento: {{ $fecha }}</p>
</body>

</html>