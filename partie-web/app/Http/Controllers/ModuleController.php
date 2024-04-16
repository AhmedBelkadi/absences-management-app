<?php

namespace App\Http\Controllers;
use App\Http\Requests\ModifierModuleRequest;
use App\Http\Requests\ModuleRequest;
use App\Models\Module;
use App\Models\Semestre;
use App\Models\Filiere;
use Illuminate\Http\Request;

class ModuleController extends Controller
{
    public function create()
    {
        //
    }
    public function show(Module $module)
    {
        //
    }
    public function index()
    {
        $modules = Module::paginate(8);
        $filieres = Filiere::all();
        $semestres = Semestre::all();
        return view("admin.modules.index" ,compact("modules","filieres","semestres")  );
    }
    public function store(ModuleRequest $request)
    {
        $s = Semestre::where("id_filiere", $request->input("id_filiere_a"))
            ->where("name", $request->input("name_semestre_a"))
            ->first();
        Module::create([
            "id_semestre" => $s->id,
            "id_filiere" => $request->input("id_filiere_a"),
            "nbr_heure" => $request->input("nbr_heure_a"),
            "name" => $request->input("name_a"),
        ]);
        toastr()->success('Module created successfully!');
        return to_route("modules.index");    }
    public function edit(Module $module)
    {
        return view('admin.modules.edit', compact('module'));
    }
    public function update(ModifierModuleRequest $request, Module $module)
    {
        $module->update($request->all());
        toastr()->success('Module updated successfully!');
        return redirect()->route('modules.index');
    }
    public function destroy(Module $module)
    {
            $module->delete();
            toastr()->success('Module deleted successfully!');
            return to_route('modules.index');
    }
}
