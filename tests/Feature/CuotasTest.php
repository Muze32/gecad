<?php

use App\Models\Cuota;
use App\Models\Permission;
use App\Models\User;

beforeEach(function () {
    Permission::firstOrCreate(['name' => 'listar cuotas', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'crear cuotas', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'ver cuotas', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'editar cuotas', 'guard_name' => 'web']);
    Permission::firstOrCreate(['name' => 'eliminar cuotas', 'guard_name' => 'web']);
});

test('un usuario sin permiso no puede listar cuotas', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get('/cuotas')
        ->assertForbidden();
});

test('un usuario con permiso puede listar cuotas', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('listar cuotas');

    $this->actingAs($user)
        ->get('/cuotas')
        ->assertOk();
});

test('un usuario con permiso puede crear una cuota', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('crear cuotas');

    $this->actingAs($user)
        ->post('/cuotas', [
            'monto' => 15000.50,
            'mes' => 3,
            'anio' => 2026,
            'anio_cursado' => 1,
            'fecha_vencimiento' => now()->addMonth()->toDateString(),
        ])
        ->assertRedirect('/cuotas');

    $this->assertDatabaseHas('cuotas', [
        'monto' => 15000.50,
        'mes' => 3,
        'anio' => 2026,
        'anio_cursado' => 1,
    ]);
});

test('un usuario con permiso puede ver una cuota', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('ver cuotas');

    $cuota = Cuota::factory()->create();

    $this->actingAs($user)
        ->get("/cuotas/{$cuota->id}")
        ->assertOk();
});

test('un usuario con permiso puede actualizar una cuota', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('editar cuotas');

    $cuota = Cuota::factory()->create([
        'monto' => 10000,
        'mes' => 4,
        'anio' => 2026,
        'anio_cursado' => 2,
    ]);

    $this->actingAs($user)
        ->put("/cuotas/{$cuota->id}", [
            'monto' => 12500.75,
            'mes' => 4,
            'anio' => 2026,
            'anio_cursado' => 2,
            'fecha_vencimiento' => now()->addMonths(2)->toDateString(),
        ])
        ->assertRedirect('/cuotas');

    $this->assertDatabaseHas('cuotas', [
        'id' => $cuota->id,
        'monto' => 12500.75,
    ]);
});

test('un usuario con permiso puede eliminar una cuota', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('eliminar cuotas');

    $cuota = Cuota::factory()->create();

    $this->actingAs($user)
        ->from(route('cuotas.index'))
        ->delete(route('cuotas.destroy', $cuota))
        ->assertRedirect(route('cuotas.index'))
        ->assertSessionHas('success');

    $this->assertModelMissing($cuota);
});
