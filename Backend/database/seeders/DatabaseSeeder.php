<?php

namespace Database\Seeders;

use App\Models\Album;
use App\Models\Artist;
use App\Models\Playlist;
use App\Models\Song;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
       //Usuario
       $user = User::factory()->create([
        'name' => 'Vitor',
        'email' => 'aluno@fiec.edu.br',
       ]);

       //Artistas
       $artist1 = Artist::create([
        'name' => 'Skillet',
        'bio' => 'Banda de rock cristão americana',
       ]);

        $artist2 = Artist::create([
        'name' => 'MC paiva',
        'bio' => 'Funk',
       ]);

        $artist3 = Artist::create([
        'name' => 'Kayblack',
        'bio' => 'funk',
       ]);

        $artist4 = Artist::create([
        'name' => 'MC fael',
        'bio' => 'funk',
       ]);

        $artist5 = Artist::create([
        'name' => 'mc cebezinho',
        'bio' => 'funk',
       ]);

        $artist6 = Artist::create([
        'name' => 'lipinho',
        'bio' => 'funk',
       ]);

       //Album

       $album1 = Album::create([
        'artist_id' => $artist1->id,
        'title' => 'Awake and alive',
        'cover' => 'covers/awake.jpg',
        'release_date' => '2026-11-11'
       ]);

        $album2 = Album::create([
        'artist_id' => $artist1->id,
        'title' => 'Feel invincible',
        'cover' => 'covers/feel.jpg',
        'release_date' => '2026-12-12'
       ]);

        $album3 = Album::create([
        'artist_id' => $artist1->id,
        'title' => 'Hero',
        'cover' => 'covers/hero.jpg',
        'release_date' => '2026-10-10'
       ]);

        $album4 = Album::create([
        'artist_id' => $artist1->id,
        'title' => 'Not Gonna die',
        'cover' => 'covers/not_die.jpg',
        'release_date' => '2026-09-09'
       ]);

        $album5 = Album::create([
        'artist_id' => $artist1->id,
        'title' => 'The Resistance',
        'cover' => 'covers/resiste.jpg',
        'release_date' => '2026-08-08'
       ]);

        $album6 = Album::create([
        'artist_id' => $artist2->id,
        'title' => 'Errei fui MLK',
        'cover' => 'covers/fui_moleque.jpg',
        'release_date' => '2026-07-07'
       ]);

        $album7 = Album::create([
        'artist_id' => $artist3->id,
        'title' => 'Freestyle',
        'cover' => 'covers/kay_black.jpg',
        'release_date' => '2026-06-06'
       ]);

        $album8 = Album::create([
        'artist_id' => $artist4->id,
        'title' => 'Pra ficar legal',
        'cover' => 'covers/ficar_legal.jpg',
        'release_date' => '2026-05-05'
       ]);

        $album9 = Album::create([
        'artist_id' => $artist5->id,
        'title' => 'Meca cereja',
        'cover' => 'covers/meca_cereja.jpg',
        'release_date' => '2026-04-04'
       ]);

        $album10 = Album::create([
        'artist_id' => $artist6->id,
        'title' => 'Um Traje Novo',
        'cover' => 'covers/traje_novo.jpg',
        'release_date' => '2026-03-03'
       ]);

       //Musicas
       Song::create([
       'album_id' => $album1->id,
       'title' => 'Awake and Alive',
       'duration' => 221,
       'file_path' => 'songs/Awake_and_Alive.mp3',
       'plays' => 0
      ]);

       Song::create([
        'album_id' => $album2->id,
        'title' => 'Feel invincible',
        'duration' => 227,
        'file_path' => 'songs/Feel_Invincible.mp3',
        'plays' => 0
       ]);


        Song::create([
        'album_id' => $album3->id,
        'title' => 'Hero',
        'duration' => 185,
        'file_path' => 'songs/Hero.mp3',
        'plays' => 0
       ]);

        Song::create([
        'album_id' => $album4->id,
        'title' => 'Not Gonna Die',
        'duration' => 227,
        'file_path' => 'songs/Not_Gonna_Die.mp3',
        'plays' => 0
       ]);

        Song::create([
        'album_id' => $album5->id,
        'title' => 'The Resistance',
        'duration' => 240,
        'file_path' => 'songs/The_Resistance.mp3',
        'plays' => 0
       ]);

        Song::create([
        'album_id' => $album6->id,
        'title' => 'Errei fui MLK',
        'duration' => 174,
        'file_path' => 'songs/ERREI_FUI_MLK.mp3',
        'plays' => 0
       ]);

        Song::create([
        'album_id' => $album7->id,
        'title' => 'Freestyle',
        'duration' => 180,
        'file_path' => 'songs/Freestyle.mp3',
        'plays' => 0
       ]);

        Song::create([
        'album_id' => $album8->id,
        'title' => 'Pra ficar legal',
        'duration' => 142,
        'file_path' => 'songs/MTG_PRA_FICAR_LEGAL.mp3',
        'plays' => 0
       ]);

        Song::create([
        'album_id' => $album9->id,
        'title' => 'Meca Cereja',
        'duration' => 240,
        'file_path' => 'songs/Cereja.mp3',
        'plays' => 0
       ]);

        Song::create([
        'album_id' => $album10->id,
        'title' => 'Traje Novo',
        'duration' => 243,
        'file_path' => 'songs/UM_TRAJE_NOVO.mp3',
        'plays' => 0
       ]);

       //Playlists
       $playlist1 = Playlist::create([
        'user_id' => $user->id,
        'name' => 'Rock',
        'description' => 'Músicas de Rock',
        'cover' => 'covers/capa_rock.jpg'
       ]);

        $playlist2 = Playlist::create([
        'user_id' => $user->id,
        'name' => 'favoritas',
        'description' => 'Minhas favoritas',
        'cover' => 'covers/capa_favorito.jpg'
       ]);

       $playlist1->songs()->attach([1, 2, 3, 4, 5]);
       $playlist2->songs()->attach([6, 7, 8, 9, 10]);
    }
}