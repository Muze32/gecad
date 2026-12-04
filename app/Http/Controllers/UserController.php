<?php

namespace App\Http\Controllers;

use App\Http\Requests\Users\StoreUserRequest;
use App\Http\Requests\Users\UpdateUserRequest;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Auth;
use App\Mail\SendMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Routing\Attributes\Controllers\Middleware;

class UserController extends Controller
{
    #[Middleware('permission:listar usuarios')]
    public function index(): Response
    {
        return Inertia::render('users/index', [
            'users' => User::with('roles:id,name')->get(['id', 'name', 'email'])
        ]);
    }

    #[Middleware('permission:crear usuarios')]
    public function create(): Response
    {
        return Inertia::render('users/create', [
            'roles' => Role::get(['id', 'name'])
        ]);
    }

    #[Middleware('permission:crear usuarios')]
    public function store(StoreUserRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $validated['password'] = Hash::make($validated['password']);

        // Crear usuario
        $user = User::create($validated);

        // Sincronizar roles de Spatie
        if ($request->has('roles')) {
            $user->syncRoles($request->roles);
        }

        return redirect()->route('users.index')->with('success', 'Usuario creado correctamente.');
    }

    /**
     * Muestra la ficha detallada del usuario incluyendo sus permisos heredados.
     */
    #[Middleware('permission:ver usuarios')]
    public function show(User $user): Response
    {
        return Inertia::render('users/show', [
            'user' => $user->load('roles:id,name'),
            // Obtenemos todos los permisos que el usuario tiene heredados a través de sus roles
            'permissions' => $user->getAllPermissions()->map(fn($perm) => [
                'id' => $perm->id,
                'name' => $perm->name,
            ])
        ]);
    }

    /**
     * Muestra el formulario de edición con los roles actuales pre-marcados.
     */
    #[Middleware('permission:editar usuarios')]
    public function edit(User $user): Response
    {
        return Inertia::render('users/edit', [
            'user' => $user->only(['id', 'name', 'email']),
            'roles' => Role::get(['id', 'name']),
            'userRoles' => $user->roles->pluck('name') // Array de strings para los checkboxes de React
        ]);
    }

    /**
     * Actualiza los datos del usuario y sus roles resguardando la contraseña.
     */
    #[Middleware('permission:editar usuarios')]
    public function update(UpdateUserRequest $request, User $user): RedirectResponse
    {
        Gate::authorize('update', $user);

        $validated = $request->validated();

        // REGLA CRÍTICA DE ROL: Evitar que un Super Admin se quite el rol a sí mismo
        if ($request->user()->id === $user->id && $user->hasRole('super-admin')) {
            // Buscamos si dentro del array 'roles' que viene del formulario se incluyó 'Super Admin'
            if (!in_array('super-admin', $request->input('roles', []))) {
                return redirect()->back()->withErrors([
                    'roles' => 'No puedes quitarte a ti mismo el rol de Super Admin.'
                ])->withInput();
            }
        }

        // Manejo seguro de la contraseña: si no se envía, se remueve del array para no pisarla
        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        // Actualizar datos de identidad
        $user->update($validated);

        $data = array(
            'name' => Auth::user()->name,
            'email' => Auth::user()->email,
            'user_nombre' => $user->name,
            'user_email' => $user->email
        );

        // Sincronización robusta de roles (si se desmarcan todos, limpia la tabla intermedia automáticamente)
        $user->syncRoles($request->input('roles', []));

        //Envia un mail despues de que se validaran todos los datos
        Mail::to($data['email'])->send(new SendMail($data));

        return redirect()->route('users.index')->with('success', 'Usuario actualizado correctamente.');
    }

    #[Middleware('permission:eliminar usuarios')]
    public function destroy(User $user): RedirectResponse
    {
        //Validar la Policy (Llamará al método 'delete' del UserPolicy)
        // Si intenta borrarse a sí mismo, la Policy devolverá false y Laravel lanzará un error 403 automáticamente
        Gate::authorize('delete', $user);

        // Spatie elimina automáticamente las relaciones de la tabla intermedia gracias a claves foráneas cascade
        $user->delete();

        return redirect()->route('users.index')->with('success', 'Usuario eliminado correctamente.');
    }

    #[Middleware('permission:eliminar usuarios')]
    public function restore(User $user): RedirectResponse
    {
        $user->restore();

        return redirect()
            ->route('users.index')
            ->with('success', 'Usuario restaurado correctamente');
    }
}
