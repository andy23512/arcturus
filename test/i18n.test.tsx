import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";
import { DateForm } from "../src/components/DateForm";
import { StatsPanel } from "../src/components/StatsPanel";
import { WeeksGrid } from "../src/components/WeeksGrid";
import { LanguageProvider } from "../src/i18n/LanguageProvider";
import {
  LANGUAGES,
  STORAGE_KEY,
  detectLanguage,
  isLanguage,
  parseStoredLanguage,
} from "../src/i18n/languages";
import type { Language } from "../src/i18n/languages";
import { MESSAGES } from "../src/i18n/messages";
import { TOTAL_WEEKS } from "../src/lib/weeks";
import type { Stats } from "../src/types";

const languages = LANGUAGES.map((l) => l.id);

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2024, 5, 15, 13, 30));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  localStorage.clear();
});

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  );
}

/** Every text in a messages object, with the path it sits at. */
function leaves(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  return Object.entries(value as Record<string, unknown>).flatMap(
    ([key, child]) => leaves(child, path ? `${path}.${key}` : key),
  );
}

describe("detectLanguage", () => {
  it("maps browser languages to supported ones, using the first that is recognised", () => {
    expect(detectLanguage(["ja-JP"])).toBe("ja");
    expect(detectLanguage(["ja"])).toBe("ja");
    expect(detectLanguage(["zh-TW"])).toBe("zh-TW");
    expect(detectLanguage(["zh-Hant-HK"])).toBe("zh-TW");
    expect(detectLanguage(["en-US", "ja"])).toBe("en");
    expect(detectLanguage(["fr-FR", "ja"])).toBe("ja");
  });

  it("uses English for Simplified Chinese and for anything unsupported", () => {
    expect(detectLanguage(["zh-CN"])).toBe("en");
    expect(detectLanguage(["zh-Hans"])).toBe("en");
    expect(detectLanguage(["fr"])).toBe("en");
    expect(detectLanguage([])).toBe("en");
  });
});

describe("the saved language", () => {
  it("accepts only the supported codes", () => {
    for (const { id } of LANGUAGES) expect(isLanguage(id)).toBe(true);
    expect(isLanguage("jp")).toBe(false);
    expect(parseStoredLanguage("ja")).toBe("ja");
    expect(parseStoredLanguage("zh-TW")).toBe("zh-TW");
    expect(parseStoredLanguage("klingon")).toBeNull();
    expect(parseStoredLanguage(null)).toBeNull();
  });

  it("is saved under a key prefixed for this project", () => {
    expect(STORAGE_KEY).toBe("arcturus-language");
  });
});

describe("messages", () => {
  it("have the same texts in every language, none empty", () => {
    const paths = (language: Language) =>
      leaves(MESSAGES[language]).map(([path]) => path);
    for (const language of languages) {
      expect(paths(language), language).toEqual(paths("en"));
      for (const [path, text] of leaves(MESSAGES[language])) {
        expect(text.trim().length, `${language}.${path}`).toBeGreaterThan(0);
      }
    }
  });

  it("keep the 90 years and CharaChorder in the texts that mention them", () => {
    for (const language of languages) {
      expect(MESSAGES[language].stats.lifeElapsed, language).toContain("90");
      expect(MESSAGES[language].form.charaStart, language).toContain(
        "CharaChorder",
      );
    }
  });

  it("use Traditional Chinese, not Simplified, in zh-TW", () => {
    const text = JSON.stringify(MESSAGES["zh-TW"]);
    expect(text).not.toMatch(
      /[们这个数码键盘设时间错误输开关选择显统计页发语击贝买卖产权]/,
    );
  });
});

