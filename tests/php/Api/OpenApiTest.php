<?php

declare(strict_types=1);

namespace App\Tests\Api;

use ApiPlatform\Test\ApiTestCase;

final class OpenApiTest extends ApiTestCase
{
    public function testOpenApiDocumentIsExposed(): void
    {
        $response = static::createClient()->request('GET', '/api/docs.json', [
            'headers' => ['accept' => 'application/json'],
        ]);

        static::assertResponseIsSuccessful();

        $document = $response->toArray(false);

        static::assertArrayHasKey('openapi', $document);
        static::assertStringStartsWith('3.', $document['openapi']);
        static::assertSame('SymfonyVueJS API', $document['info']['title'] ?? null);
        static::assertArrayHasKey('paths', $document);
    }
}
