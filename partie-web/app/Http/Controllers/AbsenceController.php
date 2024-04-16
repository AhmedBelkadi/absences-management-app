<?php

namespace App\Http\Controllers;

use App\Exports\AbsenceExportAdmin;
use App\Exports\AbsenceExportProfesseur;
use App\Http\Requests\RechercherAbsenceRequest;
use App\Http\Requests\SearchAbsencesByStudentRequest;
use App\Http\Resources\AbsenceResource;
use App\Http\Services\interfaces\IAbsenceService;
use App\Models\Absence;
use App\Models\Element;
use App\Models\Filiere;
use App\Models\Periode;
use App\Models\Semestre;
use Illuminate\Contracts\Foundation\Application;
use Illuminate\Contracts\View\Factory;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Maatwebsite\Excel\Facades\Excel;
use Barryvdh\DomPDF\Facade\Pdf;
use Symfony\Component\HttpFoundation\BinaryFileResponse;


class AbsenceController extends Controller
{
    protected IAbsenceService $absenceService;
    public function __construct(IAbsenceService $absenceService)
    {
        $this->absenceService = $absenceService;
    }

//    public function create(): View|\Illuminate\Foundation\Application|Factory|Application
//    {
//
//        return view('absences.create');
//    }
//
//    public function store(Request $request): RedirectResponse
//    {
//        $request->validate([
//            'id_etudiant' => 'required',
//            'id_seance' => 'required',
//            'date' => 'required|date',
//        ]);
//
//        $this->absenceService->createAbsence($request->all());
//
//        toastr()->success('Absence created successfully!');
//        return redirect()->route('absences.index');
//    }
//
//    public function show(Absence $absence): View|\Illuminate\Foundation\Application|Factory|Application
//    {
//        return view('absences.show', ['absence' => $absence]);
//    }
//
//    public function edit(Absence $absence): View|\Illuminate\Foundation\Application|Factory|Application
//    {
//        return view('absences.edit', ['absence' => $absence]);
//    }
//
//    public function destroy(Absence $absence): RedirectResponse
//    {
//        $this->absenceService->deleteAbsence($absence);
//        toastr()->success('Absence deleted successfully!');
//        return redirect()->route('absences.index');
//    }

    public function exporterAdmin(): BinaryFileResponse
    {
        toastr()->success('Absences exported successfully!');
        return Excel::download(new AbsenceExportAdmin(), 'absences_admin.xlsx');
    }

    public function exporterProfesseur(): BinaryFileResponse
    {
        toastr()->success('Absences exported successfully!');
        return Excel::download(new AbsenceExportProfesseur(), 'absences_professeur.xlsx');
    }

    public function exporterPdf(): Response
    {
        toastr()->success('Absences exported successfully!');
        $absences = $this->absenceService->getAllAbsences();
        $pdf = PDF::loadView('admin.absences.absencesForAdmin', ["absences" => $absences])
            ->setPaper('a4', 'landscape');
        return $pdf->download('absences.pdf');
    }

    public function markAbsences(Request $request): RedirectResponse
    {
        $absentStudentIds = $request->input('absent_students');
        foreach ($absentStudentIds as $studentId) {
            $this->absenceService->createAbsence([
                'id_etudiant' => $studentId,
                'id_seance' => $request->input("id_seance"),
                'date' => now()->toDateString(),
            ]);
        }
        toastr()->success('Absences marked successfully!');
        return redirect()->route('indexProf');
    }

    public function index(): View|\Illuminate\Foundation\Application|Factory|Application
    {
        $absences = $this->absenceService->getAllAbsences()->paginate(10);
        $filieres = Filiere::all();
        $elements = Element::all();
        $periodes = Periode::all();
        $semestres = Semestre::all();
        return view('admin.absences.index', compact('absences', 'filieres', 'elements', 'periodes', 'semestres'));
    }

    public function chercher(RechercherAbsenceRequest $request): View|\Illuminate\Foundation\Application|Factory|Application
    {
        $criteria = [
            'seance.emploiDuTemps.filiere' => $request->input('id_filiere'),
            'seance.emploiDuTemps.semestre' => $request->input('name_semestre'),
            'seance.element' => $request->input('id_element'),
            'date' => $request->input('date'),
            'etat' => $request->input('etat'),
            'seance.periode' => $request->input('id_periode'),
        ];

        $absences = $this->absenceService->searchAbsences($criteria);
        $filieres = Filiere::all();
        $elements = Element::all();
        $periodes = Periode::all();
        $semestres = Semestre::all();

        return view('admin.absences.index', compact('absences', 'filieres', 'periodes', 'elements', 'semestres'));
    }

    public function getAbsencesByStudent($studentId): AnonymousResourceCollection
    {
        $absences = $this->absenceService->getAbsencesByStudentId($studentId);
        return AbsenceResource::collection($absences);
    }

    public function searchByStudent(SearchAbsencesByStudentRequest $request)
    {
        $criteria = ['query' => $request->input('query')];
        $results = $this->absenceService->searchAbsences($criteria);

        // Further processing of results or any other logic...
        $absences = $results;
        $filieres = Filiere::all();
        $elements = Element::all();
        $periodes = Periode::all();
        $semestres = Semestre::all();
        return view('admin.absences.index', compact('absences', 'filieres', 'elements', 'periodes', 'semestres'));
    }

    public function update(Request $request, Absence $absence): RedirectResponse
    {
        $request->validate([
            'etat' => 'required|in:justifier,non justifier',
        ]);

        $this->absenceService->updateAbsence($absence, $request->all());
        toastr()->success('Absence updated successfully!');
        return redirect()->back();
    }

    public function ajouterAbsence(Request $request): AbsenceResource
    {
        $request->validate([
            'id_etudiant' => 'required',
            'id_seance' => 'required',
            'date' => 'required|date',
            // Add other validation rules as needed.
        ]);

        $absence = $this->absenceService->createAbsence($request->all());
        return new AbsenceResource($absence);
    }
}
