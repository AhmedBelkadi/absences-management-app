<?php

namespace App\Http\Controllers;

use App\Http\Requests\PeriodeRequest;
use App\Models\Element;
use App\Models\EmploiDuTemps;
use App\Models\Filiere;
use App\Models\Periode;
use App\Models\Salle;
use App\Models\Semestre;
use Illuminate\Http\Request;

class PeriodeController extends Controller
{
    public function index()
    {
        //
    }
    public function create()
    {
        //
    }
    public function show(Periode $periode)
    {
        //
    }
    public function store(PeriodeRequest $request)
    {
        Periode::create([
            "libelle" => $request->input("libelle"),
            "nbr_heure" => 90,
        ]);
        toastr()->success('Periode created successfully!');
        return to_route("emplois.index",['openModal2' => true]);
    }
    public function edit(Periode $periode)
    {
        $p = $periode;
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
        $openModal2 = $urlParams->query('openModal2');
        return view("admin.emplois.index", compact("periodes", "days", "openModal2","schedule", "emploi", "salles", "filieres", "semestres", "elements","p"));
    }
    public function update(PeriodeRequest $request, Periode $periode)
    {
        $periode->libelle = $request->input("libelle");
        $periode->save();
        toastr()->success('Periode updated successfully!');
        return to_route("emplois.index",['openModal2' => true]);
    }
    public function destroy(Periode $periode)
    {
        $periode->delete();
        toastr()->success('Periode deleted successfully!');
        return to_route("emplois.index",['openModal2' => true]);
    }
}
