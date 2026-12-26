export type RequestStep = {
  title: string
  tech: string
  icon: string
  text: string
}

export type ProjectRequest = {
  name: string
  /** Two words under the name on its button. */
  kind: string
  icon: string
  steps: readonly [RequestStep, RequestStep, RequestStep, RequestStep]
  /** What the user gets back. */
  reply: string
}

/** One real request in each project, in the order the project's own code handles it. */
export const requests: readonly ProjectRequest[] = [
  {
    name: "AgriNova",
    kind: "Farming advice",
    icon: "eco",
    steps: [
      { title: "App", tech: "Streamlit", icon: "chat", text: "A farmer asks about yellow spots on wheat, in Hindi." },
      { title: "Backend", tech: "Python, LangChain", icon: "terminal", text: "Takes the question and starts the search." },
      { title: "Data", tech: "ChromaDB", icon: "database", text: "Finds the closest farming notes." },
      { title: "AI", tech: "Gemini", icon: "neurology", text: "Writes an answer from those notes." },
    ],
    reply: "Likely yellow rust, with the treatment, in Hindi.",
  },
  {
    name: "SkyGuard AI",
    kind: "Weather alerts",
    icon: "thermostat",
    steps: [
      { title: "App", tech: "React", icon: "sensors", text: "A weather station reports 55.4\u00a0°C." },
      { title: "Backend", tech: "FastAPI", icon: "terminal", text: "Checks that the reading is complete." },
      { title: "Data", tech: "SQLite", icon: "database", text: "Stores the reading as it came in." },
      { title: "AI", tech: "Rules, Isolation Forest", icon: "neurology", text: "Compares it with normal readings." },
    ],
    reply: "Alert: value out of range, with the reason.",
  },
  {
    name: "Order portal",
    kind: "Sales orders",
    icon: "receipt_long",
    steps: [
      { title: "App", tech: "HTML, JavaScript", icon: "receipt_long", text: "A team member submits a sales order." },
      { title: "Backend", tech: "Apps Script", icon: "terminal", text: "Checks who they are and what they may do." },
      { title: "Data", tech: "Google Sheets", icon: "database", text: "Saves the order and its history." },
      { title: "Email", tech: "Mail queue", icon: "outgoing_mail", text: "Tells the next person in line." },
    ],
    reply: "Order saved. The team can see where it stands.",
  },
  {
    name: "UDR GO",
    kind: "City bus app",
    icon: "directions_bus",
    steps: [
      { title: "App", tech: "React Native", icon: "smartphone", text: "A rider in Udaipur opens the bus app." },
      { title: "Backend", tech: "FastAPI", icon: "terminal", text: "Answers the app’s request for routes." },
      { title: "Data", tech: "PostgreSQL, PostGIS", icon: "database", text: "Finds each route and its stops in order." },
      { title: "Phone", tech: "Trip planner", icon: "route", text: "Works out the trip on the phone itself." },
    ],
    reply: "Which bus to take, in English or Hindi.",
  },
]
