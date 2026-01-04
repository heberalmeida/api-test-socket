<?php

namespace App\Services;

use Carbon\Carbon;
use Illuminate\Support\Facades\Http;

class FirebaseService {
    protected string $projectId;
    protected string $collectionPrefix;

    public function __construct() {
        $this->projectId = config('firebase.project_id');
        $this->collectionPrefix = config('firebase.collection_prefix', '');

        if (!$this->projectId) {
            throw new \Exception("Firebase configurações estão ausentes. Verifique seu .env e config/firebase.php");
        }
    }

    public function updateLastModified(string $collection, string $empresaId): bool {
        $collection = $this->collectionPrefix . $collection;
        $url = "https://{$this->projectId}-default-rtdb.firebaseio.com/webhooks/{$collection}_{$empresaId}.json";
        $payload = ['last_updated' => Carbon::now()->toIso8601String()];
        $response = Http::timeout(5)->patch($url, $payload);
        return $response->successful();
    }

    public function getLastModified(string $collection, string $empresaId): ?string {
        $collection = $this->collectionPrefix . $collection;
        $url = "https://{$this->projectId}-default-rtdb.firebaseio.com/webhooks/{$collection}_{$empresaId}.json";
        $response = Http::timeout(5)->get($url);
        $body = $response->json();
        if ($response->successful() && isset($body['last_updated'])) {
            return $body['last_updated'];
        }
        return null;
    }
}
