import { Suspense } from "react";
import { InvitationExperience } from "@/components/InvitationExperience";
import {
  DEFAULT_INVITATION,
  InvitationData,
  REQUIRED_WA_DISPLAY,
} from "@/lib/date-options";

function pickSingleParam(
  value: string | string[] | undefined,
  fallback: string,
  maxLength: number
): string {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLength);
}

async function InvitationFromSearchParams({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  const resolved = await searchParams;
  const initialData: InvitationData = {
    to: pickSingleParam(resolved.to, DEFAULT_INVITATION.to, 32),
    from: pickSingleParam(resolved.from, DEFAULT_INVITATION.from, 32),
    note: pickSingleParam(resolved.note, DEFAULT_INVITATION.note, 180),
    wa: REQUIRED_WA_DISPLAY,
  };

  return <InvitationExperience initialData={initialData} />;
}

export default function HomePage(props: PageProps<"/">) {
  return (
    <Suspense
      fallback={<InvitationExperience initialData={DEFAULT_INVITATION} />}
    >
      <InvitationFromSearchParams searchParams={props.searchParams} />
    </Suspense>
  );
}
