<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ChercherEtdsParFiliereRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'id_filiere' => 'required',
            'name_semestre' => 'required',
            'date' => 'required|date',
            'type' => 'required',
            'id_periode' => 'required',
            'id_element' => 'required',
        ];
    }
}
