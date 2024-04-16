<?php

namespace App\Http\Services\interfaces;

use App\Models\Absence;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

interface IAbsenceService
{
    public function getAllAbsences(): Builder;

    public function createAbsence(array $data): Absence;

    public function updateAbsence(Absence $absence, array $data): Absence;

    public function deleteAbsence(Absence $absence): void;

    public function getAbsencesByStudentId($studentId): Collection;

    public function searchAbsences(array $criteria): Collection;
}
