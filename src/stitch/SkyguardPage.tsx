import { ActionLink, PointGrid, ProjectEnd, ProjectIntro, ProjectPage, ProjectPart, StateList, type Point } from "./ProjectPage"
import { SkyguardTour } from "./SkyguardTour"

const checks: readonly Point[] = [
  { icon: "rule", title: "Simple rules", text: "Is the value possible at all? Did it jump suddenly, freeze, or go missing?" },
  { icon: "insights", title: "Statistics", text: "Is the value far away from what this station normally reports?" },
  { icon: "water_drop", title: "Physics", text: "Do temperature and humidity fit together? The dew point shows when they cannot." },
  { icon: "hub", title: "All three together", text: "Each value can look fine alone. This check looks at temperature, pressure and humidity as one picture." },
  { icon: "neurology", title: "Machine learning", text: "An Isolation Forest model finds unusual readings that the fixed rules do not describe." },
  { icon: "verified", title: "One result", text: "The checks are combined into one alert with a type, a severity level and a score from 0 to 100." },
]

export function SkyguardPage() {
  return (
    <ProjectPage>
      <ProjectIntro
        actions={
          <>
            <ActionLink href="https://skyguardai-live.vercel.app" icon="open_in_new" main>
              Live Demo
            </ActionLink>
            <ActionLink href="https://github.com/mohitt38/SkyGuard-AI" icon="code">
              Source Code
            </ActionLink>
          </>
        }
        facts={[
          { name: "Readings", value: "Temperature, pressure, humidity" },
          { name: "Checks", value: "Five kinds, one result" },
          { name: "Team", value: "Three people" },
          { name: "My part", value: "AI/ML, detection, APIs" },
        ]}
        kind="ML • Anomaly detection"
        line="A broken sensor should not go unnoticed."
        no="02"
        tall
        note="A final-year project by a team of three, built for a Smart India Hackathon 2026 problem."
        tech={["Python", "FastAPI", "scikit-learn", "SHAP", "WebSocket", "React"]}
        text="SkyGuard AI is a web app that finds faulty sensors in automatic weather stations. The stations run without people nearby, so a faulty sensor can keep sending wrong numbers. The app checks every reading, flags the likely faults and explains the reason for each alert."
        title="SkyGuard AI: finding faulty weather sensors"
      >
        <SkyguardTour wide />
      </ProjectIntro>
      <ProjectPart label="How it decides" line="No single check catches everything, so every reading goes through all of them." title="Five checks on every reading">
        <PointGrid items={checks} />
      </ProjectPart>
      <ProjectPart label="For the operator" title="An alert you can check">
        <div className="grid gap-space-md lg:grid-cols-2">
          <StateList
            icon="check_circle"
            items={["The likely kind of fault, such as a spike or a frozen value.", "How serious it is.", "The evidence: which readings led to the alert.", "A suggested value. The original reading is never overwritten."]}
            title="What each alert shows"
          />
          <StateList
            icon="arrow_forward"
            items={[
              "In a test with synthetic data it found all 50 planted faults, with a false-alarm rate of about 5%.",
              "The sample data is synthetic. It does not come from real weather stations.",
              "It is a student project, not an official weather service system, and it does not forecast the weather.",
            ]}
            title="Test result and limits"
          />
        </div>
      </ProjectPart>
      <ProjectEnd action="Get in Touch" next={{ href: "/udr-go", name: "UDR GO" }} text="Ask me how the checks work together, or how I would use the same idea on your data." title="Questions about this project?" />
    </ProjectPage>
  )
}
