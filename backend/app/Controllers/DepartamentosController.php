<?php

namespace App\Controllers;

use App\Middleware\AuthMiddleware;
use App\Services\DepartamentosService;

class DepartamentosController extends BaseController
{
    private DepartamentosService $service;

    public function __construct()
    {
        $this->service = new DepartamentosService();
    }

    // GET /departamentos
    public function index(): void
    {
        AuthMiddleware::handle();
        try {
            $data = $this->service->listar();
            $this->success($data);
        } catch (\Throwable $e) {
            $this->error($e->getMessage(), 500);
        }
    }

    // GET /departamentos/{id}
    public function show(int $id): void
    {
        AuthMiddleware::handle();
        try {
            $this->success($this->service->obtener($id));
        } catch (\RuntimeException $e) {
            $this->error($e->getMessage(), $e->getCode() ?: 404);
        }
    }

    // POST /departamentos
    public function store(): void
    {
        $sesion = AuthMiddleware::handle();
        try {
            $body = $this->body();
            $nuevo = $this->service->crear($body, $sesion['usuario']);
            $this->success($nuevo, 'Departamento creado correctamente', 201);
        } catch (\InvalidArgumentException $e) {
            $this->error($e->getMessage(), 422);
        } catch (\RuntimeException $e) {
            $this->error($e->getMessage(), $e->getCode() ?: 400);
        }
    }

    // PUT /departamentos/{id}
    public function update(int $id): void
    {
        $sesion = AuthMiddleware::handle();
        try {
            $body = $this->body();
            $actualizado = $this->service->actualizar($id, $body, $sesion['usuario']);
            $this->success($actualizado, 'Departamento actualizado correctamente');
        } catch (\InvalidArgumentException $e) {
            $this->error($e->getMessage(), 422);
        } catch (\RuntimeException $e) {
            $this->error($e->getMessage(), $e->getCode() ?: 400);
        }
    }

    // DELETE /departamentos/{id}
    public function destroy(int $id): void
    {
        AuthMiddleware::handle();
        try {
            $this->service->eliminar($id);
            $this->success(null, 'Departamento eliminado correctamente');
        } catch (\RuntimeException $e) {
            $this->error($e->getMessage(), $e->getCode() ?: 400);
        }
    }
}
