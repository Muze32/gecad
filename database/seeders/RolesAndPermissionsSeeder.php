<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //Limpiar la caché de los permisos de Spatie
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        //Crear permisos
        Permission::firstOrCreate(['name' => 'listar cadetes']);
        Permission::firstOrCreate(['name' => 'listar usuarios']);
        Permission::firstOrCreate(['name' => 'listar roles']);
        Permission::firstOrCreate(['name' => 'listar permisos']);
        Permission::firstOrCreate(['name' => 'crear cadetes']);
        Permission::firstOrCreate(['name' => 'ver cadetes']);
        Permission::firstOrCreate(['name' => 'editar cadetes']);
        Permission::firstOrCreate(['name' => 'eliminar cadetes']);
        Permission::firstOrCreate(['name' => 'descargar reportes']);

        //Crear roles
        $roleSuperAdmin = Role::firstOrCreate(['name' => 'super-admin']);
        $roleAdmin = Role::firstOrCreate(['name' => 'admin']);
        $roleUser = Role::firstOrCreate(['name' => 'user']);
        $roleGuest = Role::firstOrCreate(['name' => 'guest']);

        //Asignar permisos a roles
        $roleSuperAdmin->givePermissionTo(Permission::all());
        $roleAdmin->givePermissionTo(['listar cadetes', 'crear cadetes', 'editar cadetes']);
        $roleUser->givePermissionTo(['listar cadetes', 'descargar reportes']);
        $roleGuest->givePermissionTo(['listar cadetes']);

        //Crear usuarios de prueba y asignarles roles
        // SUPER-ADMINs
        $superAdminUser = User::firstOrCreate(
            ['email' => 'miusuario@mimail.com'],
            [
                'name' => 'Super Administrador',
                'password' => bcrypt('1234'),
            ]
        );
        $superAdminUser->assignRole($roleSuperAdmin);

        // ADMIN
        $adminUser = User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin',
                'password' => bcrypt('1234'),
            ]
        );
        $adminUser->assignRole($roleAdmin);

        // USER
        $normalUser = User::firstOrCreate(
            ['email' => 'user@example.com'],
            [
                'name' => 'Juan Pérez',
                'password' => bcrypt('1234'),
            ]
        );
        $normalUser->assignRole($roleUser);

        // GUEST
        $guestUser = User::firstOrCreate(
            ['email' => 'guest@example.com'],
            [
                'name' => 'Usuario Invitado',
                'password' => bcrypt('1234'),
            ]
        );
        $guestUser->assignRole($roleGuest);
    }
}
