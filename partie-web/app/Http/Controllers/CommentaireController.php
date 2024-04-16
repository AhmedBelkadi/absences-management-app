<?php

namespace App\Http\Controllers;

use App\Http\Resources\CommentaireResource;
use App\Models\Commentaire;
use App\Models\Post;
use Illuminate\Http\Request;

class CommentaireController extends Controller
{
    public function index()
    {
        //
    }
    public function create()
    {
        //
    }
    public function store(Request $request)
    {
        $p = Post::find($request->input("post_id"));
        Commentaire::create([
            "commentaire" => $request->input("commentaire"),
            "post_id" => $request->input("post_id"),
            "user_id" => $request->input("user_id")
        ]);
        toastr()->success('Commentaire created successfully!');
        return to_route("classrooms.show",$p->classRoom);
    }
    public function show(Commentaire $commentaire)
    {
        //
    }
    public function edit(Commentaire $commentaire)
    {
        //
    }
    public function update(Request $request, Commentaire $commentaire)
    {
        $commentaire->commentaire = $request->input("commentaire");
        $commentaire->save();
        toastr()->success('Commentaire updated successfully!');
        return to_route("classrooms.show",$commentaire->post->classRoom);
    }
    public function destroy(Commentaire $commentaire)
    {
        $commentaire->delete();
        toastr()->success('Commentaire deleted successfully!');
        return to_route("classrooms.show",$commentaire->post->classRoom);
    }
    public function modifierCommentaire(Request $request, Commentaire $commentaire)
    {
        $commentaire->commentaire = $request->input("commentaire");
        $commentaire->save();
        return new CommentaireResource($commentaire);
    }
    public function supprimerCommentaire(Commentaire $commentaire)
    {
        $commentaire->delete();
        return response()->json(["message"=>"Commentaire deleted successfully!"]);
    }
    public function ajouterCommentaire(Request $request)
    {
        $c = Commentaire::create([
            "commentaire" => $request->input("commentaire"),
            "post_id" => $request->input("post_id"),
            "user_id" => $request->input("user_id")
        ]);
        return new CommentaireResource($c);
    }
}
