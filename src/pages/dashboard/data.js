// Mock data – replace with API responses later.

export const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: "fa-solid fa-table-columns" },
  { to: "/services", label: "Services", icon: "fa-solid fa-cube" },
  { to: "/incidents", label: "Incidents", icon: "fa-solid fa-triangle-exclamation" },
  
  { to: "/settings", label: "Settings", icon: "fa-solid fa-gear" },
];

export const stats = [
  {
    label: "Total Services",
    value: "5",
    note: "4 healthy",
    noteDir: "up",
    tone: "blue",
    icon: "fa-solid fa-cube",
    spark: [6, 5, 7, 6, 8, 7, 9],
  },
  {
    label: "Active Incidents",
    value: "2",
    note: "1 critical",
    noteDir: "up",
    tone: "red",
    icon: "fa-solid fa-triangle-exclamation",
    spark: [4, 7, 5, 8, 6, 9, 8],
  },
  {
    label: "Error Rate",
    value: "4.8%",
    note: "Elevated",
    noteDir: "down",
    tone: "orange",
    icon: "fa-solid fa-chart-column",
    spark: [3, 6, 4, 8, 5, 7, 9],
  },
  {
    label: "Avg. Response Time",
    value: "240ms",
    note: "Normal",
    noteDir: "up",
    tone: "green",
    icon: "fa-regular fa-clock",
    spark: [8, 6, 7, 5, 6, 4, 3],
  },
];



export const currentUser = { name: "User", email: "user@example.com" };


// Shared data for list + detail pages. Replace with your API later.



// Deterministic fake time series for the charts
export function series(seed, n, base, spread) {
  let x = seed * 9301 + 49297;
  return Array.from({ length: n }, (_, i) => {
    x = (x * 9301 + 49297) % 233280;
    return Math.max(0, base + (x / 233280 - 0.5) * spread + Math.sin(i / 3) * spread * 0.2);
  });
}

// Shared data for list + detail pages. Replace with your API later.

