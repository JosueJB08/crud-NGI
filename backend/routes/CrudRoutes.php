<?php

use App\Controllers\DepartamentosController;
use App\Controllers\PuestosController;
use App\Controllers\EmpleadosController;
use App\Controllers\ModulosController;
use App\Controllers\PermisosController;
use App\Controllers\PerfilController;
use App\Controllers\UsuariosController;

// ─── Departamentos ────────────────────────────────────────────────
$router->get('/departamentos',        [DepartamentosController::class, 'index']);
$router->get('/departamentos/{id}',   [DepartamentosController::class, 'show']);
$router->post('/departamentos',       [DepartamentosController::class, 'store']);
$router->put('/departamentos/{id}',   [DepartamentosController::class, 'update']);
$router->delete('/departamentos/{id}',[DepartamentosController::class, 'destroy']);

// ─── Puestos ──────────────────────────────────────────────────────
$router->get('/puestos',              [PuestosController::class, 'index']);
$router->get('/puestos/{id}',         [PuestosController::class, 'show']);
$router->post('/puestos',             [PuestosController::class, 'store']);
$router->put('/puestos/{id}',         [PuestosController::class, 'update']);
$router->delete('/puestos/{id}',      [PuestosController::class, 'destroy']);

// ─── Empleados ────────────────────────────────────────────────────
$router->get('/empleados',            [EmpleadosController::class, 'index']);
$router->get('/empleados/{id}',       [EmpleadosController::class, 'show']);
$router->post('/empleados',           [EmpleadosController::class, 'store']);
$router->put('/empleados/{id}',       [EmpleadosController::class, 'update']);
$router->delete('/empleados/{id}',    [EmpleadosController::class, 'destroy']);

// ─── Módulos ──────────────────────────────────────────────────────
$router->get('/modulos',              [ModulosController::class, 'index']);
$router->get('/modulos/{id}',         [ModulosController::class, 'show']);
$router->post('/modulos',             [ModulosController::class, 'store']);
$router->put('/modulos/{id}',         [ModulosController::class, 'update']);
$router->delete('/modulos/{id}',      [ModulosController::class, 'destroy']);

// ─── Permisos ─────────────────────────────────────────────────────
$router->get('/permisos',             [PermisosController::class, 'index']);
$router->get('/permisos/{id}',        [PermisosController::class, 'show']);
$router->post('/permisos',            [PermisosController::class, 'store']);
$router->put('/permisos/{id}',        [PermisosController::class, 'update']);
$router->delete('/permisos/{id}',     [PermisosController::class, 'destroy']);

// ─── Perfil ───────────────────────────────────────────────────────
$router->get('/perfil',               [PerfilController::class, 'index']);
$router->get('/perfil/{id}',          [PerfilController::class, 'show']);
$router->post('/perfil',              [PerfilController::class, 'store']);
$router->put('/perfil/{id}',          [PerfilController::class, 'update']);
$router->delete('/perfil/{id}',       [PerfilController::class, 'destroy']);

// ─── Usuarios ─────────────────────────────────────────────────────
$router->get('/usuarios',             [UsuariosController::class, 'index']);
$router->get('/usuarios/{id}',        [UsuariosController::class, 'show']);
$router->post('/usuarios',            [UsuariosController::class, 'store']);
$router->put('/usuarios/{id}',        [UsuariosController::class, 'update']);
$router->delete('/usuarios/{id}',     [UsuariosController::class, 'destroy']);
