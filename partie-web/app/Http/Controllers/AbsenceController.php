<?php

namespace App\Http\Controllers;

use App\Exports\AbsenceExportAdmin;
use App\Exports\AbsenceExportProfesseur;
use App\Http\Requests\RechercherAbsenceRequest;
use App\Http\Requests\SearchAbsencesByStudentRequest;
use App\Http\Resources\AbsenceResource;
use App\Models\Absence;
use App\Models\Element;
use App\Models\Filiere;
use App\Models\Periode;
use App\Models\Professeur;
use App\Models\Semestre;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Maatwebsite\Excel\Facades\Excel;
use Barryvdh\DomPDF\Facade\Pdf;


class AbsenceController extends Controller
{
    public function create()
    {
        //
    }
    public function store(Request $request)
    {

    }
    public function show(Absence $absence)
    {
        //
    }
    public function edit(Absence $absence)
    {
        //
    }
    public function destroy(Absence $absence)
    {
        //
    }
    public function exporterAdmin()
    {
        toastr()->success('Absences exported successfully!');
        return Excel::download(new AbsenceExportAdmin(), 'absences_admin.xlsx');
    }
    public function exporterProfesseur()
    {
        toastr()->success('Absences exported successfully!');
        return Excel::download(new AbsenceExportProfesseur(), 'absences_professeur.xlsx');
    }
    public function exporterPdf()
    {
        toastr()->success('Absences exported successfully!');
        $absences = Absence::all();
        $pdf = Pdf::loadView('admin.absences.absencesForAdmin', [ "absences" => $absences ])
        ->setPaper("a4","landscape");
        return $pdf->download('absences.pdf');
    }
    public function markAbsences(Request $request)
    {
        $absentStudentIds = $request->input('absent_students');
        foreach ($absentStudentIds as $studentId) {
            Absence::create([
                'id_etudiant' => $studentId,
                'id_seance' => $request->input("id_seance"),
                'date' => now()->toDateString(),
            ]);
        }
        toastr()->success('Absences marked successfully!');
        return to_route("indexProf");
    }
    public function index()
    {
        $absences = Absence::paginate(10);
        $filieres = Filiere::all();
        $elements = Element::all();
        $periodes = Periode::all();
        $semestres = Semestre::all();
        return view("admin.absences.index" ,compact("absences","filieres","periodes","elements","semestres")  );
    }
    public function chercher(RechercherAbsenceRequest $request)
    {
        $results = Absence::query();
        if ($request->filled('id_filiere')) {
            $results->whereHas('seance.emploiDuTemps.filiere', function ($query) use ($request) {
                $query->where('id', $request->id_filiere);
            });
        }
        if ($request->filled('name_semestre')) {
            $results->whereHas('seance.emploiDuTemps.semestre', function ($query) use ($request) {
                $sw = Semestre::where("id_filiere", $request->input("id_filiere"))
                    ->where("name", $request->input("name_semestre"))
                    ->first();
                $query->where('id', $sw->id);
            });
        }
        if ($request->filled('id_element')) {
            $results->whereHas('seance.element', function ($query) use ($request) {
                $query->where('id', $request->id_element);
            });
        }
        if ($request->filled('date')) {
            $results->where('date', $request->date);
        }

        if ($request->filled('etat')) {
            $results->where('etat', $request->etat);
        }

        if ($request->filled('id_periode')) {
            $results->whereHas('seance.periode', function ($query) use ($request) {
                $query->where('id', $request->id_periode);
            });
        }

        $absences = $results->get();
        $filieres = Filiere::all();
        $elements = Element::all();
        $periodes = Periode::all();
        $semestres = Semestre::all();

        return view("admin.absences.index" ,compact("absences","filieres","periodes","elements","semestres")  );
    }
    public function getAbsencesByStudent( $student_id )
    {
         Example: $absences = Absence::where('id_etudiant', $student_id)->get();
         return AbsenceResource::collection($absences);
    }
    public function searchByStudent(SearchAbsencesByStudentRequest $request)
    {
        $results = Absence::query();
        if ($request->filled('query')) {
            $query = $request->input("query");
            $results->whereHas('etudiant', function ($query) use ($request) {
                $query->where('cne', $request->input("query"))
                    ->orWhere('apogee', $request->input("query"));
            });
            $absences = $results->get();
            $filieres = Filiere::all();
            $elements = Element::all();
            $periodes = Periode::all();
            $semestres = Semestre::all();
            return view("admin.absences.index" ,compact("absences","filieres","periodes","elements","semestres")  );
        }
        $absences = Absence::paginate(10);
        $filieres = Filiere::all();
        $elements = Element::all();
        $periodes = Periode::all();
        $semestres = Semestre::all();
        return view("admin.absences.index" ,compact("absences","filieres","periodes","elements","semestres")  );
    }
    public function update(Request $request, Absence $absence)
    {
        $request->validate([
            'etat' => 'required|in:justifier,non justifier', // Define appropriate validation rules
        ]);
        $absence->etat = $request->input("etat");
        $absence->save();
        toastr()->success('Absence updated successfully.');
        return redirect()->back();
    }
    public function ajouterAbsence(Request $request)
    {
        $absence =  Absence::create([
            "id_etudiant" => $request->input("id_etudiant"),
            "id_seance" => $request->input("id_seance"),
            "date" => $request->input("date"),
        ]);
        return new AbsenceResource($absence);
    }
}
