<?php

declare(strict_types=1);

namespace App\Tests\Configuration;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class PrimeUiEnvironmentTest extends TestCase
{
    public function testCommittedEnvironmentFilesWereDiscovered(): void
    {
        self::assertGreaterThanOrEqual(4, iterator_count(self::committedEnvironmentFiles()));
    }

    public function testCommittedEnvironmentFilesDoNotUseRecipeFences(): void
    {
        foreach (self::committedEnvironmentFiles() as [$file]) {
            $contents = self::readProjectFile($file);

            self::assertStringNotContainsString('###>', $contents, sprintf('%s must not use Flex recipe fences.', $file));
            self::assertStringNotContainsString('###<', $contents, sprintf('%s must not use Flex recipe fences.', $file));
        }
    }

    #[DataProvider('committedEnvironmentFiles')]
    public function testCommittedEnvironmentFilesDoNotDefineTheLicenseKey(string $file): void
    {
        $lines = explode("\n", self::readProjectFile($file));

        $activeAssignments = [];
        $nonPlaceholderAssignments = [];

        foreach ($lines as $index => $line) {
            if (1 === preg_match('/^\s*(?:export\s+)?PRIMEUI_LICENSE_KEY\s*=/', $line)) {
                $activeAssignments[] = $index + 1;
                continue;
            }

            if (1 !== preg_match('/^\s*#\s*PRIMEUI_LICENSE_KEY\s*=\s*(.*)$/', $line, $matches)) {
                continue;
            }

            $value = trim($matches[1], " \t\r\n\"'");
            if ('' !== $value && '<your-key>' !== $value) {
                $nonPlaceholderAssignments[] = $index + 1;
            }
        }

        self::assertSame([], $activeAssignments, sprintf('%s must not define PRIMEUI_LICENSE_KEY.', $file));
        self::assertSame([], $nonPlaceholderAssignments, sprintf('%s must not contain a license key value.', $file));
    }

    #[DataProvider('committedEnvironmentFiles')]
    public function testCommittedEnvironmentFilesDocumentTheLicenseKey(string $file): void
    {
        $contents = self::readProjectFile($file);

        self::assertStringContainsString('# PrimeUI license key', $contents);
        self::assertStringContainsString('# Set the real PrimeUI license key in .env.local or as an environment variable.', $contents);
        self::assertStringContainsString('# Never commit the key itself.', $contents);
        self::assertStringContainsString('# PRIMEUI_LICENSE_KEY=<your-key>', $contents);
    }

    public function testComposeFilesDoNotInjectTheLicenseKey(): void
    {
        $files = ['compose.yaml', 'compose.dev.yaml', 'compose.uat.yaml', 'compose.prod.yaml'];

        foreach ($files as $file) {
            self::assertStringNotContainsString('PRIMEUI_LICENSE_KEY', self::readProjectFile($file), sprintf('%s must not inject the license key.', $file));
        }
    }

    public function testServiceParameterFallsBackToAnEmptyLicenseKey(): void
    {
        $contents = self::readProjectFile('config/services.yaml');
        $lines = explode("\n", $contents);

        self::assertContains("    env(PRIMEUI_LICENSE_KEY): ''", $lines);
        self::assertContains("    primeui_license_key: '%env(PRIMEUI_LICENSE_KEY)%'", $lines);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function committedEnvironmentFiles(): iterable
    {
        $files = glob(self::projectRoot().'/.env*') ?: [];
        sort($files);

        foreach ($files as $path) {
            $name = basename($path);

            if (!str_contains($name, '.local')) {
                yield $name => [$name];
            }
        }
    }

    private static function readProjectFile(string $path): string
    {
        $contents = file_get_contents(self::projectRoot().'/'.$path);
        self::assertIsString($contents, sprintf('Unable to read %s.', $path));

        return $contents;
    }

    private static function projectRoot(): string
    {
        return dirname(__DIR__, 3);
    }
}
