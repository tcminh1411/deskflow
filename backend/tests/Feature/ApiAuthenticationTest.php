<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\TestCase;

class ApiAuthenticationTest extends TestCase
{
    private const FRONTEND_URL = 'http://localhost:5174';

    public function test_allowed_origin_receives_cors_headers(): void
    {
        $this->withHeader('Origin', self::FRONTEND_URL)
            ->getJson('/api/v1/me')
            ->assertUnauthorized()
            ->assertHeader(
                'Access-Control-Allow-Origin',
                self::FRONTEND_URL
            )
            ->assertHeader(
                'Access-Control-Allow-Credentials',
                'true'
            );
    }

    public function test_untrusted_origin_is_not_granted_cors_access(): void
    {
        $origin = 'http://localhost:9999';

        $response = $this->withHeader('Origin', $origin)
            ->getJson('/api/v1/me');

        $response->assertUnauthorized();

        $this->assertNotContains(
            $response->headers->get('Access-Control-Allow-Origin'),
            [$origin, '*']
        );
    }

    public function test_preflight_request_is_supported(): void
    {
        $response = $this->call(
            'OPTIONS',
            '/api/v1/me',
            [],
            [],
            [],
            [
                'HTTP_ORIGIN' => self::FRONTEND_URL,
                'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'GET',
                'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'Content-Type,X-XSRF-TOKEN',
            ]
        );

        $response->assertNoContent()
            ->assertHeader(
                'Access-Control-Allow-Origin',
                self::FRONTEND_URL
            )
            ->assertHeader(
                'Access-Control-Allow-Credentials',
                'true'
            );

        $this->assertStringContainsString(
            'GET',
            $response->headers->get('Access-Control-Allow-Methods', '')
        );
    }

    public function test_csrf_cookie_can_be_initialized(): void
    {
        $this->withHeader('Origin', self::FRONTEND_URL)
            ->get('/sanctum/csrf-cookie')
            ->assertNoContent()
            ->assertCookie('XSRF-TOKEN')
            ->assertCookie(config('session.cookie'));
    }

    public function test_authenticated_user_can_retrieve_profile(): void
    {
        $user = User::factory()->make([
            'id' => 1,
            'name' => 'Thái Cao Minh',
            'email' => 'minh@example.com',
        ]);

        $this->actingAs($user, 'web')
            ->withHeader('Origin', self::FRONTEND_URL)
            ->getJson('/api/v1/me')
            ->assertOk()
            ->assertExactJson([
                'data' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                ],
            ]);
    }
}
