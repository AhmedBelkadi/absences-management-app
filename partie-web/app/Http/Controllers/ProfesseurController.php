<?php

namespace App\Http\Controllers;
use App\Exports\ProfesseurExport;
use App\Http\Requests\AjouterProfesseurRequest;
use App\Http\Requests\SearchProfesseurRequest;
use App\Models\Filiere;
use App\Models\Periode;
use App\Models\Professeur;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use App\Mail\ProfesseurEmail;
use Maatwebsite\Excel\Facades\Excel;

class ProfesseurController extends Controller
{

    public function indexProf()
    {
        $periodes = Periode::all();
        $filieres = Filiere::all();
        $elements = Professeur::all()->find( Auth::user()->professeur->id )->elements;
        return view("professeur.index" , compact("periodes","filieres","elements")  );
    }


    public function index()
    {
        $professeurs = Professeur::paginate(15);

        return view("admin.professeurs.index" ,compact("professeurs")  );
    }

    public function create()
    {
        //
    }
    public function store(AjouterProfesseurRequest $request)
    {
        $password = substr($request->input('cin_a'), -4). '@' . substr($request->input('name_a'), 0);
        $user = User::create([
            'name' => $request->input('name_a'),
            'tele' => $request->input('tele_a'),
            'adresse' => $request->input('adresse_a'),
            'cin' => $request->input('cin_a'),
            'email' => $request->input('email_a'),
            'gender' => $request->input('gender_a'),
            'image' => $request->input('gender_a')==="male" ?  asset("assets/img/avatars/man.png"):asset("assets/img/avatars/woman.png") ,
            'role' => 'professeur',
            'password' => bcrypt($password),
        ]);
        $professeurs = Professeur::create([
            'user_id' => $user->id,
        ]);
        Mail::to($user->email)->send(new ProfesseurEmail($request->input('email_a'), $password));
        toastr()->success('Professeur created successfully!');
        return to_route('professeurs.index');
    }
    public function search(SearchProfesseurRequest $request)
    {
        $results=Professeur::query();
        if($request->filled("cin")){
            $cin = $request->input('cin');
            $results->whereHas('user',function ($query) use ($cin) {
                 $query->where('cin', "$cin");
            })->get();
            $professeurs = $results->get();
            return view('admin.professeurs.index', compact('professeurs'));
        }
        $professeurs = Professeur::paginate(10);
        return view('admin.professeurs.index', compact('professeurs'));
    }
    public function show(Professeur $professeur)
    {
        //
    }
    public function edit(Professeur $professeur)
    {
        $user_id = $professeur->user->user_id;
        return view('admin.etudiants.index', compact('etudiant', 'user_id'));
    }

    public function update(Request $request, Professeur $professeur)
    {
        $validated = $request->validate([
            'name' => 'required',
            'tele' => 'required',
            'adresse' => 'required',
            'cin' => 'required',
            'email' => 'required|email',
        ]);
        $user = $professeur->user;
        $user->fill($validated);
        $user->save();
        toastr()->success('Professeur updated successfully!');
        return redirect()->route('professeurs.index');
    }
    public function destroy(Professeur $professeur)
    {
            $user = User::find($professeur->user->id);
            $user->delete();
            $professeur->delete();
            toastr()->success('Professeur deleted successfully!');
            return redirect()->route('professeurs.index');
    }
    public function exporter()
    {
        return Excel::download(new ProfesseurExport(), 'professeurs.xlsx');
    }
    public function exporterPdf()
    {
        $professeurs = Professeur::all();
        $pdf = Pdf::loadView('admin.professeurs.export_pdf', [ "professeurs" => $professeurs ])
            ->setPaper("a4","landscape");
        return $pdf->download('professeurs.pdf');
    }

}
