<?php

declare(strict_types=1);

namespace App\Tests\Controller;

use ApiPlatform\Test\ApiTestCase;

final class HealthTest extends ApiTestCase
{
    public function testHealthEndpointReturnsJson(): void
    {
        $response = static::createClient()->request('GET', '/health', [
            'headers' => ['accept' => 'application/json'],
        ]);

        static::assertResponseStatusCodeSame(200);
        static::assertResponseHeaderSame('content-type', 'application/json');
        static::assertJsonEquals(['status' => 'ok']);
    }
}
