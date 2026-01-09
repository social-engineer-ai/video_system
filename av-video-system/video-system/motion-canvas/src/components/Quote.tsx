/**
 * Quote Component
 * Displays philosophical quotes with proper styling and animation
 */

import { Layout, Txt, LayoutProps } from '@motion-canvas/2d';
import { createRef, all, waitFor } from '@motion-canvas/core';
import { COLORS, FONTS, FONT_SIZES, LAYOUTS, DURATIONS, PAUSES } from '../design-system';

export interface QuoteProps extends LayoutProps {
  text: string;
  attribution: string;
}

/**
 * Quote display component
 * 
 * Usage in scene:
 * const quote = createRef<Quote>();
 * view.add(<Quote ref={quote} text="..." attribution="..." />);
 * yield* quote().animateIn();
 */
export class Quote extends Layout {
  private quoteText = createRef<Txt>();
  private attributionText = createRef<Txt>();

  public constructor(props: QuoteProps) {
    super({
      layout: true,
      direction: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
      ...props,
    });

    this.add(
      <Txt
        ref={this.quoteText}
        fontFamily={FONTS.serif}
        fontSize={FONT_SIZES.large}
        fill={COLORS.ink}
        textAlign="center"
        maxWidth={LAYOUTS.quote_centered.quote.maxWidth}
        opacity={0}
      >
        {`"${props.text}"`}
      </Txt>
    );

    this.add(
      <Txt
        ref={this.attributionText}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.small}
        fill={COLORS.faded}
        marginTop={40}
        opacity={0}
      >
        {`— ${props.attribution}`}
      </Txt>
    );
  }

  /**
   * Animate the quote in
   */
  public *animateIn(duration = DURATIONS.fadeIn) {
    yield* all(
      this.quoteText().opacity(1, duration),
      this.attributionText().opacity(1, duration * 1.2),
    );
  }

  /**
   * Animate the quote out
   */
  public *animateOut(duration = DURATIONS.fadeOut) {
    yield* all(
      this.quoteText().opacity(0, duration),
      this.attributionText().opacity(0, duration),
    );
  }

  /**
   * Full quote sequence: fade in, hold, fade out
   */
  public *fullSequence(holdDuration = PAUSES.long) {
    yield* this.animateIn();
    yield* waitFor(holdDuration);
    yield* this.animateOut();
  }
}

/**
 * Simple function to create a quote scene
 * 
 * Usage:
 * yield* showQuote(view, "The quote text", "Attribution");
 */
export function* showQuote(
  view: Layout,
  text: string,
  attribution: string,
  holdDuration = PAUSES.long
) {
  const quoteText = createRef<Txt>();
  const attributionText = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={quoteText}
        fontFamily={FONTS.serif}
        fontSize={FONT_SIZES.large}
        fill={COLORS.ink}
        textAlign="center"
        maxWidth={1400}
        opacity={0}
        y={-40}
      >
        {`"${text}"`}
      </Txt>
      <Txt
        ref={attributionText}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.small}
        fill={COLORS.faded}
        opacity={0}
        y={80}
      >
        {`— ${attribution}`}
      </Txt>
    </>
  );

  // Animate in
  yield* all(
    quoteText().opacity(1, DURATIONS.fadeIn),
    attributionText().opacity(1, DURATIONS.fadeIn * 1.2),
  );

  // Hold
  yield* waitFor(holdDuration);

  // Animate out
  yield* all(
    quoteText().opacity(0, DURATIONS.fadeOut),
    attributionText().opacity(0, DURATIONS.fadeOut),
  );

  // Clean up
  quoteText().remove();
  attributionText().remove();
}
