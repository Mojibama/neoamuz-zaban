# Design tokens and components

| Use | Fill or accent | Text and buttons |
| --- | --- | --- |
| Source language | `#3287C8` (`source`) | `#2874A8` (`accent`) |
| Target language | `#269CBA` (`target`) | `#1A6F85` (`target-strong`) |
| AI | `#8975D5` (`ai`) | `#6F5BB5` (`ai-strong`) |

Tokens are in `src/styles.css`. Do not put body text in the fill colours; their contrast is too low.

Shared components (`src/components/ui/`): Button, Card, Progress, StateBadge (Completed, In
progress, Available, Locked), SelectField, EmptyState and LoadingState. Errors use the router's
error page and inline `bg-danger-soft` messages. There is no dialog, because no screen needs one.
The retained reference pages use the shared design tokens and current A1 source material.
