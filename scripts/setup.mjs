#!/usr/bin/env node
// ============================================================================
// 자동 셋업 스크립트
// 사용법: npm run setup
// 동작: .env.local 자동 생성 + Firebase 프로젝트 연결 안내 + GitHub Secrets 안내
// ============================================================================
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
};

const log = (msg) => console.log(msg);
const banner = () => {
  log(`${C.cyan}`);
  log('╔══════════════════════════════════════════╗');
  log('║   🚀 SaaS 템플릿 자동 셋업 마법사         ║');
  log('╚══════════════════════════════════════════╝');
  log(`${C.reset}`);
};

const rl = createInterface({ input: stdin, output: stdout });
const ask = (q) => rl.question(`${C.bold}${q}${C.reset} `);

async function checkPrerequisites() {
  log(`${C.bold}📋 필수 도구 체크 중...${C.reset}`);
  const tools = ['node', 'npm', 'git', 'firebase', 'gh'];
  for (const tool of tools) {
    try {
      execSync(`which ${tool}`, { stdio: 'ignore' });
      log(`  ${C.green}✅${C.reset} ${tool}`);
    } catch {
      log(`  ${C.yellow}⚠️${C.reset}  ${tool} (선택)`);
    }
  }
}

async function createEnvFile() {
  log(`\n${C.bold}🔑 환경변수 셋업${C.reset}`);

  if (existsSync('.env.local')) {
    const overwrite = await ask('.env.local 파일이 이미 있습니다. 덮어쓸까요? (y/N):');
    if (overwrite.toLowerCase() !== 'y') {
      log('  건너뜀.');
      return;
    }
  }

  const projectId = await ask('Firebase 프로젝트 ID (예: my-saas-prod):');
  const apiKey = await ask('Firebase Web API Key (Console > 프로젝트 설정 > 일반):');
  const authDomain = await ask(`Auth Domain (기본: ${projectId}.firebaseapp.com):`);
  const storageBucket = await ask(`Storage Bucket (기본: ${projectId}.appspot.com):`);
  const messagingSenderId = await ask('Messaging Sender ID:');
  const appId = await ask('App ID:');

  const envContent = `# ============================================
# 자동 생성됨 by setup.mjs
# 절대 git에 커밋하지 마세요 (.gitignore에 등록되어 있음)
# ============================================

NODE_ENV=development

# Firebase Client SDK (브라우저 노출 OK)
NEXT_PUBLIC_FIREBASE_PROJECT_ID=${projectId}
NEXT_PUBLIC_FIREBASE_API_KEY=${apiKey}
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=${authDomain || `${projectId}.firebaseapp.com`}
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=${storageBucket || `${projectId}.appspot.com`}
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=${messagingSenderId}
NEXT_PUBLIC_FIREBASE_APP_ID=${appId}

# Firebase Admin SDK (서버 전용, 절대 NEXT_PUBLIC_ 붙이지 말 것)
FIREBASE_SERVICE_ACCOUNT_KEY=
`;

  writeFileSync('.env.local', envContent);
  log(`  ${C.green}✅ .env.local 생성 완료${C.reset}`);
}

async function setupFirebase() {
  log(`\n${C.bold}🔥 Firebase 연결${C.reset}`);
  const useFirebase = await ask('Firebase CLI로 프로젝트를 연결할까요? (Y/n):');
  if (useFirebase.toLowerCase() === 'n') return;

  try {
    log('  Firebase 로그인 상태 확인...');
    execSync('firebase login --no-localhost', { stdio: 'inherit' });

    const projectId = await ask('연결할 Firebase 프로젝트 ID:');
    execSync(`firebase use --add ${projectId}`, { stdio: 'inherit' });
    log(`  ${C.green}✅ Firebase 프로젝트 연결 완료${C.reset}`);
  } catch (e) {
    log(`  ${C.yellow}⚠️  Firebase 연결 건너뜀 (수동으로 firebase use --add 실행)${C.reset}`);
  }
}

async function setupGitHubSecrets() {
  log(`\n${C.bold}🔐 GitHub Secrets 안내${C.reset}`);
  log('  자동 배포를 위해 GitHub repo에 다음 Secrets를 등록하세요:');
  log('  Settings → Secrets and variables → Actions → New repository secret');
  log('');
  log(`  ${C.yellow}FIREBASE_SERVICE_ACCOUNT${C.reset}`);
  log('    → Firebase Console > 프로젝트 설정 > 서비스 계정 > 새 비공개 키 생성');
  log('    → 다운받은 JSON 전체를 그대로 Secret 값으로 붙여넣기');
  log('');
  log(`  ${C.yellow}FIREBASE_PROJECT_ID${C.reset}`);
  log('    → 위에서 입력한 프로젝트 ID와 동일');
}

async function finish() {
  log(`\n${C.cyan}═══════════════════════════════════════════${C.reset}`);
  log(`${C.green}🎉 셋업 완료!${C.reset}`);
  log(`${C.cyan}═══════════════════════════════════════════${C.reset}`);
  log('');
  log(`${C.bold}다음 단계:${C.reset}`);
  log('  npm run dev               # 개발 서버 시작');
  log('  npm run emulators         # Firebase 에뮬레이터');
  log('  npm run deploy:staging    # 스테이징 배포');
  log('  npm run deploy:production # 프로덕션 배포');
  log('');
  rl.close();
}

(async () => {
  banner();
  await checkPrerequisites();
  await createEnvFile();
  await setupFirebase();
  await setupGitHubSecrets();
  await finish();
})();
