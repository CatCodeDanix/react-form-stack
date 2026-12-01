import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FolderKanban, Tags, UserRoundPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DirectionProvider } from "@/components/ui/direction";
import { ProjectForm } from "@/features/projects";
import { TagForm } from "@/features/tags";
import { TeamInviteForm } from "@/features/team-invites";

const forms = [
  { id: "tags", label: "برچسب", Icon: Tags, Form: TagForm },
  { id: "projects", label: "پروژه", Icon: FolderKanban, Form: ProjectForm },
  { id: "team-invites", label: "دعوت اعضا", Icon: UserRoundPlus, Form: TeamInviteForm },
] as const;

export default function App() {
  const [client] = useState(() => new QueryClient());
  const [selected, setSelected] = useState<(typeof forms)[number]>(forms[0]);
  const { Form } = selected;

  return (
    <DirectionProvider direction="rtl">
      <QueryClientProvider client={client}>
        <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
          <h1 className="mb-5 text-3xl font-bold tracking-tight text-primary">
            <bdi dir="ltr">form-stack</bdi>
          </h1>
          <nav
            aria-label="انتخاب فرم"
            className="mb-5 grid grid-cols-3 gap-2 rounded-xl border bg-card p-2"
          >
            {forms.map((entry) => (
              <Button
                key={entry.id}
                type="button"
                variant={entry.id === selected.id ? "default" : "ghost"}
                aria-pressed={entry.id === selected.id}
                onClick={() => setSelected(entry)}
              >
                <entry.Icon aria-hidden="true" />
                {entry.label}
              </Button>
            ))}
          </nav>
          <Form />
        </main>
      </QueryClientProvider>
    </DirectionProvider>
  );
}
