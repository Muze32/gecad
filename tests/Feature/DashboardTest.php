<?php

use App\Models\Permission;
use App\Models\User;

beforeEach(function () {
    Permission::firstOrCreate(['name' => 'ver dashboard', 'guard_name' => 'web']);
});

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('authenticated users without permission cannot visit the dashboard', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertForbidden();
});

test('authenticated users can visit the dashboard', function () {
    $user = User::factory()->create();
    $user->givePermissionTo('ver dashboard');
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertOk();
});
