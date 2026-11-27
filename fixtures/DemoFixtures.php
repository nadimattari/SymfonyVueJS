<?php

declare(strict_types=1);

namespace DataFixtures;

use App\Entity\Demo;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

final class DemoFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $manager->persist(
            (new Demo())
                ->setName('First demo')
                ->setDescription('The first seeded demo.')
                ->setActive(true)
        );

        $manager->persist(
            (new Demo())
                ->setName('Second demo')
                ->setDescription('The second seeded demo.')
                ->setActive(false)
        );

        $manager->flush();
    }
}
