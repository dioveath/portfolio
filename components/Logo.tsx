import { Text } from '@chakra-ui/react';
import styled from '@emotion/styled';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Game from '../lib/game/game';
import LogoScene from '../scenes/logo_scene';

const LogoBox = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 10px;
  font-size: 18px;
  font-weight: 700;
  line-height: 20px;

  img {
    transition: 200ms ease;
  }

  &:hover img {
    transform: rotate(20deg);
  }
`;

export default function Logo() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;

    const game = new Game('Saroj Rai', canvas.current.id, 40, 40);
    const logoScene = new LogoScene(game, 'Logo Scene', game.width, game.height);

    game.addScene(logoScene);
    game.startGame();

    return () => game.destroy();
  }, []);

  return (
    <Link href="/" scroll={false}>
      <LogoBox>
        <canvas id="logoCanvas" ref={canvas} />
        <Text as="span" fontFamily="NesFont, Consolas, sans-serif" fontSize="sm" ml={3}>
          Saroj Rai
        </Text>
      </LogoBox>
    </Link>
  );
}
