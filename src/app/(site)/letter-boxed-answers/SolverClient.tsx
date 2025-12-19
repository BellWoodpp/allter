"use client";

import { useMemo, useState } from "react";

type WordInfo = {
  word: string;
  letters: Set<string>;
  first: string;
  last: string;
  totalLength: number;
};

type Solution = {
  id: string;
  words: string[];
  coverage: string[];
  missingLetters: string[];
  totalLength: number;
};

const defaultDictionary = [
  "able",
  "acute",
  "adore",
  "aerial",
  "agent",
  "align",
  "angle",
  "antler",
  "apex",
  "argon",
  "array",
  "atlas",
  "audio",
  "badge",
  "baker",
  "balcony",
  "banjo",
  "bangle",
  "beacon",
  "beagle",
  "begonia",
  "binary",
  "binder",
  "bison",
  "blare",
  "bleach",
  "blight",
  "bogey",
  "braid",
  "cable",
  "cagey",
  "canoe",
  "caper",
  "casing",
  "cedar",
  "cello",
  "cinder",
  "clever",
  "cobalt",
  "coral",
  "coyote",
  "cradle",
  "crayon",
  "crease",
  "cycler",
  "dangle",
  "dealer",
  "decay",
  "delta",
  "diner",
  "dome",
  "eagle",
  "early",
  "easel",
  "eclair",
  "elegy",
  "ember",
  "enable",
  "encore",
  "energy",
  "entrail",
  "epic",
  "equal",
  "fabric",
  "fable",
  "facet",
  "fairy",
  "falter",
  "fence",
  "feral",
  "fervor",
  "fiddle",
  "filter",
  "finger",
  "flare",
  "flora",
  "focal",
  "fringe",
  "gable",
  "gainer",
  "gale",
  "gilder",
  "glacier",
  "glider",
  "grace",
  "grain",
  "grape",
  "gravel",
  "grocer",
  "halogen",
  "handle",
  "harbor",
  "helium",
  "heroic",
  "honey",
  "iconic",
  "ignite",
  "irony",
  "island",
  "jangle",
  "jargon",
  "jester",
  "joiner",
  "jovial",
  "jungle",
  "kale",
  "lantern",
  "legion",
  "lemon",
  "lifter",
  "linear",
  "linger",
  "loon",
  "magnet",
  "maiden",
  "manger",
  "marine",
  "median",
  "melody",
  "merino",
  "meteor",
  "mingle",
  "model",
  "nectar",
  "neon",
  "noble",
  "noodle",
  "novel",
  "nylon",
  "obelisk",
  "octave",
  "ogle",
  "olive",
  "onyx",
  "opera",
  "oracle",
  "organ",
  "ornate",
  "oxen",
  "paddle",
  "painter",
  "palace",
  "panel",
  "parcel",
  "pearl",
  "peony",
  "peril",
  "person",
  "petal",
  "photon",
  "piano",
  "pivotal",
  "planer",
  "planet",
  "plaza",
  "ponder",
  "prairie",
  "quail",
  "quanta",
  "quiver",
  "radial",
  "ranger",
  "reason",
  "regal",
  "relic",
  "resign",
  "retina",
  "rival",
  "roamer",
  "saber",
  "safari",
  "saline",
  "sandal",
  "scalar",
  "scenic",
  "seabird",
  "senior",
  "serial",
  "siren",
  "solar",
  "sonar",
  "soprano",
  "spangle",
  "sphere",
  "spiral",
  "spore",
  "stable",
  "stargaze",
  "stellar",
  "stereo",
  "stride",
  "strong",
  "tangle",
  "teal",
  "tender",
  "tinsel",
  "tolerant",
  "tonal",
  "tracing",
  "travel",
  "treaty",
  "triangle",
  "triple",
  "tulane",
  "ulcer",
  "ultra",
  "unclear",
  "unique",
  "unreal",
  "utopia",
  "vagabond",
  "valet",
  "valor",
  "vector",
  "velour",
  "venial",
  "verso",
  "vintage",
  "violin",
  "vocal",
  "wander",
  "weary",
  "widget",
  "willow",
  "winter",
  "wisteria",
  "wizard",
  "xenia",
  "yonder",
  "zealot",
  "zircon",
];

function normalizeLetters(value: string) {
  return value
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .split("");
}

function parseDictionary(dictionaryText: string): string[] {
  return dictionaryText
    .split(/\s+/)
    .map((word) => word.trim().toUpperCase())
    .filter((word) => word.length >= 3 && word.length <= 12 && /^[A-Z]+$/.test(word))
    .slice(0, 1000);
}

