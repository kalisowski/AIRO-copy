import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TextAreaField from '@/shared/components/ui/input/TextAreaField.tsx';

describe('TextAreaField', () => {
  const DEFAULT_PROPS = {
    id: 'my-text-area',
    label: 'My Text Area Label',
    placeholder: 'Type here…',
    type: 'text' as const,
    value: 'initial',
    onChange: vi.fn(),
    onBlur: vi.fn(),
    error: undefined as string | undefined,
  };

  it('renders label and text area with correct props', () => {
    render(<TextAreaField {...DEFAULT_PROPS} />);

    // label and text area both present
    const textArea = screen.getByLabelText('My Text Area Label');
    expect(textArea).toBeInTheDocument();
    // placeholder, type and value
    expect(textArea).toHaveAttribute('placeholder', 'Type here…');
    expect((textArea as HTMLInputElement).value).toBe('initial');
  });

  it('calls onChange when user types', () => {
    render(<TextAreaField {...DEFAULT_PROPS} />);
    const textArea = screen.getByLabelText('My Text Area Label');
    fireEvent.change(textArea, { target: { value: 'hello' } });
    expect(DEFAULT_PROPS.onChange).toHaveBeenCalledWith('hello');
  });

  it('calls onBlur when text area loses focus', () => {
    render(<TextAreaField {...DEFAULT_PROPS} />);
    const textArea = screen.getByLabelText('My Text Area Label');
    fireEvent.blur(textArea);
    expect(DEFAULT_PROPS.onBlur).toHaveBeenCalled();
  });

  it('renders error message when error prop is set', () => {
    const err = 'This field is required';
    render(<TextAreaField {...DEFAULT_PROPS} error={err} />);
    expect(screen.getByText(err)).toBeInTheDocument();
    expect(screen.getByText(err)).toHaveClass('text-danger');
  });
});
