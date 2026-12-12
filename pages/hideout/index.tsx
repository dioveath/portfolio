import { Flex, Text } from '@chakra-ui/react';
import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { AchievementMenu } from '../../components/Achievements';
import Game from '../../lib/game/game';
import LoadingScene from '../../lib/loading_scene';
import styles from '../../styles/Games.module.css';

export default function Games() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;

    const game = new Game(canvas.current.id, window.innerWidth - 1, window.innerHeight - 1);
    const startScene = new LoadingScene(game, 'Loading Scene', window.innerWidth, window.innerHeight);
    game.addScene(startScene);
    game.startGame();

    return () => game.destroy();
  }, []);

  return (
    <>
      <Head>
        <title>Saroj Rai | Games</title>
        <meta name="description" content="Saroj Rai | Games" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Flex
        as="nav"
        position="fixed"
        insetInline="0"
        align="center"
        justify="space-between"
        p="4"
        zIndex="1"
        color="white"
      >
        <Text asChild fontFamily="NesFont, Consolas, monospace" fontSize="sm">
          <Link href="/">&lt; Back to Business</Link>
        </Text>
        <AchievementMenu />
      </Flex>
      <canvas className={styles.canvas} ref={canvas} id="canvas" />
    </>
  );
}
