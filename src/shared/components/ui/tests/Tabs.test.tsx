import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Tabs from '@/shared/components/ui/tabs/Tabs.tsx';

describe('Tabs', () => {
  it('uses the custom ButtonsContainer element when provided', () => {
    const { container } = render(
      <Tabs buttons={<button type="button">Tab</button>} ButtonsContainer="nav">
        <span>Content</span>
      </Tabs>,
    );

    // Now the first element should be a <nav>
    const wrapper = container.firstElementChild;
    expect(wrapper?.tagName.toLowerCase()).toBe('nav');
    expect(wrapper).toContainElement(screen.getByText('Tab'));
  });
});
