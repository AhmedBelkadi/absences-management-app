<?php

namespace App\Http\Controllers;

use App\Models\ClassRoom;
use Illuminate\Http\Request;
class ClassRoomController extends Controller
{
    public function index()
    {
        return view("professeur.classrooms.index"  );
    }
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
}
