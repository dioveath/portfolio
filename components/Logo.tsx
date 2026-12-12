import { Flex, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Game from '../lib/game/game';
import LogoScene from '../scenes/logo_scene';

export default function Logo() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;

    const game = new Game(canvas.current.id, 40, 40, false, 8);
    const logoScene = new LogoScene(game, 'Logo Scene', game.width, game.height);

    game.addScene(logoScene);
    game.startGame();

    return () => game.destroy();
  }, []);

  return (
    <Link href="/" aria-label="Saroj Rai home">
      <Flex as="span" align="center" py="10px" fontSize="18px" fontWeight="700" lineHeight="20px">
        <canvas id="logoCanvas" ref={canvas} style={{ contain: 'paint' }} />
        <Text
          as="span"
          fontFamily="NesFont, Consolas, monospace"
          fontSize={{ base: 'xs', sm: 'sm' }}
          ml={{ base: 2, sm: 3 }}
        >
          Saroj Rai
        </Text>
      </Flex>
    </Link>
  );
}