function buildWordInfo(words: string[], letterToSide: Map<string, number>): WordInfo[] {
  const list: WordInfo[] = [];

  for (const word of words) {
    let isValid = true;
    let previousSide: number | null = null;
    const letters = new Set<string>();

    for (const char of word) {
      const side = letterToSide.get(char);
      if (side === undefined) {
        isValid = false;
        break;
      }

      if (previousSide !== null && previousSide === side) {
        isValid = false;
        break;
      }

      previousSide = side;
      letters.add(char);
    }

    if (isValid) {
      list.push({
        word,
        letters,
        first: word[0],
        last: word[word.length - 1],
        totalLength: word.length,
      });
    }
  }

  return list;
}

function combineSequences(words: WordInfo[], letterSet: Set<string>, maxDepth: number) {
  const adjacency = new Map<string, WordInfo[]>();
  for (const word of words) {
    const items = adjacency.get(word.first) ?? [];
    items.push(word);
    adjacency.set(word.first, items);
  }

  const targetLetters = [...letterSet];
  const solutions: Array<{
    words: WordInfo[];
    coverage: Set<string>;
    totalLength: number;
  }> = [];

  for (const word of words) {
    const coverage = new Set(word.letters);
    if (targetLetters.every((letter) => coverage.has(letter))) {
      solutions.push({ words: [word], coverage, totalLength: word.totalLength });
    }

    const queue: Array<{ sequence: WordInfo[]; coverage: Set<string>; totalLength: number }> = [
      { sequence: [word], coverage: new Set(word.letters), totalLength: word.totalLength },
    ];

    while (queue.length) {
      const current = queue.shift()!;

      if (current.sequence.length >= maxDepth) {
        continue;
      }

      const lastWord = current.sequence[current.sequence.length - 1];
      const candidates = adjacency.get(lastWord.last) ?? [];

      for (const candidate of candidates) {
        if (current.sequence.some((item) => item.word === candidate.word)) {
          continue;
        }

        const nextCoverage = new Set(current.coverage);
        candidate.letters.forEach((letter) => nextCoverage.add(letter));

        const nextSequence = [...current.sequence, candidate];
        const totalLength = current.totalLength + candidate.totalLength;

        if (targetLetters.every((letter) => nextCoverage.has(letter))) {
          solutions.push({ words: nextSequence, coverage: nextCoverage, totalLength });
        }

        if (nextSequence.length < maxDepth) {
          queue.push({ sequence: nextSequence, coverage: nextCoverage, totalLength });
        }
      }
    }
  }

  const seen = new Set<string>();

  return solutions
    .sort((a, b) => {
      if (a.words.length !== b.words.length) {
        return a.words.length - b.words.length;
      }
      return a.totalLength - b.totalLength;
    })
    .filter((solution) => {
      const key = solution.words.map((word) => word.word).join("|");
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    })
    .slice(0, 25);
}

