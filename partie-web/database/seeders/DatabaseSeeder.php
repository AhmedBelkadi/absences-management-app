<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed demo data: one admin, professors, a department, three programs
     * with students, a timetable and some absences. Safe to run twice.
     */
    public function run(): void
    {
        if (DB::table('users')->exists()) {
            return;
        }

        $now = now();
        $password = Hash::make(getenv('ADMIN_PASSWORD') ?: 'password');

        DB::table('users')->insert([
            'name' => 'Admin Demo', 'tele' => '0600000000', 'adresse' => 'Agadir', 'cin' => 'A000001',
            'role' => 'admin', 'email' => 'admin@example.com', 'password' => $password,
            'gender' => 'male', 'created_at' => $now, 'updated_at' => $now,
        ]);

        $profIds = [];
        foreach (['Prof Alami', 'Prof Benani', 'Prof Chraibi'] as $i => $name) {
            $userId = DB::table('users')->insertGetId([
                'name' => $name, 'tele' => '061000000' . $i, 'adresse' => 'Agadir', 'cin' => 'P00000' . $i,
                'role' => 'professeur', 'email' => 'prof' . ($i + 1) . '@example.com', 'password' => $password,
                'gender' => $i === 1 ? 'female' : 'male', 'created_at' => $now, 'updated_at' => $now,
            ]);
            $profIds[] = DB::table('professeurs')->insertGetId([
                'user_id' => $userId, 'created_at' => $now, 'updated_at' => $now,
            ]);
        }

        $departement = DB::table('departements')->insertGetId([
            'name' => 'Informatique', 'id_professeur' => $profIds[0], 'created_at' => $now, 'updated_at' => $now,
        ]);

        $periodes = [];
        foreach ([['08:30', '10:30'], ['10:45', '12:45'], ['14:30', '16:30']] as $i => [$start, $end]) {
            $periodes[] = DB::table('periodes')->insertGetId([
                'libelle' => 'Periode ' . ($i + 1), 'nbr_heure' => '2',
                'start_time' => $start . ':00', 'end_time' => $end . ':00',
                'created_at' => $now, 'updated_at' => $now,
            ]);
        }

        $salles = [];
        foreach (['Salle A1', 'Salle B2', 'Amphi 1'] as $name) {
            $salles[] = DB::table('salles')->insertGetId([
                'name' => $name, 'created_at' => $now, 'updated_at' => $now,
            ]);
        }

        $programs = [
            ['Genie Informatique', 'Ingenieur', 14],
            ['Data Science', 'Master', 10],
            ['Reseaux et Systemes', 'Licence', 7],
        ];
        $firstNames = ['Youssef', 'Sara', 'Omar', 'Salma', 'Karim', 'Nadia', 'Hamza', 'Imane', 'Anas', 'Lina', 'Reda', 'Meryem', 'Adam', 'Aya'];

        $seanceIds = [];
        $studentIds = [];
        $n = 1;
        foreach ($programs as $p => [$name, $type, $studentCount]) {
            $filiere = DB::table('filieres')->insertGetId([
                'name' => $name, 'type' => $type, 'nbr_semestre' => 2, 'promotion' => '2026',
                'id_professeur' => $profIds[$p], 'id_departement' => $departement,
                'created_at' => $now, 'updated_at' => $now,
            ]);
            $semestre = DB::table('semestres')->insertGetId([
                'name' => 'Semestre 1', 'id_filiere' => $filiere,
                'start_date' => '2026-09-15', 'end_date' => '2027-01-31',
                'created_at' => $now, 'updated_at' => $now,
            ]);
            $module = DB::table('modules')->insertGetId([
                'name' => 'Module ' . ($p + 1), 'nbr_heure' => '40',
                'id_filiere' => $filiere, 'id_semestre' => $semestre,
                'created_at' => $now, 'updated_at' => $now,
            ]);
            $element = DB::table('elements')->insertGetId([
                'name' => 'Element ' . ($p + 1), 'id_module' => $module,
                'created_at' => $now, 'updated_at' => $now,
            ]);
            $emploi = DB::table('emploi_du_temps')->insertGetId([
                'id_filiere' => $filiere, 'id_semestre' => $semestre,
                'created_at' => $now, 'updated_at' => $now,
            ]);
            foreach ($periodes as $k => $periode) {
                $seanceIds[] = DB::table('seances')->insertGetId([
                    'type' => $k === 2 ? 'TP' : 'Cours', 'day' => ['Monday', 'Tuesday', 'Wednesday'][$k],
                    'id_salle' => $salles[$k], 'id_periode' => $periode,
                    'id_element' => $element, 'id_emploi_du_temps' => $emploi,
                    'expired' => false, 'created_at' => $now, 'updated_at' => $now,
                ]);
            }
            for ($s = 0; $s < $studentCount; $s++) {
                $userId = DB::table('users')->insertGetId([
                    'name' => $firstNames[$s % count($firstNames)] . ' Etudiant' . $n,
                    'tele' => '062' . str_pad((string) $n, 7, '0', STR_PAD_LEFT),
                    'adresse' => 'Agadir', 'cin' => 'E' . str_pad((string) $n, 6, '0', STR_PAD_LEFT),
                    'role' => 'etudiant', 'email' => 'etudiant' . $n . '@example.com',
                    'password' => $password, 'gender' => $s % 2 === 0 ? 'male' : 'female',
                    'created_at' => $now, 'updated_at' => $now,
                ]);
                $studentIds[] = DB::table('etudiants')->insertGetId([
                    'cne' => 'N' . str_pad((string) $n, 9, '0', STR_PAD_LEFT),
                    'apogee' => (string) (20260000 + $n),
                    'id_filiere' => $filiere, 'user_id' => $userId,
                    'created_at' => $now, 'updated_at' => $now,
                ]);
                $n++;
            }
        }

        foreach ($studentIds as $i => $studentId) {
            if ($i % 3 === 0) {
                continue;
            }
            DB::table('absences')->insert([
                'date' => $now->copy()->subDays($i % 20)->toDateString(),
                'id_seance' => $seanceIds[$i % count($seanceIds)], 'id_etudiant' => $studentId,
                'etat' => $i % 4 === 0 ? 'justifiee' : 'en_revue',
                'created_at' => $now, 'updated_at' => $now,
            ]);
        }
    }
}
