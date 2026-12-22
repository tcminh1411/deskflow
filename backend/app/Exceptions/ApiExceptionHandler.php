<?php

namespace App\Exceptions;

use App\Enums\ErrorCode;
use App\Support\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

final class ApiExceptionHandler
{
    public static function renderBusiness(
        BusinessException $exception,
        Request $request,
    ): ?JsonResponse {
        if (! $request->is('api/*')) {
            return null;
        }

        return ApiResponse::error(
            code: $exception->errorCode,
            message: $exception->getMessage(),
            status: $exception->status,
            errors: $exception->errors,
        );
    }

    public static function respond(
        Response $response,
        Throwable $exception,
        Request $request,
    ): Response {
        if (! $request->is('api/*')) {
            return $response;
        }

        if ($exception instanceof BusinessException) {
            return $response;
        }

        $status = $response->getStatusCode();

        if ($status < 400) {
            return $response;
        }

        $error = self::resolveError($status);

        if ($error === null) {
            return $response;
        }

        [$code, $message] = $error;

        $errors = $exception instanceof ValidationException
            ? $exception->errors()
            : [];

        $payload = [
            'code' => $code->value,
            'message' => $message,
            'errors' => (object) $errors,
        ];

        if ($response instanceof JsonResponse) {
            return $response->setData($payload);
        }

        $response->setContent(json_encode(
            $payload,
            JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE,
        ));

        $response->headers->set('Content-Type', 'application/json');

        return $response;
    }

    private static function resolveError(int $status): ?array
    {
        return match ($status) {
            401 => [
                ErrorCode::UNAUTHENTICATED,
                'Vui lòng đăng nhập.',
            ],
            403 => [
                ErrorCode::FORBIDDEN,
                'Bạn không có quyền thực hiện thao tác này.',
            ],
            404 => [
                ErrorCode::NOT_FOUND,
                'Không tìm thấy tài nguyên.',
            ],
            405 => [
                ErrorCode::METHOD_NOT_ALLOWED,
                'Phương thức không được hỗ trợ.',
            ],
            409 => [
                ErrorCode::CONFLICT,
                'Dữ liệu đang bị xung đột.',
            ],
            419 => [
                ErrorCode::CSRF_TOKEN_MISMATCH,
                'Phiên làm việc đã hết hạn. Vui lòng thử lại.',
            ],
            422 => [
                ErrorCode::VALIDATION_ERROR,
                'Dữ liệu không hợp lệ.',
            ],
            429 => [
                ErrorCode::TOO_MANY_REQUESTS,
                'Bạn gửi quá nhiều yêu cầu. Vui lòng thử lại sau.',
            ],
            default => $status >= 500
                ? [
                    ErrorCode::INTERNAL_SERVER_ERROR,
                    'Hệ thống gặp sự cố. Vui lòng thử lại sau.',
                ]
                : null,
        };
    }
}
