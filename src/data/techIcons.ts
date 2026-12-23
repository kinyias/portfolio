export interface TechIconMeta {
  src: string;
  invertDark?: boolean;
}

const ICONS: Record<string, TechIconMeta> = {
  typescript: { src: '/icons/tech/typescript.svg' },
  javascript: { src: '/icons/tech/javascript.svg' },
  python: { src: '/icons/tech/python.svg' },
  php: { src: '/icons/tech/php.svg' },
  react: { src: '/icons/tech/react.svg' },
  nextjs: { src: '/icons/tech/nextjs.svg', invertDark: true },
  angular: { src: '/icons/tech/angular.svg' },
  astro: { src: '/icons/tech/astro.svg', invertDark: true },
  tailwindcss: { src: '/icons/tech/tailwindcss.svg' },
  bootstrap: { src: '/icons/tech/bootstrap.svg' },
  laravel: { src: '/icons/tech/laravel.svg' },
  redux: { src: '/icons/tech/redux.svg' },
  reactquery: { src: '/icons/tech/reactquery.svg' },
  nodejs: { src: '/icons/tech/nodejs.svg' },
  express: { src: '/icons/tech/express.svg', invertDark: true },
  nestjs: { src: '/icons/tech/nestjs.svg' },
  fastapi: { src: '/icons/tech/fastapi.svg' },
  flask: { src: '/icons/tech/flask.svg', invertDark: true },
  postgresql: { src: '/icons/tech/postgresql.svg' },
  mongodb: { src: '/icons/tech/mongodb.svg' },
  mysql: { src: '/icons/tech/mysql.svg' },
  firebase: { src: '/icons/tech/firebase.svg' },
  docker: { src: '/icons/tech/docker.svg' },
  githubactions: { src: '/icons/tech/githubactions.svg' },
  vercel: { src: '/icons/tech/vercel.svg', invertDark: true },
  nginx: { src: '/icons/tech/nginx.svg' },
  gemini: { src: '/icons/tech/googlegemini.svg' },
  openai: { src: '/icons/tech/openai.svg', invertDark: true },
  langchain: { src: '/icons/tech/langchain.svg', invertDark: true },
  n8n: { src: '/icons/tech/n8n.svg' },
  claude: { src: '/icons/tech/anthropic.svg', invertDark: true },
  figma: { src: '/icons/tech/figma.svg' },
  photoshop: { src: '/icons/tech/adobephotoshop.svg' },
  canva: { src: '/icons/tech/canva.svg' },
  ffmpeg: { src: '/icons/tech/ffmpeg.svg' },
  threejs: { src: '/icons/tech/threedotjs.svg', invertDark: true },
  gsap: { src: '/icons/tech/gsap.svg' },
  shadcnui: { src: '/icons/tech/shadcnui.svg', invertDark: true },
};

const MATCHERS: Array<[RegExp, string]> = [
  [/typescript/i, 'typescript'],
  [/javascript/i, 'javascript'],
  [/python/i, 'python'],
  [/\bphp\b/i, 'php'],
  [/next\.?js/i, 'nextjs'],
  [/react\s*query/i, 'reactquery'],
  [/\breact\b/i, 'react'],
  [/angular/i, 'angular'],
  [/\bastro\b/i, 'astro'],
  [/tailwind/i, 'tailwindcss'],
  [/bootstrap/i, 'bootstrap'],
  [/laravel/i, 'laravel'],
  [/redux/i, 'redux'],
  [/node\.?js/i, 'nodejs'],
  [/\bexpress\b/i, 'express'],
  [/nestjs/i, 'nestjs'],
  [/fastapi/i, 'fastapi'],
  [/\bflask\b/i, 'flask'],
  [/postgres/i, 'postgresql'],
  [/mongo/i, 'mongodb'],
  [/mysql/i, 'mysql'],
  [/firebase/i, 'firebase'],
  [/docker/i, 'docker'],
  [/github\s*actions/i, 'githubactions'],
  [/vercel/i, 'vercel'],
  [/nginx/i, 'nginx'],
  [/gemini/i, 'gemini'],
  [/openai|whisper/i, 'openai'],
  [/langchain/i, 'langchain'],
  [/\bn8n\b/i, 'n8n'],
  [/claude|anthropic/i, 'claude'],
  [/figma/i, 'figma'],
  [/photoshop/i, 'photoshop'],
  [/canva/i, 'canva'],
  [/ffmpeg/i, 'ffmpeg'],
  [/three\.?js/i, 'threejs'],
  [/gsap/i, 'gsap'],
  [/shadcn/i, 'shadcnui'],
];

export function getTechIcon(label: string): TechIconMeta | null {
  for (const [pattern, key] of MATCHERS) {
    if (pattern.test(label)) {
      return ICONS[key] ?? null;
    }
  }
  return null;
}

export function getTechIconByKey(key: string): TechIconMeta | null {
  return ICONS[key] ?? null;
}
