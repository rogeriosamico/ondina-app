import { useState } from "react";
import { usePostHog } from "@posthog/react";
import { Switch } from "@/components/ui/switch";
import { isRecordingAllowed, setRecordingAllowed } from "@/lib/recording";

export default function RecordingToggle() {
  const posthog = usePostHog();
  const [allowed, setAllowed] = useState(isRecordingAllowed);

  const change = (value) => {
    setRecordingAllowed(value, posthog);
    setAllowed(value);
  };

  return (
    <label className="flex min-h-[var(--touch-target)] cursor-pointer items-center justify-between gap-[var(--spacing-md)] rounded-[var(--radius-minimal)] border border-[var(--border-primary)] p-[var(--spacing-md)]">
      <span className="text-token-body-bold">Gravar minha tela neste aparelho</span>
      <Switch checked={allowed} onCheckedChange={change} />
    </label>
  );
}