export const services = [
  { id: 1, name: "Auth Service", status: "Healthy", response: "120ms", responseMs: 120, uptime: "99.98%", lastIncident: "3 days ago",
    description: "Handles authentication and token management", errorRate: 0.4, requests: 540,
    delta: { response: -3, error: -0.1, uptime: 0.1, requests: 4 },
    history: {
      hourly: { response: [118, 121, 119, 124, 128, 122, 117, 115, 120, 126, 131, 127, 123, 119, 116, 121, 125, 129, 124, 120, 118, 122, 126, 120],
                error: [0.3, 0.4, 0.3, 0.5, 0.4, 0.3, 0.2, 0.3, 0.4, 0.5, 0.6, 0.5, 0.4, 0.3, 0.3, 0.4, 0.5, 0.4, 0.3, 0.4, 0.3, 0.4, 0.5, 0.4] },
      daily: { response: [126, 119, 123, 131, 122, 118, 120],
               error: [0.5, 0.4, 0.6, 0.7, 0.4, 0.3, 0.4] },
    } },
  { id: 2, name: "Order Service", status: "Healthy", response: "180ms", responseMs: 180, uptime: "99.85%", lastIncident: "1 day ago",
    description: "Manages customer orders and fulfilment", errorRate: 0.9, requests: 410,
    delta: { response: 2, error: 0.2, uptime: -0.1, requests: 8 },
    history: {
      hourly: { response: [172, 176, 181, 178, 185, 192, 198, 190, 183, 177, 174, 180, 186, 194, 200, 193, 185, 179, 175, 178, 182, 188, 184, 180],
                error: [0.7, 0.8, 0.9, 0.8, 1.0, 1.1, 1.2, 1.0, 0.9, 0.8, 0.7, 0.9, 1.0, 1.2, 1.1, 1.0, 0.9, 0.8, 0.8, 0.9, 1.0, 1.1, 1.0, 0.9] },
      daily: { response: [170, 176, 182, 195, 188, 179, 181],
               error: [0.8, 0.7, 0.9, 1.3, 1.1, 0.8, 0.9] },
    } },
  { id: 3, name: "Payment Service", status: "Critical", response: "1.2s", responseMs: 1200, uptime: "98.21%", lastIncident: "2 min ago",
    description: "Handles all payment processing and transactions", errorRate: 12.4, requests: 320,
    delta: { response: 250, error: 8.2, uptime: -1.7, requests: 15 },
    history: {
      hourly: { response: [310, 320, 305, 340, 360, 420, 480, 560, 520, 610, 700, 680, 760, 820, 900, 870, 960, 1040, 1010, 1100, 1180, 1150, 1230, 1200],
                error: [1.8, 2.0, 1.9, 2.4, 2.8, 3.5, 4.2, 5.0, 4.6, 5.8, 6.5, 6.2, 7.4, 8.1, 9.0, 8.6, 9.8, 10.6, 10.2, 11.3, 12.0, 11.6, 12.6, 12.4] },
      daily: { response: [290, 310, 305, 380, 520, 860, 1200],
               error: [1.6, 1.9, 1.8, 2.9, 5.2, 9.4, 12.4] },
    } },
  { id: 4, name: "Notification Service", status: "Healthy", response: "95ms", responseMs: 95, uptime: "99.99%", lastIncident: "5 days ago",
    description: "Sends email, SMS and push notifications", errorRate: 0.2, requests: 220,
    delta: { response: -1, error: 0, uptime: 0, requests: 3 },
    history: {
      hourly: { response: [92, 94, 90, 95, 97, 93, 89, 88, 92, 96, 101, 98, 94, 91, 90, 93, 97, 99, 95, 92, 91, 94, 96, 95],
                error: [0.1, 0.2, 0.1, 0.2, 0.3, 0.2, 0.1, 0.1, 0.2, 0.3, 0.3, 0.2, 0.2, 0.1, 0.1, 0.2, 0.3, 0.3, 0.2, 0.1, 0.2, 0.2, 0.3, 0.2] },
      daily: { response: [93, 96, 91, 94, 99, 95, 95],
               error: [0.2, 0.3, 0.1, 0.2, 0.4, 0.2, 0.2] },
    } },
  { id: 5, name: "Database", status: "Warning", response: "450ms", responseMs: 450, uptime: "99.12%", lastIncident: "12 min ago",
    description: "Primary relational data store", errorRate: 3.1, requests: 760,
    delta: { response: 40, error: 1.2, uptime: -0.4, requests: 2 },
    history: {
      hourly: { response: [310, 340, 380, 420, 470, 520, 390, 330, 360, 410, 460, 510, 540, 400, 340, 370, 420, 470, 520, 550, 430, 380, 430, 450],
                error: [1.0, 1.3, 1.8, 2.4, 3.0, 3.5, 2.0, 1.1, 1.4, 2.0, 2.7, 3.3, 3.6, 2.1, 1.2, 1.5, 2.2, 2.9, 3.4, 3.7, 2.4, 1.8, 2.6, 3.1] },
      daily: { response: [360, 390, 420, 510, 470, 430, 450],
               error: [1.4, 1.8, 2.2, 3.4, 2.9, 2.4, 3.1] },
    } },
];