describe("the whole page", () => {
  it("starts in English in the test browser and offers all three languages", () => {
    renderApp();
    const select = screen.getByRole("combobox", {
      name: "Language",
    }) as HTMLSelectElement;
    expect(select.value).toBe("en");
    expect([...select.options].map((o) => o.textContent)).toEqual([
      "English",
      "繁體中文",
      "日本語",
    ]);
  });

  it("switches every text, remembers the choice and updates the document", () => {
    renderApp();
    for (const language of ["zh-TW", "ja"] as const) {
      fireEvent.change(screen.getByRole("combobox"), {
        target: { value: language },
      });
      const m = MESSAGES[language];
      expect(localStorage.getItem(STORAGE_KEY)).toBe(language);
      expect(document.documentElement.lang).toBe(language);
      expect(document.title).toBe(m.pageTitle);
      expect(document.querySelector(".app-subtitle")!.textContent).toBe(
        m.subtitle,
      );
      expect(screen.getByRole("link", { name: m.sourceOnGitHub })).toBeTruthy();
      expect(screen.getByRole("button", { name: m.form.submit })).toBeTruthy();
      expect(screen.getByLabelText(`${m.form.birthday}`)).toBeTruthy();
    }
  });

  it("keeps the page title and the description tags in step with the language", () => {
    document.head.insertAdjacentHTML(
      "beforeend",
      '<meta name="description" content="x"><meta property="og:title" content="x"><meta property="og:description" content="x">',
    );
    renderApp();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "ja" } });
    const content = (selector: string) =>
      document.querySelector(selector)!.getAttribute("content");
    expect(content('meta[name="description"]')).toBe(
      MESSAGES.ja.pageDescription,
    );
    expect(content('meta[property="og:title"]')).toBe(MESSAGES.ja.pageTitle);
    expect(content('meta[property="og:description"]')).toBe(
      MESSAGES.ja.pageDescription,
    );
    document.head
      .querySelectorAll(
        'meta[content="x"], meta[name="description"], meta[property^="og:"]',
      )
      .forEach((el) => el.remove());
  });

  it("shows the results and the form errors in the chosen language", () => {
    renderApp();
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "zh-TW" },
    });
    const m = MESSAGES["zh-TW"];
    fireEvent.click(screen.getByRole("button", { name: m.form.submit }));
    expect(
      [...document.querySelectorAll(".date-form-error")].map(
        (el) => el.textContent,
      ),
    ).toEqual([m.errors.birthdayRequired, m.errors.startRequired]);
    fireEvent.change(document.querySelector("#birthday")!, {
      target: { value: "2000-01-01" },
    });
    fireEvent.change(document.querySelector("#charaStart")!, {
      target: { value: "2010-01-01" },
    });
    fireEvent.click(screen.getByRole("button", { name: m.form.submit }));
    const labels = [...document.querySelectorAll(".stat-item dt")].map(
      (el) => el.textContent,
    );
    expect(labels).toEqual([
      m.stats.weeksLived,
      m.stats.lifeElapsed,
      m.stats.weeksWithChara,
      m.stats.shareWithChara,
    ]);
    expect(screen.getByRole("button", { name: m.print })).toBeTruthy();
    expect(screen.getByRole("button", { name: m.startOver })).toBeTruthy();
  });

  it("keeps the language when starting over", () => {
    renderApp();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "ja" } });
    fireEvent.change(document.querySelector("#birthday")!, {
      target: { value: "2000-01-01" },
    });
    fireEvent.change(document.querySelector("#charaStart")!, {
      target: { value: "2010-01-01" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: MESSAGES.ja.form.submit }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: MESSAGES.ja.startOver }),
    );
    expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe(
      "ja",
    );
    expect(
      screen.getByRole("button", { name: MESSAGES.ja.form.submit }),
    ).toBeTruthy();
  });

  it("hides the language select when printing", () => {
    renderApp();
    expect(screen.getByRole("combobox").classList.contains("no-print")).toBe(
      true,
    );
  });

  it("uses the language saved on an earlier visit", () => {
    localStorage.setItem(STORAGE_KEY, "zh-TW");
    renderApp();
    expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe(
      "zh-TW",
    );
    expect(document.title).toBe(MESSAGES["zh-TW"].pageTitle);
  });

  it("ignores a saved value that is not a supported language", () => {
    localStorage.setItem(STORAGE_KEY, "klingon");
    renderApp();
    expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe(
      "en",
    );
  });

  it('does not read the old code "jp" as a language (this project never saved it)', () => {
    localStorage.setItem(STORAGE_KEY, "jp");
    renderApp();
    expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe(
      "en",
    );
  });
});

describe("components on their own", () => {
  const stats: Stats = {
    weeksLived: 1234,
    totalWeeks: 4680,
    percentLifeElapsed: 26.36,
    weeksWithChara: 567,
    percentOfLifeWithChara: 45.95,
    weeksFullySwitched: 100,
    percentOfLifeFullySwitched: 8.1,
    percentOfCharaUseFullySwitched: 17.64,
  };

  it("are English without a provider", () => {
    render(<DateForm onSubmit={() => {}} />);
    expect(
      screen.getByRole("button", { name: MESSAGES.en.form.submit }),
    ).toBeTruthy();
  });

  it("show every stat tile and legend entry in each language", () => {
    for (const language of languages) {
      localStorage.setItem(STORAGE_KEY, language);
      const { container, unmount } = render(
        <LanguageProvider>
          <StatsPanel stats={stats} hasFullSwitch />
          <WeeksGrid
            weekStates={Array.from(
              { length: TOTAL_WEEKS },
              () => "future" as const,
            )}
          />
        </LanguageProvider>,
      );
      const m = MESSAGES[language];
      expect(
        [...container.querySelectorAll(".stat-item dt")].map(
          (el) => el.textContent,
        ),
      ).toEqual([
        m.stats.weeksLived,
        m.stats.lifeElapsed,
        m.stats.weeksWithChara,
        m.stats.shareWithChara,
        m.stats.weeksFullySwitched,
        m.stats.shareFullySwitched,
        m.stats.shareOfUseFullySwitched,
      ]);
      expect(
        [...container.querySelectorAll(".weeks-grid-legend li")].map((li) =>
          li.textContent!.trim(),
        ),
      ).toEqual([
        m.legend.preChara,
        m.legend.charaPartial,
        m.legend.charaFull,
        m.legend.future,
      ]);
      // The numbers read the same in all three languages: 1,234 and one decimal place.
      expect(container.querySelector(".stat-item dd")!.textContent).toBe(
        "1,234",
      );
      unmount();
    }
  });
});
