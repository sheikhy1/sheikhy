import { useEffect, useRef, useState } from "react";
import { LANGS, dictionaries, type Dict, type Lang } from "@/lib/i18n";
import { parseLink, type ParsedLink } from "@/lib/parse-link";
import { resolveMedia, type MediaFile } from "@/lib/resolve-media";
import { writePieces, type Tone, type WriterKind, type Written } from "@/lib/writers";

type View = "home" | "writers" | "guide";

type Reading = {
  parsed: ParsedLink;
  title: string;
  author: string;
  thumb: string;
  items: MediaFile[];
  note: string;
};

const LANG_KEY = "sheikhy-lang";
const HIST_KEY = "sheikhy-history";

const SAMPLES = {
  ig: "https://www.instagram.com/reel/DhMVoGKvv_N/",
  story: "https://www.instagram.com/stories/instagram/",
  tt: "https://www.tiktok.com/@scout2015/video/6718335390845095173",
};

function fileHref(remote: string, name: string, inline = false) {
  const query = new URLSearchParams({ src: remote, name });
  if (inline) query.set("inline", "1");
  return `/api/media?${query.toString()}`;
}

function Seal() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 text-gold" aria-hidden="true">
      <circle cx="16" cy="16" r="14.2" fill="none" stroke="currentColor" strokeWidth="1" />
      <path
        d="M16 5.5 18.1 13.9 26.5 16 18.1 18.1 16 26.5 13.9 18.1 5.5 16 13.9 13.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SheikhyApp() {
  const [lang, setLang] = useState<Lang>("ar");
  const [view, setView] = useState<View>("home");
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reading, setReading] = useState<Reading | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [copied, setCopied] = useState("");
  const [thumbOk, setThumbOk] = useState(true);
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<Tone>("luxury");
  const [writer, setWriter] = useState<WriterKind>("caption");
  const [pieces, setPieces] = useState<Written[]>([]);
  const [writerError, setWriterError] = useState("");
  const [salt, setSalt] = useState(1);
  const [toast, setToast] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef(0);

  const t = dictionaries[lang];

  function notify(message: string) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2400);
  }

  useEffect(() => {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === "ar" || stored === "en" || stored === "ku") setLang(stored);
    const raw = localStorage.getItem(HIST_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        setHistory(parsed.filter((item) => typeof item === "string").slice(0, 6));
      }
    } catch {
      /* ignore broken local history */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    if (!reading) return;
    cardRef.current?.scrollIntoView({ block: "start" });
  }, [reading]);

  async function copyText(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      notify(dictionaries[lang].copied);
      window.setTimeout(() => setCopied(""), 1600);
    } catch {
      setCopied("");
      notify(dictionaries[lang].clipboardBlocked);
    }
  }

  function remember(href: string) {
    setHistory((prev) => {
      const next = [href, ...prev.filter((item) => item !== href)].slice(0, 6);
      localStorage.setItem(HIST_KEY, JSON.stringify(next));
      return next;
    });
  }

  async function read(raw: string) {
    const dict = dictionaries[lang];
    setError("");
    setReading(null);
    if (!raw.trim()) {
      setError(dict.emptyLink);
      notify(dict.emptyLink);
      return;
    }
    const parsed = parseLink(raw);
    if (!parsed || parsed.platform === "unknown") {
      setError(dict.invalid);
      notify(dict.invalid);
      return;
    }
    setThumbOk(true);
    setBusy(true);
    let resolved;
    try {
      resolved = await resolveMedia({ data: { url: parsed.href } });
    } catch {
      resolved = { ok: false as const, reason: "unavailable" as const };
    }
    if (!resolved.ok) {
      setBusy(false);
      setError(dict.unavailable);
      notify(dict.unavailable);
      return;
    }
    const note = parsed.platform === "tiktok" ? dict.ttNote : dict.igNote;
    setReading({
      parsed,
      title: resolved.title,
      author: resolved.author || parsed.handle,
      thumb: resolved.thumb,
      items: resolved.items,
      note,
    });
    remember(parsed.href);
    setBusy(false);
  }

  async function pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        notify(t.clipboardEmpty);
        return;
      }
      setUrl(text.trim());
      setError("");
      notify(t.pasted);
    } catch {
      notify(t.clipboardBlocked);
    }
  }

  function onWrite() {
    if (!topic.trim()) {
      setWriterError(t.emptyTopic);
      setPieces([]);
      notify(t.emptyTopic);
      return;
    }
    setWriterError("");
    setPieces(writePieces({ lang, tone, kind: writer, topic, salt }));
    setSalt((n) => n + 1);
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="bar">
        <div className="mx-auto max-w-lg px-4 py-3">
          <button type="button" className="flex min-h-11 items-center gap-2" onClick={() => setView("home")}>
            <Seal />
            <span className="text-start">
              <span className="block font-display text-xl leading-none">SHEIKHY</span>
              <span className="text-xs text-muted">{t.localName}</span>
            </span>
          </button>
          <div className="mt-3 grid grid-cols-3 gap-1" role="group" aria-label="language">
            {LANGS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={"lang-btn " + (lang === item.id ? "lang-on" : "")}
                onClick={() => setLang(item.id)}
                aria-pressed={lang === item.id}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 py-6">
        <div key={`${view}-${lang}`} className="stage">
        {view === "home" ? (
          <>
            <p className="text-sm text-gold">
              {t.platforms.instagram} · {t.platforms.tiktok}
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight">{t.title}</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t.lede}</p>

            <section className="panel mt-6" aria-label={t.deskLabel}>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void read(url);
                }}
              >
                <label className="sr-only" htmlFor="link">
                  {t.deskLabel}
                </label>
                <input
                  id="link"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder={t.placeholder}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  className="field"
                />
                <button
                  type="submit"
                  disabled={busy}
                  aria-busy={busy}
                  className="btn-go mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-medium disabled:opacity-70"
                >
                  {busy ? <span className="spin" aria-hidden="true" /> : null}
                  {busy ? t.reading : t.read}
                </button>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button type="button" className="btn-ghost min-h-11 rounded-full text-sm" onClick={() => void pasteFromClipboard()}>
                    {t.paste}
                  </button>
                  <button
                    type="button"
                    className="btn-ghost min-h-11 rounded-full text-sm text-muted"
                    onClick={() => {
                      setUrl("");
                      setReading(null);
                      setError("");
                    }}
                  >
                    {t.clear}
                  </button>
                </div>
              </form>

              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <button type="button" className="btn-ghost min-h-11 rounded-full px-3 text-gold" onClick={() => setUrl(SAMPLES.ig)}>
                  {t.sampleIg}
                </button>
                <button type="button" className="btn-ghost min-h-11 rounded-full px-3 text-gold" onClick={() => setUrl(SAMPLES.tt)}>
                  {t.sampleTt}
                </button>
              </div>

              {error ? (
                <p className="mt-4 border-s-2 border-pink ps-3 text-sm" role="alert">
                  {error}
                </p>
              ) : null}

              {reading ? (
                <div ref={cardRef} className="scroll-mt-6">
                  <ReadingCard
                    t={t}
                    reading={reading}
                    copied={copied}
                    thumbOk={thumbOk}
                    onThumbFail={() => setThumbOk(false)}
                    onCopy={copyText}
                  />
                </div>
              ) : null}

              <div className="mt-8">
                <h2 className="text-sm text-muted">{t.recent}</h2>
                {history.length === 0 ? (
                  <p className="mt-2 text-sm text-muted">{t.none}</p>
                ) : (
                  <ul className="mt-2">
                    {history.map((item) => (
                      <li key={item}>
                        <button
                          type="button"
                          className="min-h-11 w-full truncate text-start text-sm"
                          onClick={() => {
                            setUrl(item);
                            void read(item);
                          }}
                        >
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            <section className="mt-8 grid grid-cols-2 gap-3">
              <div className="glass">
                <h2 className="font-display text-lg">{t.fromIg}</h2>
                <p className="mt-2 text-xs leading-relaxed text-muted">{t.igItems.slice(0, 4).join(" · ")}</p>
              </div>
              <div className="glass">
                <h2 className="font-display text-lg">{t.fromTt}</h2>
                <p className="mt-2 text-xs leading-relaxed text-muted">{t.ttItems.slice(0, 3).join(" · ")}</p>
              </div>
            </section>
          </>
        ) : null}

        {view !== "home" ? (
          <button type="button" className="mb-6 min-h-11 text-sm text-gold" onClick={() => setView("home")}>
            {t.deskLabel}
          </button>
        ) : null}

        {view === "writers" ? (
          <Writers
            t={t}
            topic={topic}
            setTopic={setTopic}
            tone={tone}
            setTone={setTone}
            writer={writer}
            setWriter={setWriter}
            pieces={pieces}
            error={writerError}
            copied={copied}
            onWrite={onWrite}
            onCopy={copyText}
          />
        ) : null}
        {view === "guide" ? <Guide t={t} /> : null}
        </div>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-lg flex-col gap-3 px-4 py-6 text-sm text-muted">
          <div className="flex gap-2">
            <button type="button" className="btn-ghost min-h-11 rounded-full px-4 text-gold" onClick={() => setView("writers")}>
              {t.nav.writers}
            </button>
            <button type="button" className="btn-ghost min-h-11 rounded-full px-4 text-gold" onClick={() => setView("guide")}>
              {t.nav.guide}
            </button>
          </div>
          <p>{t.footer}</p>
        </div>
      </footer>
      {toast ? (
        <div className="toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  );
}

function ReadingCard({
  t,
  reading,
  copied,
  thumbOk,
  onThumbFail,
  onCopy,
}: {
  t: Dict;
  reading: Reading;
  copied: string;
  thumbOk: boolean;
  onThumbFail: () => void;
  onCopy: (id: string, value: string) => void;
}) {
  const { parsed, title, author, thumb, items, note } = reading;
  const thumbHref = thumb ? fileHref(thumb, "sheikhy-cover.jpg", true) : "";

  return (
    <article className="panel mt-8">
      <div className="flex flex-col gap-6 sm:flex-row">
        {thumbHref && thumbOk ? (
          <img
            src={thumbHref}
            alt=""
            className="aspect-[3/4] w-full max-w-56 object-cover sm:w-44"
            onError={onThumbFail}
          />
        ) : (
          <div className="flex aspect-[3/4] w-full max-w-56 items-center justify-center border border-gold/40 text-sm text-gold sm:w-44">
            {t.platforms[parsed.platform]}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm text-gold">
            {t.platforms[parsed.platform]} · {t.kinds[parsed.kind]}
          </p>
          <h2 className="mt-2 font-display text-2xl">{author ? `@${author.replace(/^@/, "")}` : t.localName}</h2>
          {title ? <p className="mt-3 text-sm text-muted">{title}</p> : null}
          <div className="mt-5 flex flex-col gap-2">
            {items.map((item, index) => {
              const name = `sheikhy_${parsed.platform}_${parsed.kind || "file"}_${index + 1}.${item.ext}`;
              return (
                <a
                  key={`${item.label}-${index}`}
                  className="btn-dl inline-flex min-h-11 items-center justify-between rounded-full px-4 text-sm font-medium"
                  href={fileHref(item.url, name)}
                >
                  <span>
                    {t.read} {item.label}
                  </span>
                  <span>{item.ext.toUpperCase()}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">{note}</p>
      <button type="button" className="mt-3 min-h-11 text-sm text-gold" onClick={() => onCopy("link", parsed.href)}>
        {copied === "link" ? t.copied : t.copyLink}
      </button>
    </article>
  );
}

function Writers({
  t,
  topic,
  setTopic,
  tone,
  setTone,
  writer,
  setWriter,
  pieces,
  error,
  copied,
  onWrite,
  onCopy,
}: {
  t: Dict;
  topic: string;
  setTopic: (value: string) => void;
  tone: Tone;
  setTone: (value: Tone) => void;
  writer: WriterKind;
  setWriter: (value: WriterKind) => void;
  pieces: Written[];
  error: string;
  copied: string;
  onWrite: () => void;
  onCopy: (id: string, value: string) => void;
}) {
  const modes: { id: WriterKind; label: string }[] = [
    { id: "name", label: t.wName },
    { id: "hash", label: t.wHash },
    { id: "bio", label: t.wBio },
    { id: "caption", label: t.wCaption },
  ];

  return (
    <section className="max-w-3xl">
      <h1 className="font-display text-4xl">{t.writersTitle}</h1>
      <p className="mt-4 text-lg text-muted">{t.writersLede}</p>

      <form
        className="mt-10"
        onSubmit={(event) => {
          event.preventDefault();
          onWrite();
        }}
      >
        <label htmlFor="topic" className="text-sm text-muted">
          {t.topic}
        </label>
        <input
          id="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder={t.topicPh}
          className="field mt-2"
        />

        <p className="mt-8 text-sm text-muted">{t.tone}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {t.tones.map((item) => (
            <button
              key={item.id}
              type="button"
              className={"min-h-11 rounded-full px-3 text-sm " + (tone === item.id ? "lang-on" : "btn-ghost")}
              onClick={() => setTone(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {modes.map((item) => (
            <button
              key={item.id}
              type="button"
              className={"min-h-11 rounded-full px-3 text-sm " + (writer === item.id ? "chip-on" : "text-muted")}
              onClick={() => setWriter(item.id)}
              aria-pressed={writer === item.id}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button type="submit" className="btn-go mt-6 min-h-11 rounded-full px-5 text-sm font-medium">
          {t.make}
        </button>
        {error ? <p className="mt-4 text-sm">{error}</p> : null}
      </form>

      <ul className="mt-10">
        {pieces.map((piece, index) => (
          <li key={piece.id} className="border-t border-gold/30 py-5">
            <p className="text-sm text-gold tabular-nums">0{index + 1}</p>
            <p className="mt-2 text-lg">{piece.primary}</p>
            {piece.secondary ? (
              <p className="mt-1 text-sm text-muted">
                {t.display}: {piece.secondary}
              </p>
            ) : null}
            <p className="mt-2 text-sm text-muted">
              {t.why}: {piece.note}
            </p>
            <button
              type="button"
              className="mt-3 min-h-11 text-sm text-gold"
              onClick={() => onCopy(piece.id, piece.secondary ? `${piece.primary}\n${piece.secondary}` : piece.primary)}
            >
              {copied === piece.id ? t.copied : t.copy}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Guide({ t }: { t: Dict }) {
  return (
    <section className="max-w-3xl">
      <h1 className="font-display text-4xl">{t.guideTitle}</h1>
      <p className="mt-4 text-lg text-muted">{t.guideLede}</p>

      <h2 className="mt-12 font-display text-2xl">{t.stepsTitle}</h2>
      <ol className="mt-4">
        {t.steps.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-3 border-t border-gold/30 py-5">
            <span className="font-display text-gold tabular-nums">0{index + 1}</span>
            <div>
              <h3 className="font-display text-xl">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-display text-2xl">{t.faqTitle}</h2>
      <div className="mt-4">
        {t.faqs.map((item) => (
          <details key={item.q} className="group border-t border-gold/30 py-4">
            <summary className="flex min-h-11 items-center justify-between gap-4 text-base">
              {item.q}
              <span className="text-gold" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 max-w-xl text-sm text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
