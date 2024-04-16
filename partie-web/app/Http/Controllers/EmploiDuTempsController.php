<?php

namespace App\Http\Controllers;

use App\Http\Requests\EmploisRequest;
use App\Models\Element;
use App\Models\EmploiDuTemps;
use App\Models\Filiere;
use App\Models\Periode;
use App\Models\Salle;
use App\Models\Semestre;
use Illuminate\Http\Request;

class EmploiDuTempsController extends Controller
{
    public function show( EmploiDuTemps $emploiDuTemps )
    {

    }
    public function index(Request $request)
    {
        $semestres = Semestre::all();
        $filieres = Filiere::all();
        $salles = Salle::all();
        $periodes = Periode::all();
        $elements = Element::all();
        $days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
        if ($request->filled('id_filiere') && $request->filled('name_semestre')) {
            $s = Semestre::where("id_filiere", $request->input("id_filiere"))
                ->where("name", $request->input("name_semestre"))
                ->first();
            $emploi = EmploiDuTemps::with(['filiere', 'semestre', 'seances'])
                ->where("id_semestre", $s->id)
                ->where("id_filiere", $request->input("id_filiere"))
                ->first();

            $schedule = [];
            foreach ($days as $day) {
                $schedule[$emploi->filiere->name][$emploi->semestre->name][$day] = [];
                foreach ($periodes as $periode) {
                    $schedule[$emploi->filiere->name][$emploi->semestre->name][$day][$periode->id] = [];
                    foreach ($emploi->seances as $seance) {
                        if ($seance->day == $day && $seance->id_periode == $periode->id) {
                            $schedule[$emploi->filiere->name][$emploi->semestre->name][$day][$periode->id][] = $seance;
                        }
                    }
                }
            }
        }
        else {
            $emploi = EmploiDuTemps::with(['filiere', 'semestre', 'seances'])
                ->orderBy("created_at", "desc")
                ->first();
            if( !isset($emploi->filiere) ){
                return view("admin.emplois.index", compact("periodes", "salles", "filieres", "semestres"));

            }
            $schedule = [];
            foreach ($days as $day) {
                $schedule[$emploi->filiere->name][$emploi->semestre->name][$day] = [];
                foreach ($periodes as $periode) {
                    $schedule[$emploi->filiere->name][$emploi->semestre->name][$day][$periode->id] = [];
                    foreach ($emploi->seances as $seance) {
                        if ($seance->day == $day && $seance->id_periode == $periode->id) {
                            $schedule[$emploi->filiere->name][$emploi->semestre->name][$day][$periode->id][] = $seance;
                        }
                    }
                }
            }
        }

        return view("admin.emplois.index", compact("periodes", "days", "schedule", "emploi", "salles", "filieres", "semestres", "elements"));
    }
    public function chercher(EmploisRequest $request)
    {
        $semestres = Semestre::all();
        $filieres = Filiere::all();
        $salles = Salle::all();
        $periodes = Periode::all();
        $elements = Element::all();
        $days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

        $s = Semestre::where("id_filiere", $request->input("id_filiere"))
            ->where("name", $request->input("name_semestre"))
            ->first();

        $emploi = EmploiDuTemps::with(['filiere', 'semestre', 'seances'])
            ->where("id_semestre", $s->id)
            ->where("id_filiere", $request->input("id_filiere"))
            ->first();

        $schedule = [];
        foreach ($days as $day) {
            $schedule[$emploi->filiere->name][$emploi->semestre->name][$day] = [];
            foreach ($periodes as $periode) {
                $schedule[$emploi->filiere->name][$emploi->semestre->name][$day][$periode->id] = [];
                foreach ($emploi->seances as $seance) {
                    if ($seance->day == $day && $seance->id_periode == $periode->id) {
                        $schedule[$emploi->filiere->name][$emploi->semestre->name][$day][$periode->id][] = $seance;
                    }
                }
            }
        }

        return redirect()->route('emplois.index', [
            'id_filiere' => $request->input('id_filiere'),
            'name_semestre' => $request->input('name_semestre'),
        ])->with(compact("periodes", "days", "schedule", "emploi", "salles", "filieres", "semestres", "elements"));
    }

}
