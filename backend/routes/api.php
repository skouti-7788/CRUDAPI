<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EnfantController;

Route::get('/enfant',[EnfantController::class,'index']);
Route::post('/enfant',[EnfantController::class,'store']);
Route::put('/enfant/{id}',[EnfantController::class,'update']);
Route::delete('/enfant/{id}',[EnfantController::class,'delete']);