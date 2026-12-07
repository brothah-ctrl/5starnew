import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, CircleHelp, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";

const CHECKLIST_KEY = "5star-owner-setup-checklist-v1";

const steps = [
    {
        id: "supabase",
        number: "01",
        title: "Prepare Supabase login",
        summary: "Create the project and collect the safe frontend connection details.",
        time: "About 10 minutes",
        tasks: [
            "Create or open the 5 Star project in Supabase.",
            "In Authentication, enable the sign-in method the site will use (email/password is the simplest starting point).",
            "Add the live website URL and local development URL to Authentication → URL Configuration.",
            "Copy the Project URL and publishable/anon key into the deployment environment when the app integration is ready.",
        ],
        links: [{ label: "Open Supabase dashboard", href: "https://supabase.com/dashboard" }, { label: "Supabase Auth guide", href: "https://supabase.com/docs/guides/auth" }],
        note: "The publishable/anon key is intended for browser apps. Never put a service_role or secret key in frontend code, GitHub, screenshots, or chat. Admin access must still be checked by the backend.",
    },
    {
        id: "server",
        number: "02",
        title: "Set up the private server configuration",
        summary: "Keep passwords, OAuth secrets, and platform tokens in the backend host's secret manager.",
        time: "About 5 minutes",
        tasks: [
            "Open the hosting provider's environment-variable or secrets settings for the backend service.",
            "Add the Supabase server-side configuration values only after the backend integration is deployed.",
            "Save and redeploy/restart the backend so it reads the new settings.",
            "Keep a private note of which account owns the Supabase project and hosting service.",
        ],
        links: [],
        note: "Do not add real credentials to a .env file committed to Git. If your host does not offer a secrets page, pause and ask your developer to help; do not paste secrets into a public issue.",
    },
    {
        id: "meta",
        number: "03",
        title: "Prepare Instagram publishing",
        summary: "Connect an eligible Instagram professional account through Meta's authorization flow.",
        time: "Allow time for Meta setup and permissions",
        tasks: [
            "Confirm the Instagram account is a Professional account and is correctly linked to its Meta business assets.",
            "Create or open the Meta developer app and configure the required Instagram publishing product and redirect URL supplied by the deployed app.",
            "Request only the permissions the app actually needs and complete any Meta review or business verification it requires.",
            "Use the app's Connect Instagram button when it is available; never send access tokens to the developer in chat.",
        ],
        links: [{ label: "Meta for Developers", href: "https://developers.facebook.com/" }, { label: "Instagram Platform docs", href: "https://developers.facebook.com/docs/instagram-platform/" }],
        note: "A developer app and credentials alone do not guarantee publishing access. Account type, linked assets, granted permissions, and Meta review requirements can affect availability.",
    },
    {
        id: "tiktok",
        number: "04",
        title: "Prepare TikTok publishing",
        summary: "Authorize the TikTok account using the platform's official consent flow.",
        time: "Allow time for app review and permissions",
        tasks: [
            "Create or open the TikTok developer app owned by the business.",
            "Configure the deployed app's redirect/callback URL and request the required Content Posting permissions.",
            "Complete any TikTok app review or account verification steps that apply.",
            "Use the app's Connect TikTok button when available and approve access on TikTok itself.",
        ],
        links: [{ label: "TikTok for Developers", href: "https://developers.tiktok.com/" }, { label: "Content Posting API docs", href: "https://developers.tiktok.com/doc/content-posting-api-get-started/" }],
        note: "Posting features and account limits depend on TikTok approval and current platform rules. The app should show a clear disconnected state until authorization succeeds.",
    },
    {
        id: "publish",
        number: "05",
        title: "Review a post before publishing",
        summary: "The safe default is owner approval—not automatic posting of every upload.",
        time: "A few minutes per project",
        tasks: [
            "Upload a project photo and add a short project title, location, and optional caption.",
            "Preview the Latest Work image and the social post before sending it anywhere.",
            "Choose Instagram, TikTok, or both, then approve the post explicitly.",
            "Check the result in the publishing activity list; if a platform is disconnected, save as a draft and finish setup later.",
        ],
        links: [],
        note: "Uploading a photo to the website should not silently publish it to social accounts. Publishing must be an explicit, reviewable action with a visible result and retry guidance.",
    },
];

function loadChecklist() {
    try {
        return JSON.parse(window.localStorage.getItem(CHECKLIST_KEY) || "{}");
    } catch {
        return {};
    }
}

