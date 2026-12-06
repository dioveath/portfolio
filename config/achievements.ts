export const ACHIEVEMENTS = {
  room: '[Achievement: enter the room]',
  video_game: '[Achievement: play the NES]',
  bed: '[Achievement: play the game by the bed]',
  computer: '[Achievement: use the computer]',
  library: '[Achievement: browse the library]',
  exit: '[Achievement: leave the room]',
  photo: '[Achievement: take a photo]',
  gamepad: '[Achievement: connect a gamepad]',
  newsletter: '[Achievement: subscribe to the newsletter]',
} as const;

export type AchievementId = keyof typeof ACHIEVEMENTS;
