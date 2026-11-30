import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GetStartedButton } from './get-started-button';

describe('GetStartedButton', () => {
  it('links to the app', () => {
    render(<GetStartedButton location="hero" />);

    expect(screen.getByRole('link', { name: 'Get started' }))
      .toHaveAttribute('href', 'https://docs.pencilcase.app');
  });

  it('counts the click under its location, after its own classes', () => {
    render(<GetStartedButton location="feature card" className="mt-8" />);

    expect(screen.getByRole('link', { name: 'Get started' }).className)
      .toMatch(
        / mt-8 plausible-event-name=Get\+started plausible-event-location=feature\+card$/,
      );
  });

  it('hands the look on to the button', () => {
    render(<GetStartedButton location="footer" colorLight="pop-yellow" />);

    expect(screen.getByRole('link', { name: 'Get started' }))
      .toHaveClass('bg-pca-pop-yellow');
  });
});
