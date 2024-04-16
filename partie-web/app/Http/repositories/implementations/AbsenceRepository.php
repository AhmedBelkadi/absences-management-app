<?php

namespace App\Http\repositories\implementations;

use App\Http\repositories\interfaces\IAbsenceRepository;
use App\Models\Absence;
use App\Models\Semestre;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

class AbsenceRepository implements IAbsenceRepository
{
    public function getAll(): Builder
    {
        return Absence::query();
    }

    public function findById($id): ?Absence
    {
        return Absence::find($id);
    }

    public function create(array $data): Absence
    {
        return Absence::create($data);
    }

    public function update(Absence $absence, array $data): Absence
    {
        $absence->update($data);
        return $absence;
    }

    public function delete(Absence $absence): void
    {
        $absence->delete();
    }

    public function paginate($perPage = 10)
    {
        return Absence::paginate($perPage);
    }

    public function getAbsencesByStudentId($studentId): Collection
    {
        return Absence::where('id_etudiant', $studentId)->get();
    }

    public function search(array $criteria): Collection
    {
        $query = Absence::query();

        // Filter by date
        if (!empty($criteria['date'])) {
            $query->where('date', $criteria['date']);
        }

        // Filter by etat
        if (!empty($criteria['etat'])) {
            $query->where('etat', $criteria['etat']);
        }

        if (!empty($criteria['query'])) {
            $query->whereHas('etudiant', function ($query) use ($criteria) {
                $query->where('cne', $criteria['query'])
                    ->orWhere('apogee', $criteria['query']);
            });

        }

        // Filter by relationships
        if (isset($criteria['seance.emploiDuTemps.filiere']) && !empty($criteria['seance.emploiDuTemps.filiere'])) {
            $query->whereHas('seance.emploiDuTemps.filiere', function (Builder $q) use ($criteria) {
                $q->where('id', $criteria['seance.emploiDuTemps.filiere']);
            });
        }

        if (isset($criteria['seance.emploiDuTemps.semestre']) && !empty($criteria['seance.emploiDuTemps.semestre'])) {
//            dd($criteria['seance.emploiDuTemps.semestre']);
            $query->whereHas('seance.emploiDuTemps.semestre', function (Builder $q) use ($criteria) {
//                $q->where('name', $criteria['seance.emploiDuTemps.semestre']);
                $semestre = Semestre::where("id_filiere", $criteria['seance.emploiDuTemps.filiere'])
                    ->where("name", $criteria['seance.emploiDuTemps.semestre'])
                    ->first();
                    $q->where('id', $semestre->id);
            });




        }

        if (isset($criteria['seance.element']) && !empty($criteria['seance.element'])) {
            $query->whereHas('seance.element', function (Builder $q) use ($criteria) {
                $q->where('id', $criteria['seance.element']);
            });
        }

        if (isset($criteria['seance.periode']) && !empty($criteria['seance.periode'])) {
            $query->whereHas('seance.periode', function (Builder $q) use ($criteria) {
                $q->where('id', $criteria['seance.periode']);
            });
        }

        return $query->get();
    }
}
