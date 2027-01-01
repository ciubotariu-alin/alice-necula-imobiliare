import type { NextRequest } from "next/server";
import { ImportError } from "./importListing";

// Citire și salvare în GitHub, cu contul celui conectat în /admin (ca Sveltia CMS).
// Repo-ul și ramura sunt aceleași ca în public/admin/index.html.
const OWNER = "ciubotariu-alin";
const REPO = "alice-necula-imobiliare";
const BRANCH = "main";

async function github(token: string, path: string, body?: unknown) {
  let res: Response;
  try {
    res = await fetch(`https://api.github.com${path}`, {
      method: body ? "POST" : "GET",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "User-Agent": "site-admin" },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    throw new ImportError("GitHub nu răspunde acum. Încearcă din nou.", 502);
  }
  if (res.status === 401) throw new ImportError("Conectarea a expirat. Ieși din cont și conectează-te din nou.", 401);
  return res;
}

/** Întoarce tokenul, după ce verifică la GitHub că persoana are drept de scriere pe acest site. */
export async function requireEditor(req: NextRequest) {
  const token = req.headers.get("authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if (!token) throw new ImportError("Conectează-te întâi în panoul de administrare.", 401);
  const res = await github(token, `/repos/${OWNER}/${REPO}`);
  const repo = res.ok ? await res.json() : null;
  if (!repo?.permissions?.push) throw new ImportError("Contul tău nu are drept de editare pe acest site.", 403);
  return token;
}

async function graphql(token: string, query: string, variables: unknown) {
  const res = await github(token, "/graphql", { query, variables });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.data || json.errors) {
    console.error("GitHub GraphQL", res.status, json?.errors);
    throw new ImportError("Nu am putut salva în GitHub. Încearcă din nou.", 502);
  }
  return json.data;
}

/** Starea actuală a ramurii și conținutul fișierelor cerute. */
export async function readFiles<K extends string>(token: string, files: Record<K, string>) {
  const names = Object.keys(files) as K[];
  const data = await graphql(
    token,
    `query($owner: String!, $repo: String!, $branch: String!, ${names.map((n) => `$${n}: String!`).join(", ")}) {
      repository(owner: $owner, name: $repo) {
        ref(qualifiedName: $branch) { target { oid } }
        ${names.map((n) => `${n}: object(expression: $${n}) { ... on Blob { text } }`).join("\n")}
      }
    }`,
    {
      owner: OWNER,
      repo: REPO,
      branch: `refs/heads/${BRANCH}`,
      ...Object.fromEntries(names.map((n) => [n, `${BRANCH}:${files[n]}`])),
    },
  );
  const repo = data.repository;
  const text = (name: K): string => {
    if (typeof repo?.[name]?.text !== "string") throw new ImportError(`Nu am putut citi ${files[name]}.`, 502);
    return repo[name].text;
  };
  return { head: repo.ref.target.oid as string, text };
}

/** Un singur commit cu toate fișierele. Eșuează dacă între timp s-a salvat altceva (head diferit). */
export async function commitFiles(token: string, head: string, headline: string, files: { path: string; data: Buffer }[]) {
  await graphql(
    token,
    `mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { oid } } }`,
    {
      input: {
        branch: { repositoryNameWithOwner: `${OWNER}/${REPO}`, branchName: BRANCH },
        message: { headline },
        expectedHeadOid: head,
        fileChanges: { additions: files.map((f) => ({ path: f.path, contents: f.data.toString("base64") })) },
      },
    },
  );
}
