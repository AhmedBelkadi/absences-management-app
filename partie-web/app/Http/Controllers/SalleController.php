<?php

namespace App\Http\Controllers;

use App\Http\Requests\SalleRequest;
use App\Models\Element;
use App\Models\EmploiDuTemps;
use App\Models\Filiere;
use App\Models\Periode;
use App\Models\Salle;
use App\Models\Semestre;
class SalleController extends Controller
{
    public function index()
    {
        //
    }
    public function create()
    {
        //
    }
    public function show(Salle $salle)
    {
        //
    }
    public function store(SalleRequest $request)
    {
        Salle::create([
            "name" => $request->input("name"),
        ]);
        toastr()->success('Salle created successfully!');
        return to_route("emplois.index",['openModal' => true]);
    }
    public function edit(Salle $salle)
    {
        $semestres = Semestre::all();
        $filieres = Filiere::all();
        $salles = Salle::all();
        $periodes = Periode::all();
        $elements = Element::all();
        $days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
        $emploi = EmploiDuTemps::with(['filiere', 'semestre', 'seances'])
            ->orderBy("created_at", "desc")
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
        $urlParams = new \Illuminate\Http\Request();
        $openModal = $urlParams->query('openModal');
        return view("admin.emplois.index", compact("periodes","openModal","salle", "days", "schedule", "emploi", "salles", "filieres", "semestres", "elements"));
    }
    public function update(SalleRequest $request, Salle $salle)
    {
        $salle->name = $request->input("name");
        $salle->save();
        toastr()->success('Salle updated successfully!');
        return to_route("emplois.index",['openModal' => true]);
    }
    public function destroy(Salle $salle)
    {
        $salle->delete();
        toastr()->success('Salle deleted successfully!');
        return to_route("emplois.index",['openModal' => true]);
    }

}

