<?php

namespace App\Http\Controllers;

use App\Http\Resources\JustificationResource;
use App\Models\Justification;
use Illuminate\Http\Request;

class JustificationController extends Controller
{
    public function index()
    {
        return response()->json(["data"=>"index"]);
    }
    public function store(Request $request)
    {
        $j = Justification::create([
            "libele" => $request->file("path")->store("justifications","public"),
            "date" => date("d-m-Y-H-i-s"),
            "etat" => "en revue"
        ]);
        $j->absences()->attach($request->input("id_absence"));
        return new JustificationResource( $j );
    }
    public function show(Justification $justification)
    {
        return response()->json(["data"=>"show"]);
    }
    public function update(Request $request, Justification $justification)
    {
        return response()->json(["data"=>"update"]);
    }
    public function destroy(Justification $justification)
    {
        return response()->json(["data"=>"destroy"]);
    }
}
