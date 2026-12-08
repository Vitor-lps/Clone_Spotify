<?php

namespace App\Http\Controllers;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class DeezerController extends Controller {
    public function search(Request $request) {
        $termo = $request->query('q', 'musica');

        $response = Http::get('https://api.deezer.com/search', [
            'q' => $termo,
            'limit' => 15,
        ]);

        if ($response->failed()) {
            return response()->json(['data' => []]);
        }

        $musicas = $response->json('data', ([]));

        $resultado = array_map(function($musica) {
            return [
                'id' => 'deezer_' . $musica['id'],
                'title' => $musica['title'],
                'duration' => $musica['duration'],
                'audio_url' => $musica['preview'],
                'cover' => $musica['album']['cover_medium'],
                'artist' => ['name' => $musica['artist']['name'],],
                'album' => [
                    'title' => $musica['album']['title'],
                    'cover' => $musica['album']['cover_medium'],
                    'artist' => ['name' => $musica['artist']['name'],],
                ],
                'origem' => 'deezer',
            ];
        }, $musicas);

        return response()->json(['data' => $resultado]);
    }

    public function categorias() {
    $generos = [
        'pop' => 'Pop',
        'rock' => 'Rock',
        'funk' => 'Funk',
        'rap' => 'Rap',
        'eletronica' => 'Eletrônica',
        'sertanejo' => 'Sertanejo',
    ];

    $resultado = [];

     foreach ($generos as $termo => $nome) {
        $response = Http::get('https://api.deezer.com/search', [
            'q' => $termo,
            'limit' => 6,
        ]);

        $musicas = $response->json('data', []);

        $resultado[] = [
            'titulo' => $nome,
            'musicas' => array_map(function ($musica) {
                return [
                    'id' => 'deezer_' . $musica['id'],
                    'title' => $musica['title'],
                    'duration' => $musica['duration'],
                    'audio_url' => $musica['preview'],
                    'cover' => $musica['album']['cover_medium'],
                    'artist' => ['name' => $musica['artist']['name']],
                    'album' => [
                        'title' => $musica['album']['title'],
                        'cover' => $musica['album']['cover_medium'],
                        'artist' => ['name' => $musica['artist']['name']],
                    ],
                ];
            }, $musicas),
        ];
    }

    return response()->json(['data' => $resultado]);
}

public function artistas()
{
    $response = Http::get('https://api.deezer.com/search/artist',[
        'q' => 'pop',
        'limit' => 10,
    ]);

    $artistas = $response->json('data', []);

    $resultado = array_map(function ($artista) {
        return [
            'id' => 'artist_' . $artista['id'],
            'name' => $artista['name'],
            'image' => $artista['picture_medium'],
            'fans' => $artista['nb_fan'],
        ];
    }, $artistas);

    return response()->json(['data' => $resultado]);
    }
}