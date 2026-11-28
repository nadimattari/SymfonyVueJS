<?php

declare(strict_types=1);

namespace App\Tests\Api;

use ApiPlatform\Test\ApiTestCase;
use App\Entity\Demo;
use DataFixtures\DemoFixtures;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;

final class DemoApiTest extends ApiTestCase
{
    private EntityManagerInterface $entityManager;

    protected function setUp(): void
    {
        parent::setUp();
        self::bootKernel();

        $this->entityManager = self::getContainer()->get(EntityManagerInterface::class);

        $schemaTool = new SchemaTool($this->entityManager);
        $metadata = $this->entityManager->getMetadataFactory()->getAllMetadata();
        $schemaTool->dropSchema($metadata);
        $schemaTool->createSchema($metadata);

        (new DemoFixtures())->load($this->entityManager);
    }

    public function testCollectionEndpointReturnsSeededDemos(): void
    {
        $response = static::createClient()->request('GET', '/api/demos', [
            'headers' => ['accept' => 'application/ld+json'],
        ]);

        static::assertResponseStatusCodeSame(200);

        $document = $response->toArray(false);
        $members = $document['member'] ?? [];

        static::assertSame(2, $document['totalItems'] ?? null);
        static::assertCount(2, $members);

        $names = array_column($members, 'name');
        sort($names);
        static::assertSame(['First demo', 'Second demo'], $names);
    }

    public function testItemEndpointReturnsSeededDemo(): void
    {
        $demo = $this->entityManager->getRepository(Demo::class)->findOneBy(['name' => 'First demo']);
        static::assertInstanceOf(Demo::class, $demo);

        $id = $demo->getId();
        static::assertNotNull($id);

        $response = static::createClient()->request('GET', '/api/demos/'.$id, [
            'headers' => ['accept' => 'application/ld+json'],
        ]);

        static::assertResponseStatusCodeSame(200);

        $document = $response->toArray(false);

        static::assertSame('First demo', $document['name'] ?? null);
        static::assertSame('The first seeded demo.', $document['description'] ?? null);
        static::assertTrue($document['active'] ?? false);
    }

    public function testOpenApiExposesOnlyReadOperationsForDemos(): void
    {
        $response = static::createClient()->request('GET', '/api/docs.json', [
            'headers' => ['accept' => 'application/json'],
        ]);

        static::assertResponseStatusCodeSame(200);

        $document = $response->toArray(false);

        static::assertSame(['get'], array_keys($document['paths']['/api/demos'] ?? []));
        static::assertSame(['get'], array_keys($document['paths']['/api/demos/{id}'] ?? []));
    }
}
