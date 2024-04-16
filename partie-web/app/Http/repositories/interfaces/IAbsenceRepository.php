<?php

namespace App\Http\repositories\interfaces;

use App\Models\Absence;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

interface IAbsenceRepository
{
    public function getAll(): Builder;

    public function findById($id): ?Absence;

    public function create(array $data): Absence;

    public function update(Absence $absence, array $data): Absence;

    public function delete(Absence $absence): void;

    public function paginate($perPage = 10);

    public function getAbsencesByStudentId($studentId): Collection;

    public function search(array $criteria): Collection;
}
