import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import RelayPage from './RelayPage';
import { REPLY_DELAY_MS } from './data';

function setup() {
  render(<RelayPage />);
  return {
    input: screen.getByLabelText('Message Relay'),
    sendButton: screen.getByRole('button', { name: 'Send message' }),
    log: screen.getByRole('log', { name: 'Demo chat transcript' }),
  };
}

function typeAndSend(input: HTMLElement, value: string, sendButton: HTMLElement) {
  fireEvent.change(input, { target: { value } });
  fireEvent.click(sendButton);
}

function advanceReply() {
  act(() => {
    vi.advanceTimersByTime(REPLY_DELAY_MS);
  });
}

describe('Relay demo', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('sets the pinned document title and shows the local demo note', () => {
    setup();
    expect(document.title).toBe('Relay · Showcase demo');
    expect(
      screen.getByText('Demo answers are generated locally in your browser.')
    ).toBeInTheDocument();
    expect(document.querySelector('.demo.demo-relay')).not.toBeNull();
  });

  it('shows a typing indicator, then answers a pricing question after the reply delay', () => {
    const { input, sendButton, log } = setup();
    expect(within(log).getAllByRole('listitem')).toHaveLength(1);

    typeAndSend(input, 'How much does it cost?', sendButton);

    expect(within(log).getByText('How much does it cost?')).toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'Relay is typing' })).toBeInTheDocument();
    expect(within(log).queryByText(/pricing/i)).not.toBeInTheDocument();

    advanceReply();

    expect(screen.queryByRole('status', { name: 'Relay is typing' })).not.toBeInTheDocument();
    expect(within(log).getByText(/pricing/i)).toBeInTheDocument();
    expect(within(log).getAllByRole('listitem')).toHaveLength(3);
  });

  it('sends a suggested prompt when its chip is clicked', () => {
    const { log } = setup();
    const suggestion = screen.getByRole('button', { name: 'Can I get a refund?' });
    fireEvent.click(suggestion);

    expect(within(log).getByText('Can I get a refund?')).toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'Relay is typing' })).toBeInTheDocument();

    advanceReply();
    expect(within(log).getByText(/Refunds are available within 14 days/i)).toBeInTheDocument();
  });

  it('matches each persona card with its portrait', () => {
    setup();

    const cases = [
      ['Billing persona portrait', 'relay/billing.webp'],
      ['Technical persona portrait', 'relay/technical.webp'],
      ['Onboarding persona portrait', 'relay/onboarding.webp'],
    ] as const;

    for (const [alt, file] of cases) {
      const image = screen.getByAltText(alt);
      expect(image).toHaveAttribute('src', expect.stringContaining(`photos/${file}`));
      expect(image).toHaveAttribute('width', '240');
    }
  });

  it('switches persona welcome text and suggested prompts', () => {
    const { log } = setup();
    expect(within(log).getByText(/plans, invoices, refunds/i)).toBeInTheDocument();

    const technicalTab = screen.getByRole('tab', { name: 'Technical' });
    fireEvent.click(technicalTab);

    expect(technicalTab).toHaveAttribute('aria-selected', 'true');
    expect(within(log).getByText(/setup, integrations/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Which integrations are supported?' })
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Can I get a refund?' })).not.toBeInTheDocument();
  });

  it('resets the chat back to the initial welcome message', () => {
    const { input, sendButton, log } = setup();
    typeAndSend(input, 'How much does it cost?', sendButton);
    advanceReply();

    expect(within(log).getAllByRole('listitem')).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: 'Reset chat' }));

    expect(within(log).getAllByRole('listitem')).toHaveLength(1);
    expect(within(log).queryByText('How much does it cost?')).not.toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  it('ignores an empty submit', () => {
    const { sendButton, log } = setup();
    fireEvent.click(sendButton);
    expect(within(log).getAllByRole('listitem')).toHaveLength(1);
    expect(screen.queryByRole('status', { name: 'Relay is typing' })).not.toBeInTheDocument();
  });

  it('hands off to a human when asked and falls back clearly for unknown topics', () => {
    const { input, sendButton, log } = setup();

    typeAndSend(input, 'I want to talk to a human', sendButton);
    advanceReply();
    expect(within(log).getByText(/support teammate/i)).toBeInTheDocument();

    typeAndSend(input, 'zzzz qqqq', sendButton);
    advanceReply();
    expect(within(log).getByText(/canned answer/i)).toBeInTheDocument();
  });
});
