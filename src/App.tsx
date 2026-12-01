import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FolderKanban, Tags, UserRoundPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocaleProvider } from "@/lib/i18n/locale-provider";
import { directionFor, toLocale, translator } from "@/lib/i18n/messages";
import { ProjectForm } from "@/features/projects";
import { TagForm } from "@/features/tags";
import { TeamInviteForm } from "@/features/team-invites";

const forms = [
  { id: "tags", Icon: Tags, Form: TagForm },
  { id: "projects", Icon: FolderKanban, Form: ProjectForm },
  { id: "invites", Icon: UserRoundPlus, Form: TeamInviteForm },
] as const;

const localeStorageKey = "react-form-stack:locale";

function preferredLocale() {
  try {
    return toLocale(localStorage.getItem(localeStorageKey));
  } catch {
    return "en";
  }
}

export default function App() {
  const [client] = useState(() => new QueryClient());
  const [selected, setSelected] = useState<(typeof forms)[number]>(forms[0]);
  const [locale, setLocale] = useState(preferredLocale);
  const t = translator(locale);
  const nextLocale = locale === "en" ? "fa" : "en";
  const { Form } = selected;

  function switchLanguage() {
    setLocale(nextLocale);
    try {
      localStorage.setItem(localeStorageKey, nextLocale);
    } catch {
      // The switch still works when storage is unavailable.
    }
  }

  return (
    <LocaleProvider locale={locale}>
      <QueryClientProvider client={client}>
        <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
          <header className="mb-5 flex items-center justify-between gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-primary">
              <bdi lang="en" dir="ltr">
                react-form-stack
              </bdi>
            </h1>
            <Button type="button" variant="outline" onClick={switchLanguage}>
              <span lang={nextLocale} dir={directionFor(nextLocale)}>
                {nextLocale === "fa" ? "فارسی" : "English"}
              </span>
            </Button>
          </header>
          <nav
            aria-label={t("chooseForm")}
            className="mb-5 grid grid-cols-3 gap-2 rounded-xl border bg-card p-2"
          >
            {forms.map((entry) => (
              <Button
                key={entry.id}
                type="button"
                variant={entry.id === selected.id ? "default" : "ghost"}
                aria-pressed={entry.id === selected.id}
                onClick={() => setSelected(entry)}
                className="min-w-0 whitespace-normal"
              >
                <entry.Icon aria-hidden="true" className="hidden sm:block" />
                {t(entry.id)}
              </Button>
            ))}
          </nav>
          <Form />
        </main>
      </QueryClientProvider>
    </LocaleProvider>
  );
}
