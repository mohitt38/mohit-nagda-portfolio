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

const live = [
  { src: "/udr-go-conductor.webp", alt: "UDR GO page of the conductor: the trip is on and passengers can see the bus", title: "The conductor starts the trip", text: "One touch on “Start trip”, and the conductor’s phone sends the place of the bus until the trip ends. Staff allow each phone first." },
  { src: "/udr-go-hindi.webp", alt: "UDR GO live map in Hindi, with a practice bus six stops away from Delhi Gate", title: "Passengers see it on the map", text: "The bus moves along its line. The app counts the stops and the kilometres that are left, in English or Hindi." },
  { src: "/udr-go-alarm.webp", alt: "UDR GO alarm: the bus is almost at Delhi Gate", title: "The phone rings in time", text: "Touch the bell beside a stop. The alarm rings before the bus gets there, also when the phone is locked." },
]

const parts: readonly Point[] = [
  { icon: "smartphone", title: "Passenger app", tech: "React Native (Expo), TypeScript, Kotlin", text: "An Android app in English and Hindi. It works out trips on the phone itself, so nobody has to wait for the server. Browsing needs no account." },
  { icon: "devices", title: "Admin website", tech: "Next.js, React", text: "Staff sign in with a password and an email code. They manage routes, stops, buses and drivers, connect the conductors’ phones, and send messages to passengers." },
  { icon: "dns", title: "Server", tech: "FastAPI, PostgreSQL + PostGIS, Redis", text: "Serves the routes, finds nearby stops, handles accounts and checks each position of a live bus. More than 200 tests check every change before it goes in." },
]

const screens = [
  { src: "/udr-go-search.webp", alt: "UDR GO search for Delhi Gate, showing every bus that stops there", name: "Search" },
  { src: "/udr-go-plan.webp", alt: "UDR GO trip planner with five direct buses from Surajpol to Fatehpura", name: "Trip plan" },
  { src: "/udr-go-chat.webp", alt: "UDR GO help chat answering how to go from Surajpol to Fatehpura", name: "Help chat" },
  { src: "/udr-go-stop-alert.webp", alt: "UDR GO route PM4 with a stop alert switched on for Delhi Gate", name: "Stop alert" },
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
        text="UDR GO is an Android app for the city buses of Udaipur, India, in English and Hindi. It covers 21 routes and more than 250 stops, and shows a bus on the live map while its conductor shares it. I designed and built all three parts: the passenger app, the admin website for staff and the server behind both."
        title="UDR GO: Udaipur’s city buses in one app"
      >
        <div className="w-full rounded-xl bg-surface-container-low p-space-lg shadow-lg">
          <div className="mx-auto grid w-full max-w-[480px] grid-cols-2 gap-space-md sm:gap-space-lg">
            <img alt="UDR GO home screen showing nearby Udaipur bus stops and the buses at each stop" className="phone sm:mb-10" decoding="async" fetchPriority="high" height={1169} src="/udr-go-home.webp" width={540} />
            <img alt="UDR GO live map with a practice bus on route PM4, six stops and 2.6 km away from Delhi Gate" className="phone sm:mt-10" decoding="async" height={1169} src="/udr-go-live.webp" width={540} />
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
      <ProjectPart label="Live buses" line="Built for all 21 routes and tested with practice buses, so the pictures say “Demo”. The first real trip needs the bus company’s agreement." title="See where the bus is">
        <ol className="grid gap-space-md md:grid-cols-3">
          {live.map((step, index) => (
            <li key={step.src} className="flex flex-col gap-space-lg rounded-xl bg-surface-container-low p-space-lg shadow-sm" data-reveal="">
              <div className="flex flex-col gap-space-sm">
                <span className="font-mono-meta text-mono-meta text-primary">{`0${index + 1}`}</span>
                <h3 className="font-headline-sm text-headline-sm">{step.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{step.text}</p>
              </div>
              <img alt={step.alt} className="phone mx-auto mt-auto w-full max-w-[250px]" decoding="async" height={1169} loading="lazy" src={step.src} width={540} />
            </li>
          ))}
        </ol>
        <figure className="flex flex-col gap-space-sm rounded-xl bg-surface-container-low p-space-md shadow-sm" data-reveal="">
          <img alt="UDR GO admin website with a map of two practice buses and a list of their next stops" className="h-auto w-full rounded-lg" decoding="async" height={855} loading="lazy" src="/udr-go-admin-live.webp" width={1440} />
          <figcaption className="font-body-sm text-body-sm text-on-surface-variant">
            Staff see the same buses on the admin website. Names and numbers in the picture are samples. Map data ©{" "}
            <a className="text-primary underline-offset-4 hover:underline" href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer" target="_blank">
              OpenStreetMap contributors
            </a>
            .
          </figcaption>
        </figure>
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
            items={["The Android app installs on Android 7 or newer.", "All 21 routes are in the app, in both languages.", "The admin website, the server and the database are online.", "The live map and the stop alarm are in the app, tested with practice buses."]}
            title="Works today"
          />
          <StateList
            icon="arrow_forward"
            items={[
              "The first real bus on the live map: the bus company has to agree first.",
              "Some stop places: the bus company has not checked them yet. Where the app is not sure, it says “Approximate place”.",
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
