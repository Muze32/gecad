<?php

use App\Exports\TutoresPlantillaExport;
use App\Models\Cadete;
use App\Models\EstadoCadete;
use App\Models\Permission;
use App\Models\Tutor;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Maatwebsite\Excel\Facades\Excel;

beforeEach(function () {
    Permission::firstOrCreate(['name' => 'listar tutores', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'crear tutores', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'ver tutores', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'editar tutores', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'eliminar tutores', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'descargar reportes', 'guard_name' => 'web']);
});

test('un usuario sin permiso no puede listar tutores', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get('/tutores')
        ->assertForbidden();
});

test('un usuario con permiso puede listar tutores', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('listar tutores');

    $this->actingAs($user)
        ->get('/tutores')
        ->assertOk();
});

test('un usuario con permiso puede crear un tutor', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('crear tutores');

    $this->actingAs($user)
        ->post('/tutores', [
            'dni' => '25123456',
            'apellido' => 'Martínez',
            'nombre' => 'Carlos',
            'email' => 'carlos.martinez@example.com',
            'telefono' => '1133445566',
            'direccion' => 'Mitre 450',
        ])
        ->assertRedirect('/tutores');

    $this->assertDatabaseHas('tutores', [
        'dni' => '25123456',
        'apellido' => 'Martínez',
        'nombre' => 'Carlos',
    ]);
});

test('un usuario con permiso puede ver un tutor', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('ver tutores');

    $tutor = Tutor::factory()->create();

    $this->actingAs($user)
        ->get("/tutores/{$tutor->id}")
        ->assertOk();
});

test('un usuario con permiso puede actualizar un tutor', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('editar tutores');

    $tutor = Tutor::factory()->create();

    $this->actingAs($user)
        ->put("/tutores/{$tutor->id}", [
            'dni' => $tutor->dni,
            'apellido' => 'Actualizado',
            'nombre' => 'Nombre',
            'email' => 'actualizado@example.com',
            'telefono' => '1100000000',
            'direccion' => 'Nueva 123',
        ])
        ->assertRedirect('/tutores');

    $this->assertDatabaseHas('tutores', [
        'id' => $tutor->id,
        'apellido' => 'Actualizado',
        'email' => 'actualizado@example.com',
    ]);
});

test('un usuario con permiso puede desactivar un tutor', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('eliminar tutores');

    $tutor = Tutor::factory()->create();

    $this->actingAs($user)
        ->delete("/tutores/{$tutor->id}")
        ->assertRedirect('/tutores');

    $this->assertSoftDeleted('tutores', ['id' => $tutor->id]);
});

test('un usuario con permiso puede descargar la plantilla de tutores', function () {
    Excel::fake();

    $user = User::factory()->create();
    $user->givePermissionTo('crear tutores');

    $this->actingAs($user)
        ->get('/tutores/plantilla')
        ->assertOk();

    Excel::assertDownloaded('plantilla_tutores.xlsx', function ($export) {
        return $export instanceof TutoresPlantillaExport;
    });
});

test('un usuario con permiso puede importar tutores', function () {
    Excel::fake();

    $user = User::factory()->create();
    $user->givePermissionTo('crear tutores');

    $archivo = UploadedFile::fake()->create('tutores.xlsx');

    $this->actingAs($user)
        ->post('/tutores/import', ['archivo' => $archivo])
        ->assertRedirect('/tutores');

    Excel::assertImported('tutores.xlsx');
});

