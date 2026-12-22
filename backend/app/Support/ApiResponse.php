<?php

namespace App\Support;

use App\Enums\ErrorCode;
use Illuminate\Http\JsonResponse;

final class ApiResponse
{
    public static function success(
        mixed $data = null,
        ?string $message = null,
        int $status = 200,
    ): JsonResponse {
        $payload = ['data' => $data];

        if ($message !== null) {
            $payload['message'] = $message;
        }

        return response()->json($payload, $status);
    }

    public static function error(
        ErrorCode $code,
        string $message,
        int $status,
        array $errors = [],
    ): JsonResponse {
        return response()->json([
            'code' => $code->value,
            'message' => $message,
            'errors' => (object) $errors,
        ], $status);
    }
}