const incidentBase = [
  { id: "INC-1024", title: "Payment service failure", service: "Payment Service", severity: "Critical", status: "Open", time: "2 min ago", created: "2024-10-23 14:32" },
  { id: "INC-1023", title: "Database connection timeout", service: "Database", severity: "Warning", status: "Open", time: "12 min ago", created: "2024-10-23 14:22" },
  { id: "INC-1022", title: "High memory usage", service: "Order Service", severity: "Warning", status: "Resolved", time: "28 min ago", created: "2024-10-23 14:06" },
  { id: "INC-1021", title: "API response delay", service: "Auth Service", severity: null, status: "Investigating", time: "1 hour ago", created: "2024-10-23 13:34" },
  { id: "INC-1020", title: "Increased error rate", service: "Notification Service", severity: null, status: "Resolved", time: "2 hours ago", created: "2024-10-23 12:34" },
  { id: "INC-1019", title: "Checkout API down", service: "Order Service", severity: "Critical", status: "Resolved", time: "3 hours ago", created: "2024-10-23 11:34" },
  { id: "INC-1018", title: "Slow query performance", service: "Database", severity: "Warning", status: "Open", time: "5 hours ago", created: "2024-10-23 09:34" },
  { id: "INC-1017", title: "Auth token failures", service: "Auth Service", severity: "Critical", status: "Investigating", time: "6 hours ago", created: "2024-10-23 08:34" },
  { id: "INC-1016", title: "Queue backlog growing", service: "Notification Service", severity: "Warning", status: "Resolved", time: "8 hours ago", created: "2024-10-23 06:34" },
  { id: "INC-1015", title: "Certificate renewal", service: "Auth Service", severity: null, status: "Resolved", time: "1 day ago", created: "2024-10-22 14:34" },
  { id: "INC-1014", title: "Elevated latency", service: "Payment Service", severity: null, status: "Open", time: "1 day ago", created: "2024-10-22 12:10" },
  { id: "INC-1013", title: "Cache miss spike", service: "Order Service", severity: null, status: "Open", time: "2 days ago", created: "2024-10-21 16:45" },
];

const profile = {
  "Payment Service": {
    components: ["Payment API", "Database", "External Gateway"],
    impact: "High error rate detected in payment processing API. Multiple transactions are failing with timeout errors.",
    rootCause: "Database connection pool exhaustion due to increased traffic load. The payment service is unable to establish new database connections, causing request timeouts.",
  },
  Database: {
    components: ["Primary DB", "Connection Pool"],
    impact: "Queries are timing out and connections are being refused for dependent services.",
    rootCause: "Long-running queries are holding locks and saturating the available connections.",
  },
  "Order Service": {
    components: ["Order API", "Job Queue"],
    impact: "Order processing is slower than normal and some requests are being retried.",
    rootCause: "Memory pressure from a growing in-process cache is triggering frequent garbage collection.",
  },
  "Auth Service": {
    components: ["Auth API", "Token Store"],
    impact: "Login and token validation requests are responding slowly for some users.",
    rootCause: "Token store latency is increasing validation times under peak load.",
  },
  "Notification Service": {
    components: ["Notifier", "Message Queue"],
    impact: "Outgoing notifications are delayed and some are being delivered out of order.",
    rootCause: "Message queue consumers are lagging behind producers, delaying delivery.",
  },
};

export const incidents = incidentBase.map((i) => {
  const p = profile[i.service];
  const svc = services.find((s) => s.name === i.service);
  const timeline = [
    { title: "Incident detected", text: `${i.title} detected`, when: i.time },
    { title: "AI analysis started", text: "Analyzing logs and metrics", when: "1 min later" },
    { title: "Root cause identified", text: "Probable cause found by AI analysis", when: "3 min later" },
  ];
  if (i.status === "Resolved") timeline.push({ title: "Incident resolved", text: "Service restored to normal operation", when: "Resolved" });
  return {
    ...i,
    serviceId: svc ? svc.id : null,
    description: p.impact,
    components: p.components,
    timeline,
    ai: {
      rootCause: p.rootCause,
      confidence: i.severity === "Critical" ? 87 : i.severity === "Warning" ? 78 : 65,
    },
  };
});

const logTemplates = {
  ERROR: ["Payment processing failed: timeout", "Request failed: upstream timeout", "Connection pool exhausted", "Retry limit exceeded"],
  WARN: ["Slow response detected", "Connection pool nearing limit", "Queue depth above threshold", "Retrying failed request"],
  INFO: ["Request completed successfully", "Health check passed", "Cache refreshed", "Scheduled job finished"],
};

export function makeLogs(status) {
  const level = status === "Critical" ? "ERROR" : status === "Warning" ? "WARN" : "INFO";
  return logTemplates[level].map((msg, i) => ({
    time: `2024-10-23 14:32:${String(15 - i * 3).padStart(2, "0")}`,
    level,
    msg,
  }));
}