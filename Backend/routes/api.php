<?php
use App\Http\Controllers\AlbumController;
use App\Http\Controllers\ArtistController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PlaylistController;
use App\Http\Controllers\SongController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AudioController;
use App\Models\Song;
use App\Http\Controllers\DeezerController;

//Abertas
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/audio/{song}', [AudioController::class, 'stream']);
Route::get('/songs-preview', [SongController::class, 'index']);
Route::get('/playlists-preview', [PlaylistController::class, 'index']);

//Protegidas
Route::middleware('auth:sanctum')->group(function() {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/songs', [SongController::class, 'index']);
   Route::get('/songs/{song}', [SongController::class, 'show']);
   Route::get('/playlists', [PlaylistController::class, 'index']);
   Route::post('/playlists', [PlaylistController::class, 'store']);
   Route::get('/playlists/{playlist}', [PlaylistController::class, 'show']);
   Route::delete('/playlists/{playlist}', [PlaylistController::class, 'destroy']);
   Route::post('/playlists/{playlist}/songs', [PlaylistController::class, 'addSong']);
   Route::get('/deezer/search', [DeezerController::class, 'search']);
   Route::get('/deezer/categorias', [DeezerController::class, 'categorias']);
   Route::get('/deezer/artistas', [DeezerController::class, 'artistas']);    
});
