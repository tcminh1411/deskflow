<?php

namespace Tests\Feature;

use App\Enums\ErrorCode;
use App\Exceptions\BusinessException;
use Illuminate\Session\TokenMismatchException;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;
use RuntimeException;
use Tests\TestCase;

class ApiExceptionHandlerTest extends TestCase
{
    public function test_unauthenticated_request_returns_401(): void
    {
        $this->getJson('/api/v1/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED')
            ->assertJsonPath('message', 'Vui lòng đăng nhập.')
            ->assertJsonStructure(['code', 'message', 'errors']);
    }

    public function test_forbidden_request_returns_403(): void
    {
        Route::get('/api/test/forbidden', function () {
            abort(403);
        });

        $this->getJson('/api/test/forbidden')
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');
    }

    public function test_missing_endpoint_returns_404(): void
    {
        $this->getJson('/api/v1/not-found')
            ->assertStatus(404)
            ->assertJsonPath('code', 'NOT_FOUND');
    }

    public function test_invalid_method_returns_405_and_preserves_allow_header(): void
    {
        $this->postJson('/api/v1/me')
            ->assertStatus(405)
            ->assertJsonPath('code', 'METHOD_NOT_ALLOWED')
            ->assertHeader('Allow', 'GET, HEAD');
    }

    public function test_business_exception_returns_409(): void
    {
        Route::get('/api/test/conflict', function () {
            throw new BusinessException(
                errorCode: ErrorCode::CONFLICT,
                message: 'Yêu cầu đã được tiếp nhận.',
            );
        });

        $this->getJson('/api/test/conflict')
            ->assertStatus(409)
            ->assertJsonPath('code', 'CONFLICT')
            ->assertJsonPath('message', 'Yêu cầu đã được tiếp nhận.');
    }

    public function test_csrf_exception_returns_419(): void
    {
        Route::get('/api/test/csrf', function () {
            throw new TokenMismatchException;
        });

        $this->getJson('/api/test/csrf')
            ->assertStatus(419)
            ->assertJsonPath('code', 'CSRF_TOKEN_MISMATCH');
    }

    public function test_validation_exception_returns_422_with_field_errors(): void
    {
        Route::post('/api/test/validation', function () {
            throw ValidationException::withMessages([
                'email' => ['Email không hợp lệ.'],
            ]);
        });

        $this->postJson('/api/test/validation')
            ->assertStatus(422)
            ->assertJsonPath('code', 'VALIDATION_ERROR')
            ->assertJsonPath('errors.email.0', 'Email không hợp lệ.');
    }

    public function test_rate_limit_returns_429_and_preserves_retry_after(): void
    {
        Route::get('/api/test/rate-limit', function () {
            abort(429, '', ['Retry-After' => '60']);
        });

        $this->getJson('/api/test/rate-limit')
            ->assertStatus(429)
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS')
            ->assertHeader('Retry-After', '60');
    }

    public function test_internal_server_error_does_not_expose_sensitive_details(): void
    {
        config(['app.debug' => true]);

        Route::get('/api/test/server-error', function () {
            throw new RuntimeException('SENSITIVE_INTERNAL_DETAIL');
        });

        $this->getJson('/api/test/server-error')
            ->assertStatus(500)
            ->assertJsonPath('code', 'INTERNAL_SERVER_ERROR')
            ->assertJsonMissingPath('trace')
            ->assertJsonMissingPath('exception')
            ->assertJsonMissingPath('file')
            ->assertJsonMissingPath('line')
            ->assertDontSee('SENSITIVE_INTERNAL_DETAIL');
    }
}
