import { Box, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';

interface CustomCursorProps {
  isPromptActive?: boolean;
  promptMessage?: string;
  size?: number;
  color?: string;
}

export function Cursor2D({
  isPromptActive = false,
  promptMessage = 'Click to enable sound',
  size = 24,
  color = 'rgba(255, 165, 0, 0.8)',
}: CustomCursorProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const circleStyle = {
    position: 'fixed' as const,
    left: position.x,
    top: position.y,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    backgroundColor: color,
    pointerEvents: 'none' as const,
    zIndex: 9999,
    transform: 'translate(-50%, -50%)',
  };

  const waveRingStyle = {
    position: 'absolute' as const,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    border: `2px solid ${color}`,
    animation: 'cursor-wave 1.5s ease-out infinite',
    pointerEvents: 'none' as const,
  };

  return (
    <>
      <Box style={circleStyle}>
        {isPromptActive &&
          [0, 0.4, 0.8].map((delay) => <Box key={delay} style={{ ...waveRingStyle, animationDelay: `${delay}s` }} />)}
      </Box>

      {isPromptActive && (
        <Text
          position="fixed"
          left={position.x}
          top={position.y - 40}
          color="white"
          bg="rgba(0, 0, 0, 0.75)"
          p={1}
          pointerEvents="none"
          zIndex={9999}
          transform="translate(-50%, -50%)"
          fontSize="sm"
          width="200px"
          textAlign="center"
        >
          {promptMessage}
        </Text>
      )}
    </>
  );
}
