<?php

namespace App\Http\Services\implementations;

use App\Http\repositories\interfaces\IAbsenceRepository;
use App\Http\Services\interfaces\IAbsenceService;
use App\Models\Absence;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

class AbsenceService implements IAbsenceService
{
    protected IAbsenceRepository $absenceRepository;

    public function __construct(IAbsenceRepository $absenceRepository)
    {
        $this->absenceRepository = $absenceRepository;
    }
    public function getAllAbsences(): Builder
    {
        return $this->absenceRepository->getAll();
    }
    public function createAbsence(array $data): Absence
    {
        return $this->absenceRepository->create($data);
    }
    public function updateAbsence(Absence $absence, array $data): Absence
    {
        return $this->absenceRepository->update($absence, $data);
    }
    public function deleteAbsence(Absence $absence): void
    {
        $this->absenceRepository->delete($absence);
    }
    public function getAbsencesByStudentId($studentId): Collection
    {
        return $this->absenceRepository->getAbsencesByStudentId($studentId);
    }

    public function searchAbsences(array $criteria): Collection
    {
        return $this->absenceRepository->search($criteria);
    }
}
