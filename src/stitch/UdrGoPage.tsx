import { ActionLink, PointGrid, ProjectEnd, ProjectIntro, ProjectPage, ProjectPart, StateList, type Point } from "./ProjectPage"
import { UdrGoMap } from "./UdrGoMap"

const passenger: readonly Point[] = [
  { icon: "search", title: "Find a bus", text: "Search by stop, place or bus number. Small spelling mistakes and Hindi typed in English letters work too, like “dilli gate”." },
  { icon: "route", title: "Plan a trip", text: "The app shows the direct buses. When there is none, it finds a trip with one change." },
  { icon: "near_me", title: "See nearby stops", text: "The closest stops, how far away they are, and which buses stop there." },
  { icon: "chat", title: "Ask the help chat", text: "Type or speak a question in English or Hindi, and hear the answer read aloud." },
  { icon: "notifications", title: "Get a stop alert", text: "Pick a stop and the phone tells you when it is close. The app stays open while you ride." },
  { icon: "wifi_off", title: "Use it offline", text: "All routes and stops are saved in the app. Search, trip planning and the help chat work without internet." },
]

const parts: readonly Point[] = [
  { icon: "smartphone", title: "Passenger app", tech: "React Native (Expo), TypeScript, Kotlin", text: "An Android app in English and Hindi. It works out trips on the phone itself, so nobody has to wait for the server. Browsing needs no account." },
  { icon: "devices", title: "Admin website", tech: "Next.js, React", text: "Staff sign in with a password and an email code. They manage routes, stops, buses and drivers, and send messages to passengers." },
  { icon: "dns", title: "Server", tech: "FastAPI, PostgreSQL + PostGIS, Redis", text: "Serves the routes, finds nearby stops, handles accounts and limits repeated requests. More than 90 tests check every change before it goes in." },
]

const screens = [
  { src: "/udr-go-search.webp", alt: "UDR GO search for Delhi Gate, showing every bus that stops there", name: "Search" },
  { src: "/udr-go-chat.webp", alt: "UDR GO help chat answering how to go from Surajpol to Fatehpura", name: "Help chat" },
  { src: "/udr-go-stop-alert.webp", alt: "UDR GO route PM4 with a stop alert switched on for Delhi Gate", name: "Stop alert" },
  { src: "/udr-go-hindi.webp", alt: "UDR GO list of routes in Hindi", name: "Hindi" },
]

export function UdrGoPage() {
  return (
    <ProjectPage>
      <ProjectIntro
        actions={
          <>
            <ActionLink href="/#contact" icon="smartphone" main>
              Ask for a Demo
            </ActionLink>
            <ActionLink href="#map" icon="arrow_downward">
              See the Routes
            </ActionLink>
          </>
        }
        facts={[
          { name: "Bus routes", value: "21" },
          { name: "Stops", value: "250+" },
          { name: "Languages", value: "English and Hindi" },
          { name: "Without internet", value: "Search and trips" },
        ]}
        kind="Mobile app • Full stack"
        line="Which bus, from which stop, and where to change."
        no="01"
        note="UDR GO is a personal project. It is not an official app of any bus operator."
        tech={["React Native (Expo)", "TypeScript", "Next.js", "FastAPI", "PostgreSQL + PostGIS", "Redis"]}
        text="UDR GO is an Android app for the city buses of Udaipur, India, in English and Hindi. It covers 21 routes and more than 250 stops. I designed and built all three parts: the passenger app, the admin website for staff and the server behind both."
        title="UDR GO: Udaipur’s city buses in one app"
      >
        <div className="w-full rounded-xl bg-surface-container-low p-space-lg shadow-lg">
          <div className="mx-auto grid w-full max-w-[480px] grid-cols-2 gap-space-md sm:gap-space-lg">
            <img alt="UDR GO home screen showing nearby Udaipur bus stops and the buses at each stop" className="phone sm:mb-10" decoding="async" fetchPriority="high" height={1280} src="/udr-go-home.webp" width={640} />
            <img alt="UDR GO trip planner showing a direct bus from Sukhadia Circle to Dabok Airport" className="phone sm:mt-10" decoding="async" height={1280} src="/udr-go-plan.webp" width={640} />
          </div>
        </div>
      </ProjectIntro>
      <ProjectPart label="For passengers" line="Made for people who ride the bus every day, and for visitors who are new to the city." title="What the app does">
        <PointGrid items={passenger} />
        <ul className="grid grid-cols-2 gap-space-md rounded-xl bg-surface-container-low p-space-md shadow-sm sm:gap-space-lg sm:p-space-lg lg:grid-cols-4">
          {screens.map((screen) => (
            <li key={screen.src} className="flex flex-col items-center gap-space-sm" data-reveal="">
              <img alt={screen.alt} className="phone w-full max-w-[250px]" decoding="async" height={1169} loading="lazy" src={screen.src} width={540} />
              <span className="font-mono-meta text-mono-meta text-on-surface-variant">{screen.name}</span>
            </li>
          ))}
        </ul>
      </ProjectPart>
      <div className="scroll-mt-16" id="map">
        <ProjectPart label="The network" line="Pick a line and watch the bus ride it from stop to stop." title="The routes on a map">
          <UdrGoMap />
        </ProjectPart>
      </div>
      <ProjectPart label="How it is built" line="Three parts that share one set of routes and stops." title="One system, three parts">
        <PointGrid items={parts} />
        <figure className="flex flex-col gap-space-sm rounded-xl bg-surface-container-low p-space-md shadow-sm" data-reveal="">
          <img alt="UDR GO admin home page with the number of routes, buses and app users, and what needs attention" className="h-auto w-full rounded-lg" decoding="async" height={855} loading="lazy" src="/udr-go-admin.webp" width={1440} />
          <figcaption className="font-body-sm text-body-sm text-on-surface-variant">The admin home page: the numbers, and what needs attention. Names in the picture are samples.</figcaption>
        </figure>
      </ProjectPart>
      <ProjectPart label="Where it stands" title="What works, and what is still open">
        <div className="grid gap-space-md lg:grid-cols-2">
          <StateList
            icon="check_circle"
            items={["The Android app installs on Android 7 or newer.", "All 21 routes are in the app, in both languages.", "The admin website, the server and the database are online."]}
            title="Works today"
          />
          <StateList
            icon="arrow_forward"
            items={[
              "Live bus positions: the server is ready, but a bus company has to share its data first.",
              "Timetable and fares: there is no official source yet, so the app says so instead of guessing.",
              "Google Play and iPhone: not released yet.",
            ]}
            title="Still open"
          />
        </div>
      </ProjectPart>
      <ProjectEnd action="Ask for a Demo" next={{ href: "/skyguard-ai", name: "SkyGuard AI" }} text="I can show you the app on a phone, the admin website and how the parts work together." title="Want to see it working?" />
    </ProjectPage>
  )
}
