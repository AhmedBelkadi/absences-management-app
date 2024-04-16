<?php

namespace App\Http\Controllers;
use App\Http\Requests\AjouterDepartementRequest;
use App\Http\Requests\ModifierDepartementRequest;
use App\Http\Requests\DepartementRequest;

use App\Models\Departement;
use App\Models\Professeur;
use App\Models\Filiere;
use Illuminate\Http\Request;

class DepartementController extends Controller
{
    public function create()
    {
        //
    }
    public function show(Departement $departement)
    {
        //
    }
    public function index()
    {
        $departements = Departement::paginate(6);
        $professeurs = Professeur::all();
        return view("admin.departements.index" ,compact("departements","professeurs")  );
    }
    public function store(DepartementRequest $request)
    {
        $validated = $request->validated();
        $departement = new Departement();
        $departement->name = $validated['name'];
        $departement->id_professeur = $validated['id_professeur'];
        $departement->save();
        toastr()->success('Departement created successfully!');
        return to_route('departements.index');

    }
    public function edit(Departement $departement)
    {
        $professeurs = Professeur::all();
        $departements = Departement::paginate(4);
        return view("admin.departements.index", compact("professeurs", "departements", "departement"));
    }
    public function update(ModifierDepartementRequest $request, Departement $departement)
    {
        $departement->name = $request->input("name");
        $departement->id_professeur = $request->input("id_professeur");
        $departement->save();
        toastr()->success('Departement updated successfully!');
        return to_route("departements.index");
    }
    public function destroy(Departement $departement)
    {
        $departement->delete();
        toastr()->success('Departement deleted successfully!');
        return to_route("departements.index");
    }
}
