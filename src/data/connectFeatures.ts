import { site } from '../config/site';

/**
 * Everything Storemate Connect does, by category. Used by the home page and
 * /storemate-connect, so both always show the same list.
 */
export const connectGroups = [
  {
    icon: 'message',
    channel: 'Instagram',
    title: 'Comment automation',
    items: [
      'Set up a separate automation for each post or reel',
      'Auto-reply to every comment, or only to specific keywords',
      'Reply in a public comment, in DM, or both',
      'Add up to 3 buttons in the DM: open a link, or send another reply on tap',
      'Follow-to-unlock: the customer follows first, then gets the DM',
      'Follow-up DM after 30 minutes, 1, 4, 12 or 23 hours, once the customer replies or taps a reply button',
      'Filter posts and reels, and pause, edit or remove any automation',
    ],
  },
  {
    icon: 'zap',
    channel: 'Instagram',
    title: 'DM automation',
    items: [
      'Ice-breakers: up to 4 tap-to-ask questions with instant answers',
      'Keyword replies for words like “price” or “catalog”',
      'Story replies for all stories or one live story, with keywords and a follow-up',
      'Welcome message for anyone who DMs you for the first time',
      'Default reply when no keyword matches',
      'Away message outside business hours, on the days and times you set (IST)',
    ],
  },
  {
    icon: 'chart',
    channel: 'Instagram',
    title: 'Activity & account',
    items: [
      'Stats for total replies, comment replies and DMs sent',
      'Activity log: who wrote what, what matched, reply status and any error',
      'Connect, reconnect or disconnect with Instagram login (Business or Creator account needed)',
      'Pause all automations in one click',
    ],
  },
  {
    icon: 'send',
    channel: 'WhatsApp',
    title: 'WhatsApp broadcasts',
    items: [
      'Connect your WhatsApp Business number and see its verification status',
      'View your approved message templates',
      'Send a bulk broadcast from a CSV, personalised for each customer',
      'CSV columns are matched automatically, and wrong numbers or empty fields are flagged',
      'Preview before sending, then get a sent and failed report',
      'Message history, with the reason for every failure',
      'Coming soon: send to your saved customer list',
    ],
  },
  {
    icon: 'wallet',
    channel: 'Account',
    title: 'Wallet & plan',
    items: [
      'Add money to your wallet with Razorpay',
      'See your balance, stats and full transaction history',
      `Pro plan at ${site.products.connect.proPrice.label}, with coupon codes and renewal after expiry`,
      'Sign up and log in with email and password',
      'Works on mobile and desktop',
    ],
  },
];
