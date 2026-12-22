<?php

namespace Tests\Feature;

use Tests\TestCase;

class ApiStatusTest extends TestCase
{
    public function test_api_returns_application_information(): void
    {
        $this->getJson('/')
            ->assertOk()
            ->assertJson([
                'name' => config('app.name'),
                'message' => 'DeskFlow API is running.',
            ]);
    }

    public function test_application_health_check_is_accessible(): void
    {
        $this->get('/up')->assertOk();
    }
}
