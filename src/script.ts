// The voiceover, one entry per scene. `text` is what is spoken and shown as
// captions. Scene length comes from public/voiceover/<id>.mp3 when that file
// exists, otherwise from public/voiceover/full.mp3 (split in proportion to
// text length), otherwise from an estimate of the text length.

export type ScriptLine = { id: string; text: string };

export const SCRIPT: ScriptLine[] = [
  {
    id: "01-intro",
    text: "Hosting23.com কোন সাধারণ hosting service না। কেন সেটা বুঝিয়ে বলছি।",
  },
  {
    id: "02-ecp",
    text: "এর পুরো eco system আমরা নিজেরাই বানিয়েছি। দীর্ঘ দেড় যুগের App server management এর অভিজ্ঞতার সবটুকু ব্যাবহার করে। যেন আপনার App বা Website সার্ভারে চালাতে পারেন, যেভাবে আপনি অভ্যস্ত।",
  },
  {
    id: "03-audience",
    text: "আমাদের control panel এর নাম ECP, সার্ভার বিষয়ে আপনার অভিজ্ঞতা জিরো বা একশ, যেটাই হোক, এটা আপনার জন্যই। সফটওয়্যার এজেন্সি, ফ্রিল্যান্সার বা অনলাইন ব্যবসায়ী যাই হন, Hosting23 আপনার জন্যই।",
  },
  {
    id: "04-ways",
    text: "Webhook, Control Panel বা শুধু একটা prompt, যেভাবে আপনি অভ্যস্ত, সেভাবেই সার্ভারে চালাতে পারবেন আপনার App বা Website. তৃতীয় কারো সাহায্য ছাড়াই, সহজে।",
  },
  {
    id: "05-languages",
    text: "কোন Language বা Framework দিয়ে App বানিয়েছেন, সেটা ব্যাপার না। Hosting23 তে আপনি সব চালাতে পারবেন। NodeJS, Python, PHP, GoLang, Rust, .NET আরও প্রায় শতাধিক। এমনকি, নতুন কিছু যেটা আজই প্রথম পাবলিশ হয়েছে। এমনকি আপনাকে জানতেও হবে না কি দিয়ে আপনার App বানানো হয়েছে, ECP নিজেই বুঝে নিয়ে, নিজেই আপনাকে বলে দিবে কি করতে হবে, অথবা সে নিজেই করে ফেলবে।",
  },
  {
    id: "06-databases",
    text: "Database? MySQL, Postgres, MSSQL, MongoDB সব আছে এখানে। এর বাইরেও যদি কিছু লাগে, পেয়ে যাবেন।",
  },
  {
    id: "07-db-browse",
    text: "Database Browsing এর জন্য আছে phpMyAdmin, pgAdmin এর মত জনপ্রিয় সফটওয়্যারগুলো।",
  },
  {
    id: "08-one-click",
    text: "একটা WordPress সাইট চালু করবেন? অথবা n8n দিয়ে প্রতিদিনের কাজগুলো অটোমেট করবেন? ECP-এর One-Click Apps থেকে পছন্দের অ্যাপটা বেছে নিন। সেটআপের কাজটা প্যানেলই করে দেবে।",
  },
  {
    id: "09-domain",
    text: "App তৈরি। এবার নিজের Domain-এ চালাবেন? ECP থেকেই Domain বা Subdomain কানেক্ট করুন, DNS Zone-এ Record যোগ করুন, আর SSL Certificate দিয়ে HTTPS চালু করুন, ফ্রিতেই।",
  },
  {
    id: "10-port",
    text: "আপনার App যদি 3000 অথবা অন্য কোন পোর্টে চলে, Custom Port Mapping দিয়ে সেটাকেও নিজের Domain-এ খুলতে পারবেন।",
  },
  {
    id: "11-terminal",
    text: "আছে unrestricted web terminal, যা খুশি তাই করুন। স্বাধীন ভাবে। নিরাপত্তা ঝুঁকিও নেই।",
  },
  {
    id: "12-files",
    text: "File Manager থেকে visually click করতে পারবেন সবকিছুই, File upload, Folder upload, download, compress, uncompress, create, delete, rename, copy, move, permission change... Everything.",
  },
  {
    id: "13-editor",
    text: "দ্রুত অল্প কিছু code change করতে হবে, অথবা অনেক বেশি? আপনার পরিচিত সুন্দর code editor পেয়ে যাবেন এখানেই।",
  },
  {
    id: "14-cron",
    text: "প্রতিদিন রাত বারোটায় একটা রিপোর্ট তৈরি করতে হবে? Cron Job-এ সময় আর কমান্ড সেট করে দিন। সময় হলেই কাজটা চলবে।",
  },
  {
    id: "15-logs",
    text: "App চালু হচ্ছে না? কী হয়েছে দেখতে App Log খুলুন। সার্ভিসে সমস্যা হলে দেখুন System Log। আর আপনার অ্যাকাউন্টে কতটা CPU, RAM, Disk বা Bandwidth ব্যবহার হচ্ছে, সেটা দেখতে আছে Resource Usage।",
  },
  {
    id: "16-git",
    text: "কোড GitHub, GitLab বা Bitbucket-এ আছে? একটা click করেই Repo কানেক্ট করুন, কোন Branch থেকে Deploy হবে সেটা ঠিক করে Webhook সেট করুন। এরপর সেই Branch-এ Push করলেই ECP আপনার সেট করা Deploy Command চালাবে।",
  },
  {
    id: "17-backup",
    text: "খুব গুরুত্বপূর্ণ Data যেমন, Database, upload directory ইত্যাদি backup করুন super secured remote backup service এ। Restore করতে পারবেন latest version অথবা যেকোনো তারিখে। Data backup copy থাকবে তিনটা আলাদা ডেটা সেন্টারে, কোনো ভাবেই যেন Data হারাতে না পারে, সেটা আমরা নিশ্চিত করবো। ইনশাআল্লাহ। Backup setup করাটাও খুব সহজ।",
  },
  {
    id: "18-ai",
    text: "ECP তে আছে অনেক অনেক ফিচার, তারপরেও অনেক সহজ। আরও সহজ করতে আছে, MCP server and AI plugin for your favourite AI agents. Control Panel এ না ঢুকেও সরাসরি AI chat window থেকেই আপনার App deploy করে ফেলতে পারবেন।",
  },
  {
    id: "19-security",
    text: "Application security এর জন্য আছে, WAF. এছাড়া network level DDoS protection এবং অন্যান্য security features. System security এর জন্য AI based security checkup এর পাশাপাশি সত্যিকারের hacker দিয়ে করা হয় penetration test.",
  },
  {
    id: "20-support",
    text: "আমরা বুঝি site down হলে কেমন লাগে। মাথা ঠিক থাকে না। আমারও একই অবস্থা হয়। এই অবস্থায় formal support ticket লিখতে গেলে মাথা আরও গরম হয়। আমারও হয়। জরুরি অবস্থায় ডাইরেক্ট ফোন। Mobile অথবা WhatsApp। কথা বলবেন আপনার জন্য নির্ধারিত real engineer এর সাথে। সমাধান, সাথে সাথে। শুধু যে সার্ভার সমস্যা নিয়েই ফোন দিবেন, তা নয়। আপনার website এর সমস্যা নিয়েও আলাপ করতে পারেন। আমরা সমাধান দিব। ইনশাআল্লাহ।",
  },
  {
    id: "21-price",
    text: "আর দাম? Control Panel আমাদের নিজেদের, তৃতীয় পক্ষকে একটা টাকাও license fee দিতে হয়না। তাই server quality compromise না করেই সর্বনিম্ন দামে সেরাটা পাবেন Hosting23.com এ",
  },
];

// Speaking rate used only when no recording exists (words per second).
export const ESTIMATED_WORDS_PER_SECOND = 2.4;
// Silence added after each scene's voice, in seconds.
export const SCENE_TAIL_SECONDS = 0.5;
// Extra hold on the last scene so the call to action stays on screen.
export const OUTRO_HOLD_SECONDS = 2.5;
