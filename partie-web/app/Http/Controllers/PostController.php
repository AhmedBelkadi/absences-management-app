<?php

namespace App\Http\Controllers;

use App\Models\ClassRoom;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        //
    }
    public function create()
    {
        //
    }
    public function show(Post $post)
    {
        //
    }
    public function edit(Post $post)
    {
        //
    }
    public function store(Request $request)
    {
        $c = ClassRoom::find($request->input("class_room_id"));
        Post::create([
            "content" => $request->input("content"),
            "class_room_id" => $request->input("class_room_id")
        ]);
        toastr()->success('Post created successfully!');
        return to_route("classrooms.show",$c);
    }
    public function update(Request $request, Post $post)
    {
        $post->content = $request->input("content");
        $post->save();
        toastr()->success('Post updated successfully!');
        return to_route("classrooms.show",$post->classRoom);
    }
    public function destroy(Post $post)
    {
        $post->delete();
        toastr()->success('Post deleted successfully!');
        return to_route("classrooms.show",$post->classRoom);
    }
}
