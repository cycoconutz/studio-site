import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import '@fontsource/sora/600.css';
import '@fontsource/sora/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import { Photo } from '../../lib/photo';
import './demo.css';
import {
  REPLY_DELAY_MS,
  answerFor,
  capabilities,
  integrations,
  personas,
  plans,
  steps,
  type Persona,
  type PersonaId,
} from './data';

type ChatMessage = {
  id: number;
  role: 'user' | 'bot';
  text: string;
  fresh?: boolean;
};

function RelayMark() {
  return (
    <svg className="relay-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="36" height="36" rx="9" fill="#5B3DF5" />
      <path
        d="M11 27c7 0 6-14 18-14"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="11" cy="27" r="4" fill="#5EEAD4" />
      <circle cx="29" cy="13" r="4" fill="#FFFFFF" />
    </svg>
  );
}

function HeroSignalArt() {
  return (
    <svg
      className="relay-hero__art"
      viewBox="0 0 760 620"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="#5B3DF5" strokeOpacity="0.18" strokeWidth="1">
        <circle cx="560" cy="290" r="140" />
        <circle cx="560" cy="290" r="218" />
        <circle cx="560" cy="290" r="300" />
      </g>
      <path
        d="M40 470C200 470 180 250 350 250s180 170 330 20"
        fill="none"
        stroke="#5B3DF5"
        strokeOpacity="0.4"
        strokeWidth="2"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
      <path
        d="M20 120c170 0 150 160 330 160s230-130 390-40"
        fill="none"
        stroke="#5EEAD4"
        strokeWidth="2"
      />
      <circle cx="120" cy="120" r="7" fill="#5EEAD4" />
      <circle cx="350" cy="280" r="8" fill="#5B3DF5" />
      <circle cx="680" cy="240" r="6" fill="#5B3DF5" />
    </svg>
  );
}

function CapabilityIcon({ id }: { id: string }) {
  if (id === 'grounded') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 5h16v11H9l-5 4V5Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 9.5h8M8 12.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'handoff') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.5" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10.5 10.2l4 3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M4 19c.6-2.2 2.1-3.3 4-3.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'snippet') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M9 7l-4 5 4 5M15 7l4 5-4 5M13 5l-2 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 7h16v10H4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 10h6M7 13h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="18" cy="10" r="1" fill="currentColor" />
    </svg>
  );
}

function StepIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 5h16v11H9l-5 4V5Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M15.5 15.5L20 20M11 8v6M8 11h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function StreamingText({ text }: { text: string }) {
  const words = text.split(' ');
  let charIndex = 0;

  return (
    <>
      <span className="relay-sr">{text}</span>
      <span className="relay-stream" aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="relay-stream__word">
            {Array.from(word).map((character, index) => {
              const delay = charIndex;
              charIndex += 1;
              return (
                <span
                  key={index}
                  className="relay-char"
                  style={{ '--relay-i': delay } as CSSProperties}
                >
                  {character}
                </span>
              );
            })}
            {wordIndex < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </>
  );
}

type RelayChatProps = {
  persona: Persona;
  onPersonaChange: (id: PersonaId) => void;
  messages: ChatMessage[];
  pending: boolean;
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: (value: string) => void;
  onReset: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
  logRef: RefObject<HTMLDivElement | null>;
};

function RelayChat({
  persona,
  onPersonaChange,
  messages,
  pending,
  input,
  onInputChange,
  onSubmit,
  onReset,
  inputRef,
  logRef,
}: RelayChatProps) {
  function handleTabKeys(event: KeyboardEvent<HTMLDivElement>) {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) {
      return;
    }
    event.preventDefault();
    const current = personas.findIndex((item) => item.id === persona.id);
    let next = current;
    if (event.key === 'ArrowRight') {
      next = (current + 1) % personas.length;
    } else if (event.key === 'ArrowLeft') {
      next = (current - 1 + personas.length) % personas.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = personas.length - 1;
    }
    const nextPersona = personas[next];
    if (!nextPersona) {
      return;
    }
    onPersonaChange(nextPersona.id);
    const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs[next]?.focus();
  }

  return (
    <div className="relay-chat">
      <div className="relay-chat__bar">
        <div className="relay-chat__id">
          <span className="relay-chat__pulse" aria-hidden="true" />
          <span className="relay-chat__title">Relay assistant</span>
          <span className="relay-chat__badge">Local demo</span>
        </div>
        <button type="button" className="relay-chat__reset" onClick={onReset}>
          Reset chat
        </button>
      </div>

      <div
        className="relay-persona-tabs"
        role="tablist"
        aria-label="Choose a demo persona"
        onKeyDown={handleTabKeys}
      >
        {personas.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`relay-tab-${item.id}`}
            className="relay-persona-tab"
            aria-selected={item.id === persona.id}
            aria-controls="relay-chat-panel"
            tabIndex={item.id === persona.id ? 0 : -1}
            onClick={() => onPersonaChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        id="relay-chat-panel"
        role="tabpanel"
        aria-labelledby={`relay-tab-${persona.id}`}
        className="relay-chat__panel"
      >
        <div
          className="relay-chat__log"
          role="log"
          aria-live="polite"
          aria-label="Demo chat transcript"
          ref={logRef}
        >
          <ol className="relay-chat__list">
            {messages.map((message) => (
              <li key={message.id} className={`relay-msg relay-msg--${message.role}`}>
                <span className="relay-msg__who">{message.role === 'bot' ? 'Relay' : 'You'}</span>
                <div className="relay-msg__bubble">
                  {message.role === 'bot' && message.fresh ? (
                    <StreamingText text={message.text} />
                  ) : (
                    <p>{message.text}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {pending ? (
          <div className="relay-typing" role="status" aria-label="Relay is typing">
            <span className="relay-typing__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="relay-typing__text">Relay is typing</span>
          </div>
        ) : null}

        <div className="relay-chat__suggestions" role="group" aria-label="Suggested prompts">
          {persona.suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="relay-suggestion"
              onClick={() => onSubmit(suggestion)}
              disabled={pending}
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form
          className="relay-chat__form"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(input);
          }}
        >
          <label className="relay-sr" htmlFor="relay-chat-input">
            Message Relay
          </label>
          <input
            id="relay-chat-input"
            ref={inputRef}
            className="relay-chat__input"
            type="text"
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            placeholder="Ask about pricing, setup or handoff"
            autoComplete="off"
            disabled={pending}
          />
          <button type="submit" className="relay-chat__send" aria-label="Send message" disabled={pending}>
            Send
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>

        <p className="relay-chat__foot">Local demo only. No messages leave this page.</p>
      </div>
    </div>
  );
}

export default function RelayPage() {
  useDocumentMeta(
    'Relay · Showcase demo',
    'AI support assistant with a live chat demo. Fictional product with answers generated locally in your browser.'
  );

  const [personaId, setPersonaId] = useState<PersonaId>('billing');
  const activePersona = personas.find((item) => item.id === personaId) ?? personas[0];
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: 0, role: 'bot', text: personas[0].welcome },
  ]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const nextId = useRef(1);
  const timerRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const log = logRef.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [messages, pending]);

  function clearPendingTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function selectPersona(id: PersonaId) {
    if (id === personaId) {
      return;
    }
    clearPendingTimer();
    setPending(false);
    setPersonaId(id);
    const next = personas.find((item) => item.id === id) ?? personas[0];
    setMessages([{ id: nextId.current++, role: 'bot', text: next.welcome }]);
    setInput('');
  }

  function send(raw: string) {
    const text = raw.trim();
    if (!text || pending) {
      return;
    }
    setMessages((previous) => [
      ...previous,
      { id: nextId.current++, role: 'user', text },
    ]);
    setInput('');
    setPending(true);
    timerRef.current = window.setTimeout(() => {
      const reply = answerFor(text);
      setMessages((previous) => [
        ...previous,
        { id: nextId.current++, role: 'bot', text: reply.text, fresh: true },
      ]);
      setPending(false);
      timerRef.current = null;
    }, REPLY_DELAY_MS);
  }

  function resetChat() {
    clearPendingTimer();
    setPending(false);
    setMessages([{ id: nextId.current++, role: 'bot', text: activePersona.welcome }]);
    setInput('');
    inputRef.current?.focus();
  }

  function scrollToChat() {
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = chatRef.current;
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    }
    inputRef.current?.focus({ preventScroll: true });
  }

  function startPersona(id: PersonaId) {
    selectPersona(id);
    scrollToChat();
  }

  function askAboutPlan(planName: string) {
    selectPersona('billing');
    setInput(`Tell me about the ${planName} plan`);
    scrollToChat();
  }

  return (
    <div className="demo demo-relay" id="top">
      <header className="relay-header">
        <div className="relay-wrap relay-header__inner">
          <a className="relay-brand" href="#top">
            <RelayMark />
            <span className="relay-brand__name">Relay</span>
            <span className="relay-brand__tag">demo</span>
          </a>
          <nav className="relay-nav" aria-label="Relay sections">
            <a href="#chat">Live demo</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="relay-hero" aria-labelledby="relay-hero-title">
          <HeroSignalArt />
          <div className="relay-wrap relay-hero__grid">
            <div className="relay-hero__copy">
              <p className="relay-kicker">
                <span className="relay-kicker__dot" aria-hidden="true" />
                Relay / AI support assistant
              </p>
              <h1 id="relay-hero-title" className="relay-hero__title">
                Support answers that keep <span className="relay-highlight">moving.</span>
              </h1>
              <p className="relay-hero__lede">
                Relay is a fictional support assistant that answers common questions from your
                help content, then hands the tricky ones to a person with the full conversation
                attached.
              </p>
              <div className="relay-hero__actions">
                <a className="relay-button relay-button--primary" href="#chat">
                  Try the live demo
                </a>
                <a className="relay-button relay-button--ghost" href="#pricing">
                  See pricing
                </a>
              </div>
              <ul className="relay-hero__facts">
                <li>Runs fully in your browser</li>
                <li>Three persona starter flows</li>
                <li>No external requests</li>
              </ul>
            </div>

            <div className="relay-hero__chat" id="chat" ref={chatRef}>
              <RelayChat
                persona={activePersona}
                onPersonaChange={selectPersona}
                messages={messages}
                pending={pending}
                input={input}
                onInputChange={setInput}
                onSubmit={send}
                onReset={resetChat}
                inputRef={inputRef}
                logRef={logRef}
              />
            </div>
          </div>
        </section>

        <section className="relay-section" id="capabilities" aria-labelledby="relay-capabilities-title">
          <div className="relay-wrap">
            <div className="relay-section__head">
              <h2 id="relay-capabilities-title">Everything a first response needs.</h2>
              <p>
                Relay is designed around the small, repetitive questions that fill up an inbox,
                with a clear route out when a conversation needs a person.
              </p>
            </div>
            <ul className="relay-capabilities">
              {capabilities.map((capability) => (
                <li key={capability.id} className="relay-capability">
                  <span className="relay-capability__icon" aria-hidden="true">
                    <CapabilityIcon id={capability.id} />
                  </span>
                  <h3>{capability.title}</h3>
                  <p>{capability.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relay-how relay-dark" id="how" aria-labelledby="relay-how-title">
          <div className="relay-wrap">
            <div className="relay-section__head relay-section__head--dark">
              <h2 id="relay-how-title">From question to answer in four hops.</h2>
              <p>
                Each conversation follows the same visible path, so teams can see why an answer
                was chosen and where a handoff began.
              </p>
            </div>
            <ol className="relay-steps">
              {steps.map((step, index) => (
                <li key={step.title} className="relay-step">
                  <span className="relay-step__node" aria-hidden="true">
                    <StepIcon index={index} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="relay-section" id="personas" aria-labelledby="relay-personas-title">
          <div className="relay-wrap">
            <div className="relay-section__head">
              <h2 id="relay-personas-title">Start where your visitor starts.</h2>
              <p>
                Pick a persona to change the greeting and suggested prompts inside the live
                demo above. Each one is written for a different kind of question.
              </p>
            </div>
            <div className="relay-personas">
              {personas.map((item) => (
                <article
                  key={item.id}
                  className={`relay-persona${item.id === personaId ? ' relay-persona--active' : ''}`}
                >
                  <div className="relay-persona__head">
                    <Photo
                      id={item.photo}
                      className="relay-persona__avatar"
                      alt={`${item.label} persona portrait`}
                      sizes="2.6rem"
                      loading="lazy"
                    />
                    <h3>{item.label}</h3>
                  </div>
                  <p>{item.blurb}</p>
                  <button
                    type="button"
                    className="relay-persona__button"
                    onClick={() => startPersona(item.id)}
                  >
                    Start with {item.label}
                    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                      <path d="M4 10h11M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="relay-section relay-integrations"
          id="integrations"
          aria-labelledby="relay-integrations-title"
        >
          <div className="relay-wrap relay-integrations__grid">
            <div>
              <h2 id="relay-integrations-title">Sits beside the tools you already use.</h2>
              <p className="relay-integrations__lede">
                Connect the places your answers already live, then let Relay route the rest.
                The labels below are illustrative for this demo.
              </p>
            </div>
            <ul className="relay-chips" aria-label="Integration categories">
              {integrations.map((integration) => (
                <li key={integration} className="relay-chip">
                  <span className="relay-chip__dot" aria-hidden="true" />
                  {integration}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relay-section relay-pricing" id="pricing" aria-labelledby="relay-pricing-title">
          <div className="relay-wrap">
            <div className="relay-section__head">
              <h2 id="relay-pricing-title">Pricing that scales with the conversation.</h2>
              <p>
                Three plans for this fictional product, priced per seat. Every plan starts with
                the same local demo chat you tried above.
              </p>
            </div>
            <ul className="relay-plans">
              {plans.map((plan) => (
                <li
                  key={plan.name}
                  className={`relay-plan${plan.featured ? ' relay-plan--featured' : ''}`}
                >
                  <div className="relay-plan__top">
                    <h3>{plan.name}</h3>
                    {plan.featured ? <span className="relay-plan__flag">Most teams start here</span> : null}
                  </div>
                  <p className="relay-plan__price">
                    <span>{plan.price}</span>
                    <small>{plan.cadence}</small>
                  </p>
                  <p className="relay-plan__summary">{plan.summary}</p>
                  <ul className="relay-plan__features">
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`relay-plan__button${plan.featured ? ' relay-plan__button--solid' : ''}`}
                    onClick={() => askAboutPlan(plan.name)}
                  >
                    Ask about {plan.name}
                  </button>
                </li>
              ))}
            </ul>
            <p className="relay-pricing__note">
              Prices are shown in USD for this fictional demo product. Click a plan to prefill
              the chat above.
            </p>
          </div>
        </section>

        <section className="relay-trust" aria-labelledby="relay-trust-title">
          <div className="relay-wrap relay-trust__inner">
            <div>
              <h2 id="relay-trust-title">Answers stay in the browser.</h2>
              <p>Demo answers are generated locally in your browser.</p>
            </div>
            <svg className="relay-trust__art" viewBox="0 0 280 120" aria-hidden="true" focusable="false">
              <path d="M8 92C58 92 58 28 118 28s62 64 154 64" fill="none" stroke="#15132B" strokeWidth="2" />
              <circle cx="8" cy="92" r="8" fill="#15132B" />
              <circle cx="118" cy="28" r="8" fill="#FFFFFF" stroke="#15132B" strokeWidth="2" />
              <circle cx="272" cy="92" r="8" fill="#15132B" />
            </svg>
          </div>
        </section>
      </main>

      <footer className="relay-footer">
        <div className="relay-wrap relay-footer__inner">
          <p>
            <RelayMark />
            Relay is a fictional AI support demo. No messages leave this page.
          </p>
          <nav className="relay-footer__links" aria-label="Footer links">
            <a href="#chat">Try the chat</a>
            <a href="#pricing">Pricing</a>
            <a href="#top">Back to top</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
