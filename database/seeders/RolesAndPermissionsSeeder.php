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

        //Define por los permisos del sistema
        $modulos = [
            'cadetes' => ['listar', 'crear', 'ver', 'editar', 'eliminar'],
            'tutores' => ['listar', 'crear', 'ver', 'editar', 'eliminar'],
            'cuotas' => ['listar', 'crear', 'ver', 'editar', 'eliminar'],
            'usuarios' => ['listar', 'crear', 'ver', 'editar', 'eliminar'],
            'roles' => ['listar', 'crear', 'ver', 'editar', 'eliminar'],
            'permisos' => ['listar', 'crear', 'ver', 'editar', 'eliminar'],
        ];

        $permisosPorRol = [
            'informatico' => [
                'usuarios' => $modulos['usuarios'],
                'roles' => $modulos['roles'],
                'permisos' => $modulos['permisos'],
            ],

            'contador' => [
                'cadetes' => $modulos['cadetes'],
                'tutores' => $modulos['tutores'],
                'cuotas' => $modulos['cuotas'],
            ],

            'consulta' => [
                'cadetes' => ['listar', 'ver'],
                'tutores' => ['listar', 'ver'],
                'cuotas' => ['listar', 'ver'],
            ],
        ];

        //Crea los permisos
        foreach ($modulos as $modulo => $acciones) {
            foreach ($acciones as $accion) {
                Permission::firstOrCreate(['name' => "$accion $modulo"]);
            }
        }

        Permission::firstOrCreate(['name' => 'descargar reportes']);
        Permission::firstOrCreate(['name' => 'ver dashboard']);
        Permission::firstOrCreate(['name' => 'ver auditoria contable']);
        Permission::firstOrCreate(['name' => 'ver auditoria seguridad']);

        //Crear roles
        $rolSuperAdmin = Role::firstOrCreate(['name' => 'super-admin']);
        $rolInformatico = Role::firstOrCreate(['name' => 'informatico']);
        $rolContador = Role::firstOrCreate(['name' => 'contador']);
        $rolConsulta = Role::firstOrCreate(['name' => 'consulta']);

        //Asignar permisos a roles
        $rolSuperAdmin->givePermissionTo(Permission::all());
        $rolContador->givePermissionTo(['descargar reportes', 'ver dashboard', 'ver auditoria contable']);
        $rolInformatico->givePermissionTo(['ver auditoria seguridad']);

        foreach ($permisosPorRol as $nombreRol => $modulos) {
            $rol = Role::findByName($nombreRol);

            foreach ($modulos as $modulo => $acciones) {
                foreach ($acciones as $accion) {
                    $permiso = Permission::findByName(
                        "$accion $modulo"
                    );

                    $rol->givePermissionTo($permiso);
                }
            }
        };

        //Crear usuarios de prueba y asignarles roles
        // SUPER-ADMIN
        $superAdminUser = User::firstOrCreate(
            ['email' => 'miusuario@mimail.com'],
            [
                'name' => 'Super Administrador',
                'password' => bcrypt('1234'),
            ]
        );
        $superAdminUser->assignRole($rolSuperAdmin);

        // Informatico
        $informaticoUser = User::firstOrCreate(
            ['email' => 'informatico@example.com'],
            [
                'name' => 'Informatico',
                'password' => bcrypt('1234'),
            ]
        );
        $informaticoUser->assignRole($rolInformatico);

        // Contador
        $contadorUser = User::firstOrCreate(
            ['email' => 'contador@example.com'],
            [
                'name' => 'Juan Pérez',
                'password' => bcrypt('1234'),
            ]
        );
        $contadorUser->assignRole($rolContador);

        // GUEST
        $consultaUser = User::firstOrCreate(
            ['email' => 'consulta@example.com'],
            [
                'name' => 'Usuario Consulta',
                'password' => bcrypt('1234'),
            ]
        );
        $consultaUser->assignRole($rolConsulta);
    }
}
