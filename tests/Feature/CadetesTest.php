<?php

use App\Exports\CadetesExport;
use App\Exports\CadetesPlantillaExport;
use App\Models\Cadete;
use App\Models\Cuota;
use App\Models\EstadoCadete;
use App\Models\EstadoCuota;
use App\Models\Permission;
use App\Models\Tutor;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Maatwebsite\Excel\Facades\Excel;

beforeEach(function () {
    Permission::firstOrCreate(['name' => 'listar cadetes', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'crear cadetes', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'ver cadetes', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'editar cadetes', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'eliminar cadetes', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'descargar reportes', 'guard_name' => 'web']);
});

test('un usuario sin permiso no puede listar cadetes', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get('/cadetes')
        ->assertForbidden();
});

test('un usuario con permiso puede listar cadetes', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('listar cadetes');

    $this->actingAs($user)
        ->get('/cadetes')
        ->assertOk();
});

test('un usuario con permiso puede crear un cadete', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('crear cadetes');

    $estado = EstadoCadete::create(['nombre' => 'Al día']);
    $tutor = Tutor::create([
        'dni' => '20111222',
        'apellido' => 'Pérez',
        'nombre' => 'Juan',
        'email' => 'juan.perez@example.com',
        'telefono' => '1122334455',
        'direccion' => 'Calle Falsa 123',
    ]);

    $this->actingAs($user)
        ->post('/cadetes', [
            'dni' => '40123456',
            'apellido' => 'Gómez',
            'nombre' => 'Lucas',
            'email' => 'lucas.gomez@example.com',
            'telefono' => '1199887766',
            'direccion_real' => 'Av. Siempreviva 742',
            'direccion_cursado' => 'Av. Siempreviva 742',
            'anio' => 1,
            'estado_id' => $estado->id,
            'tutor_id' => $tutor->id,
            'cuotas' => [],
        ])
        ->assertRedirect('/cadetes');

    $this->assertDatabaseHas('cadetes', [
        'dni' => '40123456',
        'apellido' => 'Gómez',
        'nombre' => 'Lucas',
    ]);
});

test('un usuario con permiso puede ver un cadete', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('ver cadetes');

    $estado = EstadoCadete::create(['nombre' => 'Al día']);
    $cadete = Cadete::factory()->create(['estado_id' => $estado->id, 'tutor_id' => null]);

    $this->actingAs($user)
        ->get("/cadetes/{$cadete->id}")
        ->assertOk();
});

test('un usuario con permiso puede actualizar un cadete', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('editar cadetes');

    $estado = EstadoCadete::create(['nombre' => 'Al día']);
    $tutor = Tutor::factory()->create();
    $cadete = Cadete::factory()->create(['estado_id' => $estado->id, 'tutor_id' => $tutor->id]);

    $this->actingAs($user)
        ->put("/cadetes/{$cadete->id}", [
            'dni' => $cadete->dni,
            'apellido' => 'Actualizado',
            'nombre' => $cadete->nombre,
            'email' => 'actualizado@example.com',
            'telefono' => '1100001111',
            'direccion_real' => 'Dir real',
            'direccion_cursado' => 'Dir cursado',
            'anio' => $cadete->anio,
            'estado_id' => $estado->id,
            'tutor_id' => $tutor->id,
            'cuotas' => [],
        ])
        ->assertRedirect('/cadetes');

    $this->assertDatabaseHas('cadetes', [
        'id' => $cadete->id,
        'apellido' => 'Actualizado',
        'email' => 'actualizado@example.com',
    ]);
});

test('un usuario con permiso puede desactivar y reactivar un cadete', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('eliminar cadetes');

    $estado = EstadoCadete::create(['nombre' => 'Al día']);
    $cadete = Cadete::create([
        'dni' => '40999888',
        'apellido' => 'López',
        'nombre' => 'Ana',
        'email' => 'ana.lopez@example.com',
        'telefono' => '1144556677',
        'direccion_real' => 'Calle 1',
        'direccion_cursado' => 'Calle 1',
        'anio' => 2,
        'estado_id' => $estado->id,
    ]);

    $this->actingAs($user)
        ->from(route('cadetes.index'))
        ->delete(route('cadetes.destroy', $cadete))
        ->assertRedirect(route('cadetes.index'))
        ->assertSessionHas('success');

    $this->assertSoftDeleted($cadete);

    $this->actingAs($user)
        ->from(route('cadetes.index'))
        ->patch(route('cadetes.restore', $cadete))
        ->assertRedirect(route('cadetes.index'))
        ->assertSessionHas('success');

    $this->assertNotSoftDeleted($cadete);
});

test('un usuario con permiso puede generar cuotas para un cadete', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('editar cadetes');

    $estadoCadete = EstadoCadete::create(['nombre' => 'Al día']);
    $estadoPendiente = EstadoCuota::create(['nombre' => 'Pendiente']);
    $cadete = Cadete::factory()->create([
        'anio' => 1,
        'estado_id' => $estadoCadete->id,
        'tutor_id' => null,
    ]);

    $cuota = Cuota::factory()->create([
        'mes' => 3,
        'anio' => 2026,
        'anio_cursado' => 1,
    ]);

    $this->actingAs($user)
        ->put("/cadetes/{$cadete->id}/generate", ['anio_cursado' => 1])
        ->assertRedirect();

    $this->assertDatabaseHas('cuota_cadete', [
        'cadete_id' => $cadete->id,
        'cuota_id' => $cuota->id,
        'estado_id' => $estadoPendiente->id,
    ]);
});

test('un usuario con permiso puede descargar la plantilla de cadetes', function () {
    Excel::fake();

    $user = User::factory()->create();
    $user->givePermissionTo('crear cadetes');

    $this->actingAs($user)
        ->get('/cadetes/plantilla')
        ->assertOk();

    Excel::assertDownloaded('plantilla_cadetes.xlsx', function ($export) {
        return $export instanceof CadetesPlantillaExport;
    });
});

test('un usuario con permiso puede importar cadetes', function () {
    Excel::fake();

    $user = User::factory()->create();
    $user->givePermissionTo('crear cadetes');

    $archivo = UploadedFile::fake()->create('cadetes.xlsx');

    $this->actingAs($user)
        ->post('/cadetes/import', ['archivo' => $archivo])
        ->assertRedirect('/cadetes');

    Excel::assertImported('cadetes.xlsx');
});

test('un usuario con permiso puede exportar cadetes', function () {
    Excel::fake();

    $user = User::factory()->create();
    $user->givePermissionTo('descargar reportes');

    $this->actingAs($user)
        ->get('/cadetes/export')
        ->assertOk();

    Excel::assertDownloaded('reporte_cadetes.xlsx', function ($export) {
        return $export instanceof CadetesExport;
    });
});

test('un usuario con permiso puede descargar la ficha de un cadete', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('descargar reportes');

    $estado = EstadoCadete::create(['nombre' => 'Al día']);
    $cadete = Cadete::factory()->create(['estado_id' => $estado->id, 'tutor_id' => null]);

    $response = $this->actingAs($user)->get("/cadetes/{$cadete->id}/ficha");

    $response->assertOk();
    expect($response->headers->get('content-disposition'))->toContain('ficha-'.$cadete->id.'.pdf');
});