export default function SolverClient() {
  const [inputs, setInputs] = useState({
    top: "",
    right: "",
    bottom: "",
    left: "",
  });
  const [dictionaryText, setDictionaryText] = useState(defaultDictionary.join("\n"));
  const [maxWords, setMaxWords] = useState(3);
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSolving, setIsSolving] = useState(false);
  const [totalLetters, setTotalLetters] = useState(0);

  const resultsSummary = useMemo(() => {
    if (!solutions.length) {
      return "No valid chains yet. Fill the sides and run the solver to surface legal letter boxed answers.";
    }

    const best = solutions[0];
    return `Found ${solutions.length} solution${solutions.length > 1 ? "s" : ""}. Best chain uses ${
      best.words.length
    } word${best.words.length > 1 ? "s" : ""} and covers all letters.`;
  }, [solutions]);

  const handleInputChange = (key: "top" | "right" | "bottom" | "left", value: string) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const runSolver = () => {
    setErrorMessage("");
    setSolutions([]);
    setIsSolving(true);

    try {
      const sides = [inputs.top, inputs.right, inputs.bottom, inputs.left].map(normalizeLetters);

      if (sides.some((letters) => letters.length === 0)) {
        setErrorMessage("Please fill in all four sides with letters.");
        return;
      }

      const letterToSide = new Map<string, number>();
      const letterSet = new Set<string>();

      sides.forEach((letters, index) => {
        letters.forEach((letter) => {
          letterToSide.set(letter, index);
          letterSet.add(letter);
        });
      });

      setTotalLetters(letterSet.size);

      const dictionary = parseDictionary(dictionaryText);

      if (!dictionary.length) {
        setErrorMessage("Add at least one dictionary word to generate results.");
        return;
      }

      const wordInfo = buildWordInfo(dictionary, letterToSide);

      if (!wordInfo.length) {
        setErrorMessage("No dictionary words matched the puzzle letters. Try expanding your word list.");
        return;
      }

      const rawSolutions = combineSequences(wordInfo, letterSet, maxWords);

      const mappedSolutions: Solution[] = rawSolutions.map((solution) => {
        const missingLetters = [...letterSet].filter((letter) => !solution.coverage.has(letter)).sort();
        return {
          id: solution.words.map((item) => item.word).join("-"),
          words: solution.words.map((item) => item.word.toLowerCase()),
          coverage: [...solution.coverage],
          missingLetters,
          totalLength: solution.totalLength,
        };
      });

      setSolutions(mappedSolutions);
    } catch (error) {
      console.error(error);
      setErrorMessage("An unexpected error occurred. Please review your inputs and try again.");
    } finally {
      setIsSolving(false);
    }
  };

  return (
    <div className="page-solver">
      <section className="hero">
        <h1 className="hero__title">Interactive Letter Boxed Solver</h1>
        <p className="hero__subtitle">
          Enter today’s sides, tweak your dictionary, and let the engine surface legal letter boxed answers that cover every
          letter while respecting side-switch rules.
        </p>
      </section>

      <section className="section solver" aria-labelledby="solver-form">
        <h2 id="solver-form" className="section__title">
          Puzzle Setup
        </h2>
        <div className="solver__grid">
          <label className="solver__field">
            <span className="solver__label">Top side letters</span>
            <input
              value={inputs.top}
              onChange={(event) => handleInputChange("top", event.target.value)}
              className="solver__input"
              maxLength={6}
              placeholder="e.g. A B C"
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <label className="solver__field">
            <span className="solver__label">Right side letters</span>
            <input
              value={inputs.right}
              onChange={(event) => handleInputChange("right", event.target.value)}
              className="solver__input"
              maxLength={6}
              placeholder="e.g. D E F"
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <label className="solver__field">
            <span className="solver__label">Bottom side letters</span>
            <input
              value={inputs.bottom}
              onChange={(event) => handleInputChange("bottom", event.target.value)}
              className="solver__input"
              maxLength={6}
              placeholder="e.g. G H I"
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <label className="solver__field">
            <span className="solver__label">Left side letters</span>
            <input
              value={inputs.left}
              onChange={(event) => handleInputChange("left", event.target.value)}
              className="solver__input"
              maxLength={6}
              placeholder="e.g. J K L"
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <label className="solver__field solver__field--full">
            <span className="solver__label">Dictionary (one word per line)</span>
            <textarea
              value={dictionaryText}
              onChange={(event) => setDictionaryText(event.target.value)}
              className="solver__textarea"
              rows={8}
              spellCheck={false}
            />
            <p className="results__meta">
              Provide up to 1,000 words. We include a curated starter list that pairs well with common Letter Boxed puzzles.
            </p>
          </label>
          <label className="solver__field">
            <span className="solver__label">Maximum words</span>
            <select
              value={maxWords}
              onChange={(event) => setMaxWords(Number(event.target.value))}
              className="solver__select"
            >
              <option value={2}>2 words</option>
              <option value={3}>3 words</option>
              <option value={4}>4 words</option>
            </select>
          </label>
        </div>
        <button className="solver__button" type="button" disabled={isSolving} onClick={runSolver}>
          {isSolving ? "Solving…" : "Find Solutions"}
        </button>
        {errorMessage ? (
          <p className="results__meta" role="alert">
            {errorMessage}
          </p>
        ) : null}
      </section>

      <section className="section" aria-labelledby="solver-results">
        <h2 id="solver-results" className="section__title">
          Solutions
        </h2>
        <p className="section__content">{resultsSummary}</p>
        {solutions.length ? (
          <div className="results">
            {solutions.map((solution) => (
              <article key={solution.id} className="results__item">
                <p className="results__sequence">{solution.words.join(" → ")}</p>
                <p className="results__meta">
                  Covers {new Set(solution.coverage).size} / {totalLetters} letters · Missing:{" "}
                  {solution.missingLetters.length ? solution.missingLetters.join(", ") : "None"} · Total length:{" "}
                  {solution.totalLength}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="results">
            <article className="results__item">
              <p className="results__sequence">No solutions yet.</p>
              <p className="results__meta">
                Try adding more dictionary words, reduce the word limit, or resequence letters to discover alternative letter
                boxed answers.
              </p>
            </article>
          </div>
        )}
      </section>

      <section className="section" aria-labelledby="solver-tips">
        <h2 id="solver-tips" className="section__title">
          Solver Tips
        </h2>
        <ul className="section__list">
          <li>Keep vowels spread across multiple sides so the solver can produce smoother letter boxed answers.</li>
          <li>
            Update the dictionary with niche terms from today’s New York Times hints to widen potential letter boxed answers.
          </li>
          <li>Sort the results by hand and double-check the handoff between final letters and opening letters for polished play.</li>
        </ul>
      </section>
    </div>
  );
}
