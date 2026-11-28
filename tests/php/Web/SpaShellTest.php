<?php

declare(strict_types=1);

namespace App\Tests\Web;

use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class SpaShellTest extends WebTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        $client = static::createClient();
        $entityManager = $client->getContainer()->get(EntityManagerInterface::class);
        $schemaTool = new SchemaTool($entityManager);
        $metadata = $entityManager->getMetadataFactory()->getAllMetadata();
        $schemaTool->dropSchema($metadata);
        $schemaTool->createSchema($metadata);
        static::ensureKernelShutdown();
    }

    public function testShellRendersRepriseTagsAndEmptyLicenseKeyWithNonce(): void
    {
        $client = static::createClient();
        $client->request('GET', '/');

        self::assertResponseIsSuccessful();
        self::assertResponseHeaderSame('content-type', 'text/html; charset=UTF-8');

        $html = $client->getResponse()->getContent();
        self::assertIsString($html);
        self::assertStringContainsString('<div id="app"></div>', $html);
        self::assertStringContainsString('window.PRIMEUI_LICENSE_KEY = "";', $html);
        self::assertMatchesRegularExpression('/<script[^>]+src="\/build\/[^"]+\.js"/', $html);

        $matched = preg_match('/<script nonce="([^"]+)">window\.PRIMEUI_LICENSE_KEY/', $html, $matches);
        self::assertSame(1, $matched, 'The license-key script must carry a nonce.');
        $nonce = $matches[1];
        self::assertStringContainsString('window.PRIMEVUE_CSP_NONCE = "'.$nonce.'";', $html);

        $csp = $client->getResponse()->headers->get('Content-Security-Policy');
        self::assertIsString($csp);
        self::assertStringContainsString("'nonce-{$nonce}'", $csp);
        self::assertStringContainsString("style-src-attr 'unsafe-inline'", $csp);
        self::assertGreaterThanOrEqual(
            3,
            substr_count($html, 'nonce="'.$nonce.'"'),
            'The stylesheet, license-key script and Reprise script must reuse the CSP nonce.',
        );
        self::assertMatchesRegularExpression('/<link[^>]+rel="stylesheet"[^>]+nonce="'.$nonce.'"/', $html);
        self::assertMatchesRegularExpression('/<script[^>]+src="\/build\/[^"]+\.js"[^>]+nonce="'.$nonce.'"/', $html);

        self::assertSame('', static::getContainer()->getParameter('primeui_license_key'));
    }

    public function testConfiguredLicenseKeyReachesTheWindowGlobal(): void
    {
        $envValue = $_ENV['PRIMEUI_LICENSE_KEY'] ?? null;
        $serverValue = $_SERVER['PRIMEUI_LICENSE_KEY'] ?? null;
        $_ENV['PRIMEUI_LICENSE_KEY'] = 'sentinel';
        $_SERVER['PRIMEUI_LICENSE_KEY'] = 'sentinel';

        try {
            $client = static::createClient();
            $client->request('GET', '/');

            self::assertResponseIsSuccessful();

            $html = $client->getResponse()->getContent();
            self::assertIsString($html);
            self::assertStringContainsString('window.PRIMEUI_LICENSE_KEY = "sentinel";', $html);
            self::assertSame('sentinel', static::getContainer()->getParameter('primeui_license_key'));
        } finally {
            unset($_ENV['PRIMEUI_LICENSE_KEY'], $_SERVER['PRIMEUI_LICENSE_KEY']);

            if (null !== $envValue) {
                $_ENV['PRIMEUI_LICENSE_KEY'] = $envValue;
            }

            if (null !== $serverValue) {
                $_SERVER['PRIMEUI_LICENSE_KEY'] = $serverValue;
            }
        }
    }

    public function testApiRoutesAreNotCapturedByTheSpaFallback(): void
    {
        $client = static::createClient();
        $client->request('GET', '/api/demos', [], [], [
            'HTTP_ACCEPT' => 'application/ld+json',
        ]);

        self::assertResponseIsSuccessful();

        $contentType = $client->getResponse()->headers->get('Content-Type');
        self::assertIsString($contentType);
        self::assertStringStartsWith('application/ld+json', $contentType);

        $body = $client->getResponse()->getContent();
        self::assertIsString($body);
        self::assertIsArray(json_decode($body, true, 512, JSON_THROW_ON_ERROR));
    }

    public function testClientSideRouteFallsBackToTheShell(): void
    {
        $client = static::createClient();
        $client->request('GET', '/demos/5');

        self::assertResponseIsSuccessful();

        $html = $client->getResponse()->getContent();
        self::assertIsString($html);
        self::assertStringContainsString('<div id="app"></div>', $html);
    }
}
