NeoAmuz Zaban — UI and Write activity fixes

Apply this overlay from the repository root (the folder containing package.json).
Extract this ZIP and overwrite the matching files.

Files included:
- src/components/course/a1-u01-l01-stages.tsx
- src/components/practice-with-ai.tsx
- src/components/course/roadmap.tsx
- src/routes/course_.$sectionId.tsx

Changes:
- Basic completion choices are grouped in one Basic card.
- The Basic card's Basic area reopens the Basic slides.
- Explore Advanced and Practice with AI are side by side.
- The AI activity selector is hidden when the current activity fixes the prompt.
- Removed the next-step choice card, Review Basic action, and Back to lesson activities action from final stage slides.
- Removed the standalone AI/Activity selector card from the section activity list.
- Removed the Unit Review panel from the Unit page.
- Replaced the large Next Section panel with a compact Next Section button.
- Made the pilot lesson's Basic and Advanced Write exercises interactive: choice, typed answer, and free writing with a model answer and self-check.

After applying, run:
  npm ci
  npm run typecheck
  npm test
  npm run check:content
  npm run build

Note: This overlay was syntax-checked, and the supplemental content generator check passed.
A full typecheck/build/test run was not possible in the packaging environment because dependencies were not installed.
