# Flag Game Design

## Overview

A static web-based flag quiz game for S.Y. The player sees a country's flag, checks a fixed-size blank answer area, taps once to reveal the answer, and then moves to the next question with a dedicated button. The app supports an all-countries mode and continent-based categories, with responsive layouts for mobile, tablet, and desktop.

The experience should feel premium and calm rather than arcade-like: bright, spacious, refined, and emotionally warm. The visual reference is a clean premium product showcase layout adapted into a lightweight learning game.

## Product Goals

- Let the player study and memorize around 250 world flags.
- Keep each quiz interaction simple enough for a child to use comfortably.
- Ensure the full quiz UI fits on one screen on mobile without page scrolling.
- Provide progress feedback up to 100%.
- Offer both full-dataset play and continent-specific play.
- Keep the implementation static and deployable with HTML, CSS, and JavaScript only.

## Audience And Tone

### Primary User

- A child learner using a phone, tablet, or PC.
- Likely to play in short sessions.
- Needs a low-friction interaction model with clear feedback.

### Emotional Tone

- Between learning tool and game.
- Calm, polished, and warm.
- Rewarding without becoming noisy or overstimulating.

### Personal Touch

- Show `For S.Y` in italic on the start screen.
- Keep the opening feel affectionate and intentional rather than generic.

## Scope

### Included

- Home screen with mode selection.
- Full quiz mode.
- Continent-based quiz mode.
- `기타` category for oceanic / non-continent-centered entries.
- Progress bar and percentage completion.
- Flag display, hidden answer state, answer reveal state, next-question state.
- Korean primary country names with English secondary labels.
- Location hint text using familiar, coarse geographic wording.
- Responsive layouts for mobile, tablet, and desktop.
- Favicon based on a globe concept.

### Excluded

- User login.
- Persistent progress across browser refreshes.
- Timers, sound effects, scoreboards, streaks, or multiplayer features.
- Server-side logic.

## Core User Flow

### Entry Flow

1. User opens the app.
2. Home screen shows the title area, `For S.Y`, and mode choices.
3. User selects either:
   - `전체 퀴즈`
   - `대륙별 퀴즈`
4. If `대륙별 퀴즈` is selected, the user chooses one category.

### Quiz Flow

1. A flag appears.
2. The answer area appears as a fixed-size blank state.
3. On first tap / click, the answer is revealed:
   - Korean main name
   - English secondary name
   - Coarse location text
4. The primary action changes to `다음 문제`.
5. On `다음 문제`, the next item appears.
6. Progress updates after each completed question.
7. On final completion, a completion screen appears at 100%.

### Session Rules

- Quiz state exists only in memory.
- Reloading the browser resets the session completely.
- Every fresh start reshuffles question order.
- An in-app retry action during a recoverable error must preserve current session state and current ordering.

## Information Architecture

### Screens

#### Home

- Visual intro with premium minimal styling.
- `For S.Y` italic line.
- Primary action cards/buttons:
  - `전체 퀴즈`
  - `대륙별 퀴즈`

#### Category Selection

- Category cards for:
  - `전체`
  - `아시아`
  - `유럽`
  - `아프리카`
  - `북아메리카`
  - `남아메리카`
  - `오세아니아`
  - `기타`

#### Quiz

- Top: category label and progress area.
- Middle: large flag display.
- Below flag: fixed-size answer area.
- Below answer: location text.
- Bottom: context-sensitive primary action.

#### Completion

- Completion message.
- 100% progress state.
- Restart options.

## Visual Design Direction

### Direction

- Premium minimal.
- Bright background.
- Spacious composition.
- Strong image focus.
- Calm typography and restrained accent usage.

### Reference Translation

The provided reference uses clean white space, editorial spacing, airy premium merchandising, and soft product emphasis. This project should borrow that compositional calm while adapting it into a child-friendly quiz interface.

### Styling Principles

- Let the flags provide most of the strong color in the interface.
- Keep the surrounding UI restrained and bright.
- Use soft borders, subtle elevation, and measured spacing.
- Avoid loud game tropes such as neon colors, over-animated counters, or arcade effects.
- Preserve warmth through copy, spacing, and visual softness.

## Typography

- Use Pretendard as the primary typeface.
- Korean is the primary readable layer.
- English is secondary and visually de-emphasized.
- `For S.Y` should be italicized.

### Deployment Rule

- Bundle Pretendard locally instead of relying on runtime CDN imports.
- Serve the font through `@font-face`.
- Use `font-display: swap` to avoid invisible text and reduce deployment warnings.

## Data Strategy

### Source Strategy

- Use REST Countries one time during setup to prepare the local dataset.
- Normalize the game data into a project-local `countries.json`.
- During gameplay, read only local JSON.
- Use FlagCDN SVG URLs as the single source for flag images.

### Why This Structure

- Stable static deployment.
- No runtime dependency on a live countries API.
- Easy manual correction for Korean labels and category overrides.
- Predictable quiz ordering and filtering behavior.

## Dataset Definition

Each entry in `countries.json` should contain at least:

