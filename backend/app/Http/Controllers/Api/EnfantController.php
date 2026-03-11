<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Enfant;
use Illuminate\Http\Request;
class EnfantController extends Controller
{
    public function index()
    {
        $enfant = Enfant::all();
        return response()->json($enfant);
    }
    public function store(Request $request){
        $validated = $request->validate([
        'nom' => 'required',
        'prenom' => 'required',
        'classe' => 'required',
        'niveau' => 'required',
        'annee' => 'required',
        'date' => 'required|date',
        'email' => 'required|email'
        ]);

        $enfant = Enfant::create($validated);
        return response()->json($enfant,201);
    }
    public function update(Request $request, $id){
        $enfant = Enfant::findOrFail($id);
        $data = $request->validate([
        'nom' => 'required',
        'prenom' => 'required',
        'classe' => 'required',
        'niveau' => 'required',
        'annee' => 'required',
        'date' => 'required|date',
        'email' => 'required|email'
        ]);
        $enfant ->update($data);
        return response()->json($enfant);
        

    }
    public function delete($id){
        $enfant = Enfant::findOrFail($id);
        $enfant->delete();
        return response()->json(null);
    }
}