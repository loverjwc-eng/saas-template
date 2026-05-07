export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">🚀 SaaS Template</h1>
        <p className="text-lg text-gray-600 mb-8">
          Next.js 14 + Firebase + GitHub Actions로 자동화된 SaaS 템플릿
        </p>

        <div className="space-y-2 text-sm">
          <p>✅ Next.js 14 App Router</p>
          <p>✅ Firebase v10.14.1 (Auth + Firestore + Hosting)</p>
          <p>✅ TypeScript + Tailwind CSS</p>
          <p>✅ GitHub Actions 자동 배포</p>
          <p>✅ Dependabot 자동 업데이트</p>
          <p>✅ PR 미리보기 채널</p>
        </div>

        <div className="mt-8 p-4 bg-gray-100 rounded">
          <p className="text-sm font-mono">
            다음 단계: <code>npm run setup</code>
          </p>
        </div>
      </div>
    </main>
  );
}
