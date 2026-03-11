<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Enfant extends Model{
    protected $table = 'enfant';
    protected $fillable = [
        'nom','prenom','classe',
        'niveau','annee','date','email'
    ];
    public $timestamps = false;
 }