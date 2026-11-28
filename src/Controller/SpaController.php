<?php

declare(strict_types=1);

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class SpaController extends AbstractController
{
    #[Route('/', name: 'app_spa_home', methods: ['GET'], priority: 10)]
    #[Route('/{path}', name: 'app_spa_fallback', requirements: ['path' => '.*'], methods: ['GET'], priority: -10)]
    public function __invoke(): Response
    {
        $nonce = rtrim(strtr(base64_encode(random_bytes(16)), '+/', '-_'), '=');

        $response = $this->render('base.html.twig', [
            'csp_nonce' => $nonce,
        ]);

        // PrimeVue's license banner and overlays use inline style attributes. CSP3's
        // style-src-attr permits only those attributes; style elements still need the nonce.
        $policy = sprintf(
            "default-src 'self'; script-src 'self' 'nonce-%s'; style-src 'self' 'nonce-%s'; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; base-uri 'self'; object-src 'none'",
            $nonce,
            $nonce,
        );

        $response->headers->set('Content-Security-Policy', $policy);

        return $response;
    }
}
