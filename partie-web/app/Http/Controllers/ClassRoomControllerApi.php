<?php

namespace App\Http\Controllers;

use App\Http\Resources\ClassRoomResource;
use App\Models\ClassRoom;
use App\Models\Element;
use App\Models\Etudiant;
use App\Models\Filiere;
use App\Models\Semestre;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ClassRoomControllerApi extends Controller
{
    public function create()
    {
        //
    }
    public function edit(ClassRoom $classRoom)
    {
        //
    }
    public function show(ClassRoom $classroom)
    {
        $posts = $classroom->posts()->paginate(2);
        return view("professeur.classrooms.show" , compact("classroom","posts" ));
    }
    public function update(Request $request, ClassRoom $classRoom)
    {
        $classRoom->image = $request->file("image")->store("classRooms","public");
        $classRoom->description = $request->input("description");
        $classRoom->save();
        toastr()->success('ClassRoom updated successfully!');
        return to_route("classrooms.index");
    }
    public function destroy(ClassRoom $classRoom)
    {
        $classRoom->delete();
        toastr()->success('ClassRoom deleted successfully!');
        return to_route("classrooms.index");
    }
    public function getClassroomsForCurrentSemester($student_id)
    {
        $etudiant = Etudiant::find($student_id);
        $filiereId = $etudiant->filiere->id;
        $currentDate = Carbon::now()->format('Y-m-d');
        $currentSemesterId = Semestre::where('id_filiere', $etudiant->filiere->id)
            ->where('start_date', '<=', $currentDate)
            ->where('end_date', '>=', $currentDate)
            ->first()->id;
        $elements = Element::whereHas('module', function ($query) use ($filiereId, $currentSemesterId) {
            $query->where('id_filiere', $filiereId)
                ->where('id_semestre', $currentSemesterId);
        })->get();
        $classrooms = $elements->map(function ($element) {
            return $element->classRoom;
        });
        return  ClassRoomResource::collection($classrooms) ;
    }
}
