export function errorView(message = '다시 시도해 주세요.') {
  return `
    <main class="shell completion-shell">
      <p class="eyebrow">For S.Y</p>
      <h1>불러오기에 실패했어요</h1>
      <p>${message}</p>
      <div class="home-actions">
        <button type="button" data-action="retry">다시 시도</button>
        <button type="button" data-action="go-home">처음으로</button>
      </div>
    </main>
  `;
}
