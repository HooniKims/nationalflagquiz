const CATEGORIES = [
  '전체',
  '아시아',
  '유럽',
  '아프리카',
  '북아메리카',
  '남아메리카',
  '오세아니아',
  '기타',
];

export function categoryView() {
  const buttons = CATEGORIES.map(
    (category) => `
      <button type="button" data-action="pick-category" data-category="${category}">
        ${category}
      </button>
    `
  ).join('');

  return `
    <main class="shell category-shell">
      <p class="eyebrow">For S.Y</p>
      <h1>카테고리 선택</h1>
      <div class="home-actions" aria-label="quiz category actions">
        ${buttons}
      </div>
      <button type="button" data-action="go-home">뒤로</button>
    </main>
  `;
}
