// React and Next.js, as used in your own apps. Not a certification.
// The snippets are short versions of patterns from your Next.js (App Router)
// sites and your Vite apps, so you can recognize them in your code.

const REACT = 'https://react.dev'
const NEXT = 'https://nextjs.org/docs/app'

const react = (title, path) => ({ title: `React docs: ${title}`, url: `${REACT}/${path}` })
const next = (title, path) => ({ title: `Next.js docs: ${title}`, url: `${NEXT}/${path}` })

const BASICS = 'Components, props and JSX'
const STATE = 'State and hooks'
const NEXTJS = 'Next.js App Router'
const SERVER = 'Server code, forms and security'

const questions = [
  // ── Components, props and JSX ───────────────────────────────────────────
  {
    id: 1,
    category: BASICS,
    objective: 'What a component is',
    question: 'Almost every file in your apps exports something like this. What is Header?',
    code: `export default function Header() {
  return (
    <header>
      <a href="/">Home</a>
    </header>
  )
}`,
    choices: [
      'An HTML file that the browser loads directly',
      'A JavaScript function that returns a description of the UI',
      'A CSS class',
      'A database table',
    ],
    answer: 1,
    explanation:
      'A component is a JavaScript function whose name starts with a capital letter and returns JSX. JSX looks like HTML, but it is turned into JavaScript that describes what to show. Other components use it as <Header />.',
    docs: react('Your first component', 'learn/your-first-component'),
  },
  {
    id: 2,
    category: BASICS,
    objective: 'Props',
    question: 'What does this render?',
    code: `function Price({ amount, currency = "USD" }) {
  return <span>{amount} {currency}</span>
}

<Price amount={25} />`,
    choices: ['<span>25 USD</span>', '<span>{amount} {currency}</span>', '<span>25 undefined</span>', 'An error, because currency is missing'],
    codeChoices: true,
    answer: 0,
    explanation:
      'Props are the inputs to a component, passed like HTML attributes. { amount, currency = "USD" } unpacks them and gives currency a default value. Curly braces in JSX insert a JavaScript value.',
    docs: react('Passing props to a component', 'learn/passing-props-to-a-component'),
  },
  {
    id: 3,
    category: BASICS,
    objective: 'className and inline expressions',
    question: 'Your apps style elements with Tailwind like this. Why is it className and not class?',
    code: `<a className="font-semibold hover:text-green-200" href={\`tel:\${PHONE}\`}>
  {PHONE}
</a>`,
    choices: [
      'class only works in Vite apps',
      'className is a Tailwind feature',
      'JSX is JavaScript, where class is a reserved word',
      'className makes the styles load faster',
    ],
    answer: 2,
    explanation:
      'JSX uses the DOM property names, and class is a reserved word in JavaScript, so React uses className. The href in braces is a JavaScript template string, so tel: and the phone number are joined.',
    docs: react('Writing markup with JSX', 'learn/writing-markup-with-jsx'),
  },
  {
    id: 4,
    category: BASICS,
    objective: 'Rendering lists with keys',
    question: 'Your apps use .map() to render lists hundreds of times. Which key is best here?',
    code: `{posts.map((post, index) => (
  <PostCard key={???} post={post} />
))}`,
    choices: ['index', 'Math.random()', 'post.id', 'No key is needed'],
    codeChoices: true,
    answer: 2,
    explanation:
      'A key tells React which item is which between renders. A stable ID from your data keeps each item matched to its own state when the list is sorted, filtered or added to. Index keys break when the order changes, and random keys change every render.',
    docs: react('Rendering lists', 'learn/rendering-lists'),
  },
  {
    id: 5,
    category: BASICS,
    objective: 'Conditional rendering',
    question: 'count is 0. What appears on screen?',
    code: `{count && <p>You have {count} new reports</p>}`,
    choices: ['Nothing', 'The number 0', '"You have 0 new reports"', 'false'],
    answer: 1,
    explanation:
      '&& returns the left side when it is falsy, and React renders the number 0. Write count > 0 && ... so the left side is a real true or false. Booleans, null and undefined render nothing.',
    docs: react('Conditional rendering', 'learn/conditional-rendering'),
  },
  {
    id: 6,
    category: BASICS,
    objective: 'Passing functions as props',
    question: 'What is wrong with this button?',
    code: `<button onClick={deletePost(post.id)}>Delete</button>`,
    choices: [
      'It deletes the post during every render, not on click',
      'onClick must be written onclick',
      'Buttons cannot have click handlers in React',
      'Nothing, it works as intended',
    ],
    answer: 0,
    explanation:
      'The braces call deletePost right away while rendering and pass its result to onClick. Pass a function instead: onClick={() => deletePost(post.id)}.',
    docs: react('Responding to events', 'learn/responding-to-events'),
  },

  // ── State and hooks ─────────────────────────────────────────────────────
  {
    id: 7,
    category: STATE,
    objective: 'useState',
    question: 'Your Header uses this to open the phone menu. What happens when setMenuOpen(true) runs?',
    code: `const [menuOpen, setMenuOpen] = useState(false)`,
    choices: [
      'menuOpen changes immediately, but the screen does not update',
      'The page reloads',
      'React stores the new value and renders the component again with it',
      'Every component in the app renders again',
    ],
    answer: 2,
    explanation:
      'useState gives you the current value and a setter. Calling the setter schedules a new render of this component (and its children), and in that render menuOpen is true. A plain variable would not survive between renders.',
    docs: react('useState', 'reference/react/useState'),
  },
  {
    id: 8,
    category: STATE,
    objective: 'State updates are queued',
    question: 'count starts at 0. What is it after one click?',
    code: `function handleClick() {
  setCount(count + 1)
  setCount(count + 1)
}`,
    choices: ['0', '1', '2', 'It throws an error'],
    answer: 1,
    explanation:
      'count is a snapshot for this render, so both lines ask for 0 + 1. To build on the latest value, pass an updater function: setCount(c => c + 1) twice gives 2.',
    docs: react('Queueing a series of state updates', 'learn/queueing-a-series-of-state-updates'),
  },
  {
    id: 9,
    category: STATE,
    objective: 'Updating objects in state',
    question: 'This tries to change the email in a form state object. Why does the screen not update?',
    code: `const [form, setForm] = useState({ name: "", email: "" })

function onEmail(e) {
  form.email = e.target.value
  setForm(form)
}`,
    choices: [
      'Email fields cannot be stored in state',
      'setForm only accepts strings',
      'e.target.value is always empty',
      'It changes the same object, so React sees no change',
    ],
    answer: 3,
    explanation:
      'React compares the old and new object, and they are the same object, so it skips the render. Make a new object instead: setForm({ ...form, email: e.target.value }). The ... copies the other fields.',
    docs: react('Updating objects in state', 'learn/updating-objects-in-state'),
  },
  {
    id: 10,
    category: STATE,
    objective: 'Controlled inputs',
    question: 'Your forms connect inputs to state like this. What do you call this pattern, and what does it give you?',
    code: `<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>`,
    choices: [
      'A controlled input: state is the single source of truth for what is shown',
      'An uncontrolled input: the browser keeps the value',
      'A server action',
      'A ref',
    ],
    answer: 0,
    explanation:
      'With value and onChange, React shows whatever is in state, so you can validate or reformat as the user types. If you set value without onChange, the field cannot be edited.',
    docs: react('<input>', 'reference/react-dom/components/input'),
  },
  {
    id: 11,
    category: STATE,
    objective: 'useEffect and its dependencies',
    question: 'When does this effect run?',
    code: `useEffect(() => {
  loadSchema(tenantKey)
}, [tenantKey])`,
    choices: [
      'Only once, ever',
      'Before the first render',
      'After the first render, and again whenever tenantKey changes',
      'On every keystroke in the whole app',
    ],
    answer: 2,
    explanation:
      'Effects run after React updates the screen. The array lists the values the effect uses: with [] it runs after the first render only, and with no array it runs after every render.',
    docs: react('useEffect', 'reference/react/useEffect'),
  },
  {
    id: 12,
    category: STATE,
    objective: 'Effect cleanup',
    question: 'Your game loops and listeners use effects like this. What is the returned function for?',
    code: `useEffect(() => {
  const onKey = (e) => handleKey(e.key)
  window.addEventListener("keydown", onKey)
  return () => window.removeEventListener("keydown", onKey)
}, [])`,
    choices: [
      'It runs before the effect, to prepare it',
      'It is the value the hook returns to the component',
      'Nothing; React ignores return values from effects',
      'Cleanup: React calls it before the effect runs again and when the component is removed',
    ],
    answer: 3,
    explanation:
      'Without cleanup, each mount would add another listener, and you would get double key presses. In development, Strict Mode mounts components twice on purpose, so a missing cleanup shows up early.',
    docs: react('Synchronizing with effects', 'learn/synchronizing-with-effects'),
  },
  {
    id: 13,
    category: STATE,
    objective: 'When not to use an effect',
    question: 'What is the better way to get fullName here?',
    code: `const [fullName, setFullName] = useState("")
useEffect(() => {
  setFullName(first + " " + last)
}, [first, last])`,
    choices: [
      'Add fullName to the dependency array',
      'Calculate it during render: const fullName = first + " " + last',
      'Store it in a ref',
      'Move it to a context provider',
    ],
    answer: 1,
    explanation:
      'Values you can work out from props or state should be calculated while rendering. The effect version renders twice and can briefly show an old value. Effects are for syncing with things outside React, such as timers, listeners and network calls.',
    docs: react('You might not need an effect', 'learn/you-might-not-need-an-effect'),
  },
  {
    id: 14,
    category: STATE,
    objective: 'useRef',
    question: 'Your Vite game keeps a requestAnimationFrame ID in a ref. Why a ref and not state?',
    code: `const frameRef = useRef(null)
frameRef.current = requestAnimationFrame(tick)`,
    choices: [
      'Changing a ref does not cause a re-render, and the value survives between renders',
      'Refs are faster to type',
      'State cannot hold numbers',
      'Refs are shared by every component',
    ],
    answer: 0,
    explanation:
      'A ref is a box whose .current you can change without re-rendering, which suits timer IDs, animation frames and DOM elements. Use state when the screen must show the value.',
    docs: react('useRef', 'reference/react/useRef'),
  },
  {
    id: 15,
    category: STATE,
    objective: 'useMemo',
    question: 'What does useMemo do here?',
    code: `const visible = useMemo(
  () => items.filter((i) => i.tags.includes(tag)),
  [items, tag]
)`,
    choices: [
      'It saves the list to the browser\'s storage',
      'It runs the filter on the server',
      'It reuses the last result until items or tag changes',
      'It makes the filter run in a background thread',
    ],
    answer: 2,
    explanation:
      'useMemo caches a calculation between renders. It only helps when the calculation is slow or the result is passed to something that depends on it staying the same. For small lists, plain code is fine.',
    docs: react('useMemo', 'reference/react/useMemo'),
  },
  {
    id: 16,
    category: STATE,
    objective: 'Rules of hooks',
    question: 'Why does React reject this?',
    code: `function Panel({ isAdmin }) {
  if (!isAdmin) return null
  const [open, setOpen] = useState(false)
  // ...
}`,
    choices: [
      'Components cannot return null',
      'A hook is called after an early return, so hooks would not run in the same order every render',
      'useState must be imported inside the function',
      'Hooks only work in class components',
    ],
    answer: 1,
    explanation:
      'React matches hooks by the order they are called. Hooks must run at the top level, before any early return, and never inside conditions or loops. Move useState above the if.',
    docs: react('Rules of hooks', 'reference/rules/rules-of-hooks'),
  },
  {
    id: 17,
    category: STATE,
    objective: 'Context',
    question: 'Your sidebar and providers follow this pattern. What does the error in useSidebar catch?',
    code: `const SidebarContext = createContext(null)

function useSidebar() {
  const ctx = useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used within a SidebarProvider.")
  return ctx
}`,
    choices: [
      'A component that uses the sidebar but is not inside <SidebarProvider>',
      'A sidebar with no links',
      'A server that is offline',
      'A user who is not signed in',
    ],
    answer: 0,
    explanation:
      'Context passes values down without props. Outside a provider, useContext returns the default, here null. The custom hook turns that silent bug into a clear error.',
    docs: react('useContext', 'reference/react/useContext'),
  },

  // ── Next.js App Router ──────────────────────────────────────────────────
  {
    id: 18,
    category: NEXTJS,
    objective: 'File-based routing',
    question: 'In a Next.js App Router project, which file shows the page at /records/teraphobia?',
    choices: [
      'src/app/records/teraphobia/page.tsx',
      'src/pages/records-teraphobia.html',
      'src/app/records/teraphobia/route.ts',
      'src/components/records/Teraphobia.tsx',
    ],
    codeChoices: true,
    answer: 0,
    explanation:
      'Folders under app become URL segments, and page.tsx makes the segment a page. route.ts makes an API endpoint instead, and layout.tsx wraps the pages under it. Files in components are just building blocks.',
    docs: next('Layouts and pages', 'getting-started/layouts-and-pages'),
  },
  {
    id: 19,
    category: NEXTJS,
    objective: 'Server and client components',
    question: 'In the App Router, components are server components unless marked. When does a file need "use client" at the top?',
    choices: [
      'Whenever it fetches data',
      'Whenever it is a page',
      'Whenever it uses Tailwind',
      'When it uses state, effects, event handlers or browser APIs',
    ],
    answer: 3,
    explanation:
      'Server components run only on the server: they can read the database and secrets, and send no JavaScript for themselves. Interactivity such as useState, onClick and window needs a client component. Keep "use client" as low in the tree as you can, like your Header.',
    docs: next('Server and client components', 'getting-started/server-and-client-components'),
  },
  {
    id: 20,
    category: NEXTJS,
    objective: 'async server components',
    question: 'Is this valid in a Next.js page?',
    code: `export default async function Page() {
  const posts = await getPosts()
  return <PostList posts={posts} />
}`,
    choices: [
      'No: components can never be async',
      'Yes, but only with "use client"',
      'Yes: server components can be async and await data directly',
      'Only in Vite apps',
    ],
    answer: 2,
    explanation:
      'Server components can await data while rendering, with no useEffect and no loading state code. Client components cannot be async. To show something while it loads, add loading.tsx or a <Suspense> boundary.',
    docs: next('Fetching data', 'getting-started/fetching-data'),
  },
  {
    id: 21,
    category: NEXTJS,
    objective: 'Dynamic route params',
    question: 'In the page for app/posts/[slug]/page.tsx, how do you read the slug in current Next.js versions?',
    code: `export default async function Page({ params }) {
  ???
}`,
    choices: [
      'const { slug } = await params',
      'const slug = window.location.slug',
      'const slug = useState(params)',
      'const slug = process.env.slug',
    ],
    codeChoices: true,
    answer: 0,
    explanation:
      'The folder name in brackets is a dynamic segment. Since Next.js 15, params is a Promise, so you await it. If no post matches, call notFound() to show the 404 page.',
    docs: next('page.js', 'api-reference/file-conventions/page'),
  },
  {
    id: 22,
    category: NEXTJS,
    objective: 'Static generation with generateStaticParams',
    question: 'A dynamic route exports both of these. What happens when someone visits a slug that generateStaticParams did not return?',
    code: `export const dynamicParams = false

export async function generateStaticParams() {
  return [{ slug: "chapter-1" }, { slug: "chapter-2" }]
}`,
    choices: [
      'Next.js builds that page on demand',
      'It shows a 404',
      'It shows chapter-1 instead',
      'The build fails',
    ],
    answer: 1,
    explanation:
      'generateStaticParams lists the pages to build ahead of time. With dynamicParams set to false, any other value is a 404. With the default (true), Next.js renders unknown values on demand.',
    docs: next('generateStaticParams', 'api-reference/functions/generate-static-params'),
  },
  {
    id: 23,
    category: NEXTJS,
    objective: 'Time-based revalidation',
    question: 'Many of your pages export this line. What does it do?',
    code: `export const revalidate = 300`,
    choices: [
      'Reloads the page in the browser every 300 seconds',
      'Limits the page to 300 visitors',
      'Times out the page after 300 milliseconds',
      'Lets Next.js serve a cached page and regenerate it in the background at most every 300 seconds',
    ],
    answer: 3,
    explanation:
      'This is route segment config. Visitors get the cached page fast. After 300 seconds, the next request triggers a fresh render in the background. revalidatePath refreshes a page right away after a change, for example after an admin edit.',
    docs: next('Route segment config', 'api-reference/file-conventions/route-segment-config'),
  },
  {
    id: 24,
    category: NEXTJS,
    objective: 'Metadata',
    question: 'The root layout sets this. A page sets title: "Prints". What is the browser tab title?',
    code: `title: {
  default: "Broken Archive — Dark Fantasy Art",
  template: "%s | Broken Archive",
}`,
    choices: [
      'Prints',
      'Broken Archive — Dark Fantasy Art',
      'Prints | Broken Archive',
      '%s | Broken Archive',
    ],
    codeChoices: true,
    answer: 2,
    explanation:
      'A template in a layout applies to titles set by the pages under it, and %s is replaced with the page title. default is used when a page sets no title. Use generateMetadata when the title depends on data, such as a post name.',
    docs: next('generateMetadata', 'api-reference/functions/generate-metadata'),
  },
  {
    id: 25,
    category: NEXTJS,
    objective: 'Links and images',
    question: 'Why do your apps use Link from next/link instead of a plain <a> for pages on the same site?',
    choices: [
      'Plain <a> tags are not allowed in JSX',
      'Link moves between pages without a full reload and can prefetch them',
      'Link adds Tailwind styles',
      'Link is required for SEO',
    ],
    answer: 1,
    explanation:
      'Link does client-side navigation: the layout stays, only the changed part renders, and pages in view are prefetched. Use a plain <a> for other sites, tel: and mailto: links, as your Header does.',
    docs: next('Linking and navigating', 'getting-started/linking-and-navigating'),
  },

  // ── Server code, forms and security ─────────────────────────────────────
  {
    id: 26,
    category: SERVER,
    objective: 'Route handlers',
    question: 'Your admin endpoints look like this file, src/app/admin/revalidate/route.ts. What does it create?',
    code: `export async function POST() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  return NextResponse.json({ ok: true })
}`,
    choices: [
      'A page at /admin/revalidate',
      'A React component named POST',
      'An API endpoint that answers POST requests to /admin/revalidate with JSON',
      'A background job that runs every minute',
    ],
    answer: 2,
    explanation:
      'route.ts exports functions named after HTTP methods (GET, POST and so on). Each receives the request and returns a response. A folder can have a page.tsx or a route.ts, not both.',
    docs: next('route.js', 'api-reference/file-conventions/route'),
  },
  {
    id: 27,
    category: SERVER,
    objective: 'Server actions',
    question: 'Your feedback form calls this function from the browser. Where does the code inside it run?',
    code: `"use server"

export async function sendReaderFeedback(formData) {
  const session = await getServerSession(authOptions)
  // ... sends an email with Resend
}`,
    choices: [
      'In the browser, after the form is submitted',
      'On the server: the browser only sends a request with the form data',
      'In a Web Worker',
      'At build time',
    ],
    answer: 1,
    explanation:
      '"use server" marks server functions (server actions). Forms can call them, but the body runs on the server, so it can use secrets like the Resend key and admin email. The browser only gets a reference to call.',
    docs: react('"use server"', 'reference/rsc/use-server'),
  },
  {
    id: 28,
    category: SERVER,
    objective: 'Securing server actions',
    question: 'An admin page only shows the delete button to admins. Why must the server action check the user again anyway?',
    code: `"use server"
export async function deleteDivision(id) {
  // must check here too
  if (!(await requireAdmin())) throw new Error("Forbidden")
  await db.division.delete({ where: { id } })
}`,
    choices: [
      'Server actions can be called with a direct POST request, without your UI',
      'Hiding a button only works in Chrome',
      'It makes the action run faster',
      'React requires every action to throw an error',
    ],
    answer: 0,
    explanation:
      'A server action is a public endpoint. Anyone can call it with crafted requests, whatever your UI shows. Check sign-in and permissions, and validate inputs, inside every action, as your sendReaderFeedback does.',
    docs: next('Data security', 'guides/data-security'),
  },
  {
    id: 29,
    category: SERVER,
    objective: 'useActionState',
    question: 'Your import page uses this. What are the three values?',
    code: `const [result, action, isPending] = useActionState(importReports, null)

<form action={action}> ... </form>`,
    choices: [
      'The form fields, the URL, and an error flag',
      'Three copies of the same action',
      'Props, state and context',
      'The last value the action returned, a function to give to the form, and whether it is still running',
    ],
    answer: 3,
    explanation:
      'useActionState wraps an action and tracks its result. Pass action to the form, show result after it finishes, and use isPending to disable the button. The second argument (null) is the starting value of result.',
    docs: react('useActionState', 'reference/react/useActionState'),
  },
  {
    id: 30,
    category: SERVER,
    objective: 'useFormStatus',
    question: 'This button never shows "Saving…". Why?',
    code: `function Form() {
  const { pending } = useFormStatus()
  return (
    <form action={save}>
      <button>{pending ? "Saving…" : "Save"}</button>
    </form>
  )
}`,
    choices: [
      'pending is only true on the server',
      'Buttons cannot show text that changes',
      'useFormStatus reads the status of a parent form, so it must be in a component inside the <form>',
      'save must be a route handler',
    ],
    answer: 2,
    explanation:
      'useFormStatus only sees a <form> above the component that calls it. Move the button into its own component, such as <SubmitButton />, and render it inside the form.',
    docs: react('useFormStatus', 'reference/react-dom/hooks/useFormStatus'),
  },
  {
    id: 31,
    category: SERVER,
    objective: 'redirect() and try/catch',
    question: 'After saving, this action should go to the dashboard, but it shows the error message instead. Why?',
    code: `try {
  await save(data)
  redirect("/dashboard")
} catch (e) {
  return { error: "Could not save" }
}`,
    choices: [
      'redirect only works in client components',
      'redirect works by throwing, and the catch block swallows it',
      'redirect needs a full URL',
      'save always fails inside try',
    ],
    answer: 1,
    explanation:
      'redirect() and notFound() throw a special error that Next.js handles. Call redirect after the try/catch, so that only real save failures are caught.',
    docs: next('redirect', 'api-reference/functions/redirect'),
  },
  {
    id: 32,
    category: SERVER,
    objective: 'Environment variables',
    question: 'Your estimator reads process.env.NEXT_PUBLIC_ESTIMATOR_TENANT_KEY in a client component. What must you know about NEXT_PUBLIC_ variables?',
    choices: [
      'They are encrypted before reaching the browser',
      'They are only available on the server',
      'They change at runtime without a rebuild',
      'They are copied into the JavaScript sent to the browser, so anyone can read them',
    ],
    answer: 3,
    explanation:
      'Next.js inlines NEXT_PUBLIC_ values at build time, so they are public. Only put values there that are safe to show, such as a public tenant key. Secrets, such as your Resend key, must have no prefix and stay in server code. In Vite apps, the VITE_ prefix works the same way.',
    docs: next('Environment variables', 'guides/environment-variables'),
  },
  {
    id: 33,
    category: SERVER,
    objective: 'dangerouslySetInnerHTML',
    question: 'A page shows chapter text with dangerouslySetInnerHTML. When is that a security problem?',
    code: `<div dangerouslySetInnerHTML={{ __html: chapter.html }} />`,
    choices: [
      'Always, even with HTML you wrote yourself',
      'Never, because React escapes it',
      'When the HTML could contain content from users or other outside sources that has not been sanitized',
      'Only in Vite apps',
    ],
    answer: 2,
    explanation:
      'Normally React escapes text, so tags in it show as text. This prop skips that, so injected <script> or onerror attributes would run (cross-site scripting). Use it only with trusted HTML, or sanitize it first.',
    docs: react('Common components: dangerouslySetInnerHTML', 'reference/react-dom/components/common'),
  },
]

export default {
  id: 'react',
  code: 'React',
  name: 'React and Next.js in your apps',
  passThreshold: 80,
  note: 'Not a certification. The patterns Claude used in your Next.js and Vite apps, with short versions of real snippets.',
  questions,
}
