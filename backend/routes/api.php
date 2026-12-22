<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->name('api.v1.')->group(function () {
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', function (Request $request) {
            return response()->json([
                'data' => $request->user()->only([
                    'id',
                    'name',
                    'email',
                ]),
            ]);
        })->name('me');
    });
});
