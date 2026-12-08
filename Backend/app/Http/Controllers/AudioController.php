<?php

namespace App\Http\Controllers;

use App\Models\Song;

class AudioController extends Controller
{
    public function stream(Song $song)
    {
        $path = storage_path('app/public/' . $song->file_path);

        if (!file_exists($path)) {
            abort(404, 'Arquivo de áudio não encontrado');
        }

        $size = filesize($path);
        $mime = mime_content_type($path);
        $start = 0;
        $end = $size - 1;

        // Verifica se o navegador pediu uma parte do arquivo (Range)
        if (isset($_SERVER['HTTP_RANGE'])) {
            preg_match('/bytes=(\d+)-(\d*)/', $_SERVER['HTTP_RANGE'], $matches);
            $start = (int) $matches[1];

            if (!empty($matches[2])) {
                $end = (int) $matches[2];
            }

            $length = $end - $start + 1;

            // Responde com 206 (Partial Content)
            header('HTTP/1.1 206 Partial Content');
            header('Content-Range: bytes ' . $start . '-' . $end . '/' . $size);
        } else {
            $length = $size;
        }

        header('Content-Type: ' . $mime);
        header('Accept-Ranges: bytes');
        header('Content-Length: ' . $length);
        header('Cache-Control: no-cache');

        // Lê e envia só a parte pedida
        $fp = fopen($path, 'rb');
        fseek($fp, $start);
        echo fread($fp, $length);
        fclose($fp);
        exit;
    }
}