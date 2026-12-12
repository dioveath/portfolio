export interface Product {
  name: string;
  assetName: string;
  timeline: string;
  summary: string;
  story: string;
  screenshotDescription: string;
  statistics: { value: string; label: string }[];
  links: { label: string; href: string }[];
}

export const Products: Product[] = [
  {
    name: 'Futsal House',
    assetName: 'futsal_house',
    timeline: 'Since 2022',
    summary: 'Find a futsal match nearby or fill the last few spots on your team.',
    story:
      'Futsal House began as a Facebook group in the Kathmandu Valley. I built the app so hosts could share one link with the venue, price and open spots. Players can join and chat with their team before kickoff.',
    screenshotDescription: 'An open match at Kupondole Futsal Hub with the time, price per player and remaining spots.',
    statistics: [
      { value: '1K+', label: 'Players' },
      { value: '100+', label: 'Venues' },
      { value: '12', label: 'Cities' },
    ],
    links: [
      { label: 'Visit website', href: 'https://thefutsalhouse.com' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.charicha.futsalhouse' },
    ],
  },
  {
    name: 'Tank Battle Classic 2018',
    assetName: 'tank_battle',
    timeline: 'Rebuilt in 2026',
    summary: 'My first Android game. Four hand-built stages of offline arcade play.',
    story:
      'I shipped my first game in 2018. When I came back to it in 2026, I wanted to keep the feel of an arcade cabinet on a phone. I moved the controls to either side of the map so your thumbs leave the action in view. The game runs offline, right down to the last stage.',
    screenshotDescription: 'The pixel-art title screen and player selection menu in Tank Battle Classic.',
    statistics: [{ value: '1K+', label: 'Downloads' }],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.charicha.tankbattleclassic2018',
      },
    ],
  },
  {
    name: 'Charicha Institute',
    assetName: 'charicha_institute',
    timeline: '7+ years teaching',
    summary: 'Free, self-paced courses in computer skills, programming and everyday uses of AI.',
    story:
      'I built a place for learners to start with the skills they need today. A beginner can practice using a computer, then work through short lessons on spreadsheets, coding or AI. Each course gives learners a task to try at their own pace.',
    screenshotDescription: 'The Charicha Institute course homepage with options to browse courses and explore AI.',
    statistics: [{ value: '1.5K+', label: 'Students trained' }],
    links: [{ label: 'Browse courses', href: 'https://charichainstitute.com.np/courses' }],
  },
  {
    name: 'OMS App',
    assetName: 'oms_app',
    timeline: '2023',
    summary: 'An Android app for restaurants to accept online orders and print receipts over Bluetooth.',
    story:
      'A restaurant needs to hear a new order come in, even when the screen is off. I built this Android companion for TastyIgniter so staff could get an alert, confirm a pickup time and print a receipt from the same device.',
    screenshotDescription: 'The Android orders screen with pending, in-progress and completed restaurant orders.',
    statistics: [{ value: '52', label: 'Sales' }],
    links: [
      {
        label: 'Release post',
        href: 'https://forum.tastyigniter.com/d/3012-oms-andriod-app-with-bluetooh-print-support',
      },
    ],
  },
  {
    name: 'Charicha Gaming',
    assetName: 'charicha_gaming',
    timeline: 'Since 2021',
    summary: 'A home for esports in Nepal, from tournament sign-ups to the season’s top players.',
    story:
      'I built Charicha Gaming to give local competitions a history. Players can enter tournaments, follow the bracket and look back at past leagues. The hall of fame turns each season’s results into player cards and awards that stay up long after the final.',
    screenshotDescription: 'The Charicha Gaming hall of fame with player cards, season awards and past leagues.',
    statistics: [],
    links: [{ label: 'Visit website', href: 'https://charichagaming.com.np' }],
  },
];
