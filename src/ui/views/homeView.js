export function homeView() {
  return `
    <main class="shell home-shell">
      <p class="eyebrow">For S.Y</p>
      <h1>세계 국기 퀴즈</h1>
      <div class="home-actions" aria-label="quiz entry actions">
        <button type="button" data-action="start-all">전체 퀴즈</button>
        <button type="button" data-action="open-categories">대륙별 퀴즈</button>
      </div>
    </main>
  `;
}
