<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Illuminate\Routing\Attributes\Controllers\Middleware;

class RoleController extends Controller
{
    #[Middleware('permission:listar roles')]
    public function index()
    {
        return Inertia::render('roles/index', [
            'roles' => Role::with('permissions')->get()
        ]);
    }

    #[Middleware('permission:crear roles')]
    public function create()
    {
        return Inertia::render('roles/create', [
            'permissions' => Permission::all()
        ]);
    }

    #[Middleware('permission:crear roles')]
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:roles,name',
            'permissions' => 'array'
        ]);

        $role = Role::create(['name' => $request->name]);
        $role->syncPermissions($request->permissions);

        return redirect()->route('roles.index')->with('success', 'Rol creado correctamente.');
    }

    #[Middleware('permission:ver roles')]
    public function show(Role $role)
    {
        return Inertia::render('roles/show', [
            'role' => $role->load('permissions')
        ]);
    }

    #[Middleware('permission:editar roles')]
    public function edit(Role $role)
    {
        return Inertia::render('roles/edit', [
            'role' => $role,
            'rolePermissions' => $role->permissions->pluck('name'),
            'permissions' => Permission::all()
        ]);
    }

    #[Middleware('permission:editar roles')]
    public function update(Request $request, Role $role)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:roles,name,' . $role->id,
            'permissions' => 'array'
        ]);

        $role->update(['name' => $request->name]);
        $role->syncPermissions($request->permissions);

        return redirect()->route('roles.index')->with('success', 'Rol actualizado correctamente.');
    }

    #[Middleware('permission:eliminar roles')]
    public function destroy(Role $role)
    {
        $role->delete();

        return redirect()->route('roles.index')->with('success', 'Rol eliminado correctamente.');
    }
}
