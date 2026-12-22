# Closeable badges

One closeable badge design in each of the five size tiers.

- Borderless pill, height = tier height - 2 x stroke, centered in the full tier slot (one stroke above and below).
- Primary fill, label in 50% primary mixed with white, label typography from the same global tokens as a button.
- Close circle: secondary fill, primary X, 0.8 x badge height; X is 60% of the circle (12-unit grid, 2.5 to 9.5, stroke 2.5); gap 0.3 x and end inset 0.1 x badge height.
- Click: the circle swaps primary and secondary three times (180ms each), then the badge fades out over 1s and is removed. Reduced motion skips the swap and the fade.

The earlier four-layout `closable-badges.js` family (note the spelling) is a separate, older specimen.
