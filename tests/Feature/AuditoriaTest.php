<?php

use App\Models\Cadete;
use App\Models\CuotaCadete;
use App\Models\EstadoCadete;
use App\Models\EstadoCuota;
use App\Models\Permission;
use App\Models\User;
use Spatie\Activitylog\Models\Activity;

beforeEach(function () {
    Permission::firstOrCreate(['name' => 'ver auditoria contable', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'ver auditoria seguridad', 'guard_name' => 'web']);
});

test('un usuario sin permiso no puede ver auditoria contable ni de seguridad', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get('/auditoria')->assertForbidden();
    $this->actingAs($user)->get('/auditoria/seguridad')->assertForbidden();
});

test('un usuario con permiso puede ver la auditoria contable', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('ver auditoria contable');

    $this->actingAs($user)
        ->get('/auditoria')
        ->assertOk();
});

test('un usuario con permiso puede ver la auditoria de seguridad', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('ver auditoria seguridad');

    $this->actingAs($user)
        ->get('/auditoria/seguridad')
        ->assertOk();
});

test('auditoria contable filtra por modelo y transforma estado_id', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('ver auditoria contable');

    $estadoCadete = EstadoCadete::create(['nombre' => 'Al día']);
    $estadoCuota = EstadoCuota::create(['nombre' => 'Pendiente']);
    $cadete = Cadete::factory()->create([
        'estado_id' => $estadoCadete->id,
        'tutor_id' => null,
    ]);

    Activity::create([
        'log_name' => 'contable',
        'description' => 'Cadete actualizado',
        'event' => 'updated',
        'subject_type' => Cadete::class,
        'subject_id' => $cadete->id,
        'causer_type' => User::class,
        'causer_id' => $user->id,
        'properties' => [
            'attributes' => ['estado_id' => $estadoCadete->id],
            'old' => ['estado_id' => $estadoCadete->id],
        ],
    ]);

    Activity::create([
        'log_name' => 'contable',
        'description' => 'Cuota actualizada',
        'event' => 'updated',
        'subject_type' => CuotaCadete::class,
        'subject_id' => 1,
        'causer_type' => User::class,
        'causer_id' => $user->id,
        'properties' => [
            'attributes' => ['estado_id' => $estadoCuota->id],
        ],
    ]);

    $response = $this->actingAs($user)->get('/auditoria?modelo=Cadete&evento=updated&porPagina=5');

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('Auditoria/Index')
        ->where('titulo', 'Auditoría Contable')
        ->where('filtros.modelo', 'Cadete')
        ->where('filtros.evento', 'updated')
        ->where('filtros.porPagina', '5')
        ->has('actividades.data', 1)
        ->where('actividades.data.0.properties.attributes.estado', 'Al día')
    );
});
