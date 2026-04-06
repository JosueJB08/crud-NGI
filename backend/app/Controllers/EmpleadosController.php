<?php
namespace App\Controllers;
use App\Middleware\AuthMiddleware;
use App\Services\EmpleadosService;

class EmpleadosController extends BaseController {
    private EmpleadosService $service;
    public function __construct() { $this->service = new EmpleadosService(); }

    public function index(): void {
        AuthMiddleware::handle();
        try { $this->success($this->service->listar()); }
        catch (\Throwable $e) { $this->error($e->getMessage(), 500); }
    }

    public function show(int $id): void {
        AuthMiddleware::handle();
        try { $this->success($this->service->obtener($id)); }
        catch (\RuntimeException $e) { $this->error($e->getMessage(), $e->getCode() ?: 404); }
    }

    public function store(): void {
        $sesion = AuthMiddleware::handle();
        try { $this->success($this->service->crear($this->body(), $sesion['usuario']), 'Registro creado', 201); }
        catch (\InvalidArgumentException $e) { $this->error($e->getMessage(), 422); }
        catch (\RuntimeException $e) { $this->error($e->getMessage(), $e->getCode() ?: 400); }
    }

    public function update(int $id): void {
        $sesion = AuthMiddleware::handle();
        try { $this->success($this->service->actualizar($id, $this->body(), $sesion['usuario']), 'Registro actualizado'); }
        catch (\InvalidArgumentException $e) { $this->error($e->getMessage(), 422); }
        catch (\RuntimeException $e) { $this->error($e->getMessage(), $e->getCode() ?: 400); }
    }

    public function destroy(int $id): void {
        AuthMiddleware::handle();
        try { $this->service->eliminar($id); $this->success(null, 'Registro eliminado'); }
        catch (\RuntimeException $e) { $this->error($e->getMessage(), $e->getCode() ?: 400); }
    }
}
