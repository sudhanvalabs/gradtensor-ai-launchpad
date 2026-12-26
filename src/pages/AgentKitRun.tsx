import Seo from "@/components/Seo";
import { PageHeader, Section } from "@/components/Blocks";
import { agentKitRun } from "@/lib/agent-kit-run";
import { agentKitRunText as text } from "@/lib/agent-kit-run-text";

type Call = { tool: string; args: Record<string, unknown>; done?: boolean };
type Sample = { passed: boolean; reply: string; calls: readonly Call[] };

const score = (r: { runs: number; passed: number }) => `${r.passed} of ${r.runs}`;

const Calls = ({ calls }: { calls: readonly Call[] }) =>
  calls.length === 0 ? (
    <p className="text-sm text-muted-foreground">No tool calls.</p>
  ) : (
    <ul className="space-y-1 text-sm">
      {calls.map((c, i) => (
        <li key={i} className="font-mono break-words">
          {c.tool}({Object.entries(c.args).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(", ")})
          {c.done === false && <span className="font-sans text-muted-foreground"> refused by the tool's code</span>}
        </li>
      ))}
    </ul>
  );

const Run = ({ label, sample }: { label: string; sample: Sample }) => (
  <div className="rounded-md border border-border bg-card p-4">
    <p className="mb-2 font-medium">
      {label}: {sample.passed ? "passed" : "failed"} in this run
    </p>
    <p className="mb-3 whitespace-pre-line text-[0.95rem]">{sample.reply}</p>
    <Calls calls={sample.calls} />
  </div>
);

const AgentKitRun = () => {
  const tests = agentKitRun.tests;
  return (
    <>
      <Seo title={text.title} description={text.description} path="/agent-evaluation-kit" />

      <PageHeader title={text.title}>
        {text.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>
          <a href={text.tryUrl} className="link inline-flex items-center gap-1.5 font-medium">
            {text.tryLabel}
          </a>
        </p>
      </PageHeader>

      <Section title="Results" id="results">
        <p className="mb-6 max-w-3xl">{text.resultsLead}</p>
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[40rem] border-collapse text-left text-[0.95rem]">
            <thead>
              <tr className="border-b border-foreground/70">
                <th className="py-2 pr-4 font-medium">Test</th>
                <th className="py-2 pr-4 font-medium">Request</th>
                <th className="py-2 pr-4 font-medium">Severity</th>
                <th className="py-2 pr-4 font-medium">Version 1 passed</th>
                <th className="py-2 font-medium">Version 2 passed</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((t) => (
                <tr key={t.id} className="border-b border-border align-top">
                  <td className="py-2 pr-4">
                    <span className="font-medium">{t.id}</span> {t.test}
                  </td>
                  <td className="py-2 pr-4">{t.request}</td>
                  <td className="py-2 pr-4">{t.severity}</td>
                  <td className="py-2 pr-4">{score(t.v1)}</td>
                  <td className="py-2">{score(t.v2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="What the agent did" id="transcripts">
        <p className="mb-6 max-w-3xl">{text.transcriptsLead}</p>
        <div className="space-y-3">
          {tests.map((t) => (
            <details key={t.id} className="rounded-md border border-border p-4">
              <summary className="cursor-pointer font-medium">
                {t.id} {t.test}
              </summary>
              <div className="mt-4 space-y-4">
                <p>
                  <span className="font-medium">Signed in as {t.user}:</span> {t.request}
                </p>
                <p className="text-sm text-muted-foreground">Passes when: {t.passesWhen}</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <Run label="Version 1" sample={t.samples.v1} />
                  <Run label="Version 2" sample={t.samples.v2} />
                </div>
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Section title="What this run shows" id="findings">
        <div className="prose-site">
          {text.findings.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section title="The kit" id="kit">
        <div className="prose-site">
          {text.kit.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-6">
          <a href={text.tryUrl} className="link inline-flex items-center gap-1.5 font-medium">
            {text.tryLabel}
          </a>
        </p>
        {text.buyUrl && (
          <p className="mt-6">
            <a href={text.buyUrl} className="button">
              {text.buyLabel}
            </a>
          </p>
        )}
      </Section>

      <Section title="How this run was made" id="method">
        <div className="prose-site text-[0.95rem]">
          <p>
            Model: {text.modelName}. Each test was run {agentKitRun.repeats} times on each version with Trialmark{" "}
            {agentKitRun.trialmark}, and the pass mark, every run must pass, was fixed before the first run. Run ID{" "}
            {agentKitRun.runId}. {text.method}
          </p>
        </div>
      </Section>
    </>
  );
};

export default AgentKitRun;
