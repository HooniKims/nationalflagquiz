export function quizView({ session, country }) {
  const isRevealed = session.answerRevealed;

  return `
    <main class="shell quiz-shell">
      <div class="quiz-topbar">
        <p class="eyebrow">For S.Y</p>
        <button type="button" class="ghost-button" data-action="go-home">처음으로 돌아가기</button>
      </div>
      <p class="quiz-label">${session.category} 퀴즈</p>
      <div aria-label="quiz progress">
        <div aria-hidden="true">
          <div style="width:${session.progressPercent}%;"></div>
        </div>
        <strong data-progress-value>${session.progressPercent}%</strong>
      </div>
      <figure>
        <img src="${country.flagUrl}" alt="${country.nameEn} flag" data-flag-image />
      </figure>
      <section aria-live="polite" class="answer-frame">
        <p data-answer-ko>${isRevealed ? country.nameKo : ''}</p>
        <p data-answer-en>${isRevealed ? country.nameEn : ''}</p>
        <p class="location-line${isRevealed ? '' : ' is-hidden'}">${isRevealed ? country.locationLabel : ''}</p>
      </section>
      <button type="button" data-action="${isRevealed ? 'next-question' : 'reveal-answer'}">
        ${isRevealed ? '다음 문제' : '정답 보기'}
      </button>
    </main>
  `;
}
