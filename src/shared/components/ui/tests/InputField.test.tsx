import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import InputField from '@/shared/components/ui/input/InputField.tsx';

describe('InputField', () => {
  const DEFAULT_PROPS = {
    id: 'my-input',
    label: 'My Input Label',
    placeholder: 'Type here…',
    type: 'text' as const,
    value: 'initial',
    onChange: vi.fn(),
    onBlur: vi.fn(),
    error: undefined as string | undefined,
  };

  it('renders label and input with correct props', () => {
    render(<InputField {...DEFAULT_PROPS} />);

    // label and input both present
    const input = screen.getByLabelText('My Input Label');
    expect(input).toBeInTheDocument();
    // placeholder, type and value
    expect(input).toHaveAttribute('placeholder', 'Type here…');
    expect(input).toHaveAttribute('type', 'text');
    expect((input as HTMLInputElement).value).toBe('initial');
  });

  it('calls onChange when user types', () => {
    render(<InputField {...DEFAULT_PROPS} />);
    const input = screen.getByLabelText('My Input Label');
    fireEvent.change(input, { target: { value: 'hello' } });
    expect(DEFAULT_PROPS.onChange).toHaveBeenCalledWith('hello');
  });

  it('calls onBlur when input loses focus', () => {
    render(<InputField {...DEFAULT_PROPS} />);
    const input = screen.getByLabelText('My Input Label');
    fireEvent.blur(input);
    expect(DEFAULT_PROPS.onBlur).toHaveBeenCalled();
  });

  it('does not render error message when error is undefined', () => {
    render(<InputField {...DEFAULT_PROPS} />);
    expect(screen.queryByText(/./)).not.toHaveClass('text-danger');
  });

  it('renders error message when error prop is set', () => {
    const err = 'This field is required';
    render(<InputField {...DEFAULT_PROPS} error={err} />);
    expect(screen.getByText(err)).toBeInTheDocument();
    expect(screen.getByText(err)).toHaveClass('text-danger');
  });
});