export default function OwnerSetupPage() {
    const [checked, setChecked] = useState(loadChecklist);
    const [openStep, setOpenStep] = useState("supabase");
    const totalTasks = steps.reduce((total, step) => total + step.tasks.length, 0);
    const completedTasks = useMemo(() => Object.values(checked).filter(Boolean).length, [checked]);
    const percent = Math.round((completedTasks / totalTasks) * 100);

    const toggleTask = (id) => {
        setChecked((previous) => {
            const next = { ...previous, [id]: !previous[id] };
            window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
            return next;
        });
    };

    return (
        <main className="min-h-screen bg-[#F7F7F5] px-5 py-10 text-[#16233F] sm:px-8 lg:py-16" data-testid="owner-setup-page">
            <div className="mx-auto max-w-4xl">
                <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-[#55606E] transition-colors hover:text-[#16233F]">
                    <ArrowLeft className="h-4 w-4" /> Back to owner panel
                </Link>

                <header className="mt-8 rounded-[2rem] border border-[#DEE2E8] bg-white/70 p-7 shadow-sm sm:p-10">
                    <div className="flex items-start gap-4">
                        <div className="rounded-2xl bg-[#16233F] p-3 text-[#F7F7F5]"><Sparkles className="h-6 w-6" /></div>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8912A]">Owner setup guide</p>
                            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">We’ll walk you through it.</h1>
                            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#55606E]">
                                Follow one step at a time. You can leave and come back—the checklist stays saved in this browser. You do not need to finish social setup before managing the website gallery.
                            </p>
                        </div>
                    </div>
                    <div className="mt-8" aria-live="polite">
                        <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">Setup checklist</span>
                            <span className="text-[#55606E]">{completedTasks} of {totalTasks} complete</span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#DEE2E8]" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Setup checklist progress">
                            <div className="h-full rounded-full bg-[#B8912A] transition-all" style={{ width: `${percent}%` }} />
                        </div>
                    </div>
                </header>

                <section className="mt-6 flex gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-5 text-sm leading-6 text-sky-950" aria-label="Important setup status">
                    <CircleHelp className="mt-0.5 h-5 w-5 shrink-0" />
                    <p><strong>This is a preparation guide, not a live connection screen.</strong> Supabase sign-in and social publishing need to be implemented and deployed before their connect buttons can work. No passwords or platform secrets belong in this checklist.</p>
                </section>

                <section className="mt-6 space-y-4" aria-label="Setup steps">
                    {steps.map((step) => {
                        const expanded = openStep === step.id;
                        const done = step.tasks.filter((_, index) => checked[`${step.id}-${index}`]).length;
                        return (
                            <article key={step.id} className="overflow-hidden rounded-[1.5rem] border border-[#DEE2E8] bg-white/70 shadow-sm">
                                <button
                                    type="button"
                                    onClick={() => setOpenStep(expanded ? "" : step.id)}
                                    className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                                    aria-expanded={expanded}
                                >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#16233F] font-semibold text-[#F7F7F5]">{step.number}</span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-serif text-xl font-medium">{step.title}</span>
                                        <span className="mt-1 block text-sm leading-5 text-[#55606E]">{step.summary}</span>
                                    </span>
                                    <span className="hidden text-xs text-[#55606E] sm:block">{done}/{step.tasks.length}</span>
                                    <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`} />
                                </button>
                                {expanded && (
                                    <div className="border-t border-[#DEE2E8] px-5 pb-6 pt-5 sm:px-6">
                                        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#B8912A]">{step.time}</p>
                                        <ul className="space-y-3">
                                            {step.tasks.map((task, index) => {
                                                const id = `${step.id}-${index}`;
                                                return (
                                                    <li key={id}>
                                                        <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 transition-colors hover:bg-[#F7F7F5]">
                                                            <input type="checkbox" checked={Boolean(checked[id])} onChange={() => toggleTask(id)} className="mt-1 h-4 w-4 accent-[#16233F]" />
                                                            <span className={`text-sm leading-6 ${checked[id] ? "text-[#55606E] line-through" : "text-[#16233F]"}`}>{task}</span>
                                                            {checked[id] && <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />}
                                                        </label>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                        {step.links.length > 0 && (
                                            <div className="mt-5 flex flex-wrap gap-3">
                                                {step.links.map((link) => (
                                                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#DEE2E8] px-4 py-2 text-sm font-medium transition-colors hover:border-[#B8912A] hover:text-[#8A6818]">
                                                        {link.label} <ExternalLink className="h-3.5 w-3.5" />
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                        <div className="mt-5 flex gap-3 rounded-xl bg-[#F7F7F5] p-4 text-sm leading-6 text-[#55606E]">
                                            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#B8912A]" />
                                            <p>{step.note}</p>
                                        </div>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </section>

                <footer className="mt-8 rounded-2xl border border-[#DEE2E8] bg-white/70 p-6 text-sm leading-6 text-[#55606E]">
                    <h2 className="font-serif text-xl font-medium text-[#16233F]">Still stuck?</h2>
                    <p className="mt-2">Stop at the step that is unclear. Note the step number and the exact message on screen, then ask your site developer for help. Never share passwords, one-time codes, access tokens, or secret keys.</p>
                    <Link to="/admin" className="mt-4 inline-flex items-center justify-center rounded-full bg-[#16233F] px-5 py-3 font-medium text-[#F7F7F5] transition-colors hover:bg-[#25375f]">Return to owner panel</Link>
                </footer>
            </div>
        </main>
    );
}
