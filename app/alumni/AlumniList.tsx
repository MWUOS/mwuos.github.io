import L from "@/components/L";
import MemberName from "@/components/MemberName";
import { DEGREE_LABEL, DEGREES, type Degree, type Member } from "@/lib/content";

type Group = { key: Degree | "other"; label: { en: string; ko: string }; members: Member[] };

/** "2022-08" → "2022.08". 졸업 시기를 모르면 빈칸이다. */
function graduated(left: string | null): string {
  return left ? left.replace("-", ".") : "";
}

/**
 * 졸업 연도별로 묶는다. 받은 순서(최근 졸업 순)를 그대로 따르므로 연도도 최근 것부터 나온다.
 * 졸업 시기를 모르는 사람은 빈 연도("")로 모여 맨 뒤에 온다.
 */
function byYear(members: Member[]): [string, Member[]][] {
  const years = new Map<string, Member[]>();
  for (const member of members) {
    const year = member.left?.slice(0, 4) ?? "";
    years.set(year, [...(years.get(year) ?? []), member]);
  }
  return [...years].sort(([a], [b]) => (a === "" ? 1 : b === "" ? -1 : b.localeCompare(a)));
}

/** 박사 졸업·수료 — 사람 수가 적어 카드 한 장씩 크게. 졸업 연월(알 때만) · 이름 · 진로. */
function DoctorCards({ members }: { members: Member[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((member) => (
        // 카드 크기를 모두 같게: 연월 줄은 모를 때도 "—"로 자리를 지키고, 진로 줄 높이(min-h)도 늘 잡아 둔다
        <li key={member.id} className="min-h-[7.5rem] rounded-md border border-line bg-surface p-5">
          <p className="mb-2 text-sm font-semibold text-accent tabular-nums">
            {member.left ? graduated(member.left) : "—"}
          </p>
          <p className="text-lg font-semibold leading-snug">
            <MemberName member={member} />
          </p>
          {member.title ? (
            <p className="mt-1 text-sm text-ink-muted">
              <L {...member.title} />
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * 석사 등 인원이 많은 묶음 — 세로선 타임라인. 연도마다 점을 찍고 그해 졸업생 이름표를 옆에 늘어놓는다.
 * 진로가 있으면 이름표 안에 함께 적는다.
 */
function YearTimeline({ members }: { members: Member[] }) {
  return (
    <ol className="relative ml-1 border-l border-line">
      {byYear(members).map(([year, people]) => (
        <li
          key={year || "unknown"}
          className="relative grid gap-2 pb-6 pl-6 last:pb-0 sm:grid-cols-[4.5rem_1fr] sm:gap-4"
        >
          <span
            aria-hidden="true"
            className="absolute top-[12.5px] -left-[5px] size-[9px] rounded-full border-2 border-canvas bg-accent"
          />
          <p className="text-sm font-semibold leading-[2.125rem] text-accent tabular-nums">
            {year || <L en="Unknown" ko="미상" />}
          </p>
          {/* 이름표는 모두 같은 너비의 칸에 넣는다. 제 글자 폭을 따르면 숨은 영문 이름 길이 때문에
              한국어 화면에서도 이름표 크기가 들쭉날쭉해진다. 10rem은 가장 긴 영문 이름이 한 줄에 들어가는 폭이다.
              진로가 적힌 사람은 두 줄이 되므로 두 칸을 차지하는 카드 모양으로 바꾼다. */}
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,10rem)]">
            {people.map((member) => (
              <li
                key={member.id}
                className={`border border-line bg-surface px-1 py-1 text-center sm:px-3 text-sm leading-6 font-medium ${
                  member.title ? "col-span-2 rounded-md" : "rounded-full"
                }`}
              >
                <MemberName member={member} center />
                {member.title ? (
                  <p className="font-normal text-ink-muted">
                    <L {...member.title} fit="center" />
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/**
 * 졸업생 페이지 본문. 맨 위에 학위별 인원을 보이고, 그 아래 최종 학위(박사 → 석사)별로 나눈다.
 * 박사 졸업·수료는 카드, 석사는 연도 타임라인이다. 학위를 적지 않은 졸업생은 맨 아래 "기타"로 모은다.
 */
export default function AlumniList({ alumni }: { alumni: Member[] }) {
  if (alumni.length === 0) {
    return (
      <p className="text-ink-muted">
        <L en="No alumni are listed yet." ko="등록된 졸업생이 아직 없습니다." />
      </p>
    );
  }

  const groups: Group[] = [
    ...DEGREES.map((degree) => ({
      key: degree,
      label: DEGREE_LABEL[degree],
      members: alumni.filter((m) => m.degree === degree),
    })),
    {
      key: "other" as const,
      label: { en: "Other Alumni", ko: "기타 졸업생" },
      members: alumni.filter((m) => m.degree === null),
    },
  ].filter((group) => group.members.length > 0);

  return (
    <div className="space-y-14">
      {/* 학위별 인원 */}
      <dl className="flex flex-wrap gap-x-12 gap-y-4">
        {groups.map((group) => (
          <div key={group.key}>
            <dt className="text-sm text-ink-muted">
              {/* 영문 제목이 훨씬 길어서, 겹쳐 두면 한국어 화면에서 칸 사이가 들쭉날쭉해진다 */}
              <L {...group.label} fit="inline" />
            </dt>
            <dd className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
              {group.members.length}
              <span className="ml-1 hidden text-base font-normal text-ink-muted ko:inline">명</span>
            </dd>
          </div>
        ))}
      </dl>

      {groups.map((group) => (
        <section key={group.key} aria-labelledby={`alumni-${group.key}`}>
          <h2
            id={`alumni-${group.key}`}
            className="mb-6 border-b border-line pb-3 text-lg font-semibold tracking-tight sm:text-xl"
          >
            <L {...group.label} />
          </h2>

          {group.key === "phd" || group.key === "phd-coursework" ? (
            <DoctorCards members={group.members} />
          ) : (
            <YearTimeline members={group.members} />
          )}
        </section>
      ))}
    </div>
  );
}