- `id`
- `iso2`
- `nameKo`
- `nameEn`
- `category`
- `locationLabel`
- `flagUrl`

Optional derived fields may be added if needed for sorting or UI display.

## Category Rules

### Main Categories

- `아시아`
- `유럽`
- `아프리카`
- `북아메리카`
- `남아메리카`
- `오세아니아`
- `기타`

### Category Logic

- Base categorization starts from source region data.
- A manual override map corrects entries that feel wrong for the intended user experience.
- `기타` is used for countries / territories that feel primarily oceanic, isolated, or not naturally understood as being inside a familiar continental learning bucket.

### UX Rule For Ambiguous Geography

- Prefer user familiarity over strict geopolitical precision.
- If a place is obscure, describe it relative to a major nearby continent or well-known ocean.

## Location Label Rules

### Purpose

- Help the learner place the country roughly in the world.
- Avoid overly technical micro-regional language.

### Format

- Use broad, child-friendly labels like:
  - `남아메리카 · 대서양`
  - `아프리카 인근 · 인도양`
  - `오세아니아 · 태평양`
  - `유럽 · 내륙`

### Rules

- Prefer coarse and familiar geography.
- Avoid rare or specialist regional naming unless absolutely necessary.
- When precision is awkward, bias toward a nearby major continent.

## Answer Area Rules

### Fixed Size Requirement

- The blank answer box must keep a consistent visual size across questions.

### Sizing Rule

- Use the longest Korean country name as the baseline reference.
- Convert that into an ideal width for larger screens.
- Clamp the actual UI width so small screens still fit without horizontal overflow.

### Mobile Rule

- On smaller screens, allow the revealed answer content to wrap to at most two lines if needed.
- The screen must still remain scroll-free.

## Responsive Behavior

### Shared Requirement

- No vertical document scrolling during quiz play on mobile.
- All major quiz content must fit inside a single viewport-height composition.

### Mobile

- One-screen layout.
- Strong vertical stacking.
- Compact but readable spacing.
- Large tap targets.
- Flag, answer box, location text, and action button all visible at once.

### Tablet

- Similar vertical structure with more breathing room.
- Larger visual framing around the flag and answer state.

### Desktop

- More generous spacing and stronger visual framing.
- Preserve the same conceptual layout rather than inventing a different product.

## Performance Strategy

### Flag Loading

- Do not preload all 250 flags at once.
- Load the current flag immediately.
- Preload the next likely flag in the sequence.
- Rely on browser caching for repeated CDN requests.

### Startup

- Keep first paint light.
- Load dataset once at app start.
- Avoid heavyweight animation or image processing.

## Error Handling

### Data Load Failure

- Show a dedicated recovery state instead of a broken screen.
- Provide a `다시 시도` action.

### Retry Rule

- If the user taps in-app `다시 시도`, preserve:
  - current quiz order
  - current index
  - current progress
- Retry should re-attempt resource loading without resetting the session.

### Browser Refresh Rule

- Browser refresh is treated as a fresh session.
- Progress does not survive a browser refresh.
- Question order is reshuffled on each fresh session.

### Image Load Failure

- Provide a flag fallback frame and explanatory text.
- Allow retry without corrupting current quiz state.

## State Model

The app should keep the following session state in memory:

- selected mode
- selected category
- shuffled question list
- current index
- answer revealed state
- completion percentage
- transient loading / error state

No persistent browser storage is required for game progress.

## Implementation Structure

### Files

- `index.html`
- `styles.css`
- `app.js`
- `countries.json`
- `assets/fonts/*`
- `assets/icons/favicon.svg`

### JavaScript Responsibilities

- dataset loading and normalization
- route / view switching
- quiz state control
- shuffle generation
- progress calculation
- retry flow
- DOM rendering

## Accessibility And Interaction Rules

- All tap targets must be touch-friendly.
- Buttons must remain clearly distinguishable in every state.
- Keyboard interaction should still work on desktop.
- Progress and answer state changes should be visually obvious.
- Animations should stay subtle and must not be required to understand state.

## Completion Experience

- Reaching the end fills progress to 100%.
- Completion copy should feel warm and encouraging.
- Offer a clear restart path.
- Restart starts a new shuffled session.

## Branding Details

- Add `For S.Y` on the opening screen in italic styling.
- Use a globe-inspired favicon, expressed as `🌍` in concept while implemented in a deploy-safe asset format.

## Testing Criteria

- Home, category, quiz, and completion screens render correctly.
- Mobile quiz fits into one screen with no page scrolling.
- First tap reveals the answer.
- `다음 문제` advances correctly.
- Progress reaches 100% at completion.
- Full quiz and category quiz both work.
- `기타` category appears and filters correctly.
- Reload resets the session and reshuffles.
- In-app retry preserves current session progress.
- Flag load failures degrade gracefully.
- Korean and English labels render cleanly in Pretendard.

## Recommended Build Approach

Use a single static-page application with modular JavaScript responsibilities and a project-local normalized data file. This keeps deployment simple while still making the codebase maintainable enough for category logic, retry handling, and responsive one-screen quiz behavior.
