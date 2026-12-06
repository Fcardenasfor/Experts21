// POST /api/team/plan  { question, history?: [{role, content}, ...] }
// Step 1 of "Ask the whole team": the orchestrator (Max) picks the experts and writes each one's brief.
// Returns JSON: { framing, experts: [{ agent, question }] }. The browser then runs the experts in
// parallel through /api/chat and sends their answers to /api/team/synthesize.
import { AGENTS, handle, readBody, getAgent, cleanText, cleanMessages, requestFor, getClient, json, effortFor, HttpError } from "../lib/claude.mjs";

const MAX_EXPERTS = 5;

export default (req) =>
  handle(req, async () => {
    const body = await readBody(req);
    const question = cleanText(body.question, "question");
    const history = Array.isArray(body.history) && body.history.length
      ? cleanMessages([...body.history, { role: "user", content: question }]).slice(0, -1)
      : [];
    const orchestrator = getAgent("orchestrator");
    const routable = Object.values(AGENTS).filter((a) => a.routable);

    const roster = routable.map((a) => `- ${a.name} (${a.firstName}, ${a.title}): ${a.description}`).join("\n");
    const earlier = history.length
      ? "Earlier in this conversation (for context only):\n" +
        history.map((m) => `<${m.role}>\n${m.content.slice(0, 4000)}\n</${m.role}>`).join("\n") + "\n\n"
      : "";
    const prompt =
      `${earlier}New question from the consultant:\n<question>\n${question}\n</question>\n\n` +
      "This is step 1 of your process, run by the web app: frame the question and pick the experts. " +
      `The app will run the experts you pick in parallel and then ask you to merge their answers. Pick the smallest set that covers the question: 1 to ${MAX_EXPERTS} experts, each with a distinct sub-question. ` +
      "Each expert sees only its brief, so make every brief stand alone: include the overall question, that expert's specific sub-question, the facts and assumptions to use, and what to return. " +
      "If an expert's work depends on another's, give it the assumption to use instead.\n\n" +
      `Experts available (use these exact names):\n${roster}`;

    const params = requestFor(orchestrator, [{ role: "user", content: prompt }], { effort: effortFor("plan"), maxTokens: 6000 });
    params.output_config.format = {
      type: "json_schema",
      schema: {
        type: "object",
        additionalProperties: false,
        required: ["framing", "experts"],
        properties: {
          framing: { type: "string", description: "One or two sentences: the question restated and what a good answer looks like." },
          experts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["agent", "question"],
              properties: {
                agent: { type: "string", enum: routable.map((a) => a.name) },
                question: { type: "string", description: "The stand-alone brief for this expert." },
              },
            },
          },
        },
      },
    };

    const response = await getClient().beta.messages.create(params);
    if (response.stop_reason === "refusal") throw new HttpError(422, "The orchestrator declined this question.");
    const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    let plan;
    try {
      plan = JSON.parse(text);
    } catch {
      throw new HttpError(502, "The orchestrator returned a plan the app could not read. Try again.");
    }
    const seen = new Set();
    const experts = (plan.experts ?? [])
      .filter((e) => Object.hasOwn(AGENTS, e.agent) && AGENTS[e.agent].routable && !seen.has(e.agent) && seen.add(e.agent))
      .slice(0, MAX_EXPERTS)
      .map((e) => ({ agent: e.agent, question: String(e.question).slice(0, 20_000) }));
    if (experts.length === 0) throw new HttpError(502, "The orchestrator did not pick any experts. Try rephrasing the question.");
    return json(200, { framing: String(plan.framing ?? ""), experts, model: response.model });
  });

export const config = { path: "/api/team/plan" };
