import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SectionHeading from '@/shared/components/ui/SectionHeading.tsx';

describe('SectionHeading', () => {
  it('renders the heading', () => {
    render(<SectionHeading heading="Hi!" />);

    expect(screen.getByText('Hi!')).toBeInTheDocument();
  });
});
