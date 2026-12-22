import { AppWindow, PanelsTopLeft, Waypoints, Braces, Globe, Server } from "lucide-react";

export const steps = [
  {
    label: "Page route",
    file: "page.tsx",
    path: "src/app/(dashboard)/users",
    icon: AppWindow,
    color: "#3358d2",
    background: "#e8edff",
    title: "Enter the Users feature",
    detail:
      "Next.js matches /users and renders the dashboard layout. The route imports the page from the feature’s public entry point, so it can stay small as the directory grows.",
    code: `import { UsersPage } from "@/features/users";

export default function Page() {
  return <UsersPage />;
}`,
    responsibility: "Own the URL, metadata and layout.",
  },
  {
    label: "Container",
    file: "UsersPage.tsx",
    path: "src/features/users/containers",
    icon: PanelsTopLeft,
    color: "#7d3cc8",
    background: "#f3eaff",
    title: "Compose the directory",
    detail:
      "The container connects data to the table, filters and create dialog. It handles the loading and error states before rendering results.",
    code: `const users = useUsers();
const create = useDisclosure();
const [notice, setNotice] = useState("");`,
    responsibility: "Coordinate the screen and its interactions.",
  },
  {
    label: "Query hook",
    file: "useUsers.ts",
    path: "src/features/users/hooks",
    icon: Waypoints,
    color: "#b65811",
    background: "#fff0dd",
    title: "Manage server state",
    detail:
      "TanStack Query caches the directory under the Users list key. The hook passes a cancellation signal to the service and exposes query status to the container.",
    code: `export function useUsers() {
  return useQuery({
    queryKey: USERS_KEY,
    queryFn: ({ signal }) => listUsers(signal),
  });
}`,
    responsibility: "Manage the query lifecycle and cache.",
  },
  {
    label: "Feature service",
    file: "user.service.ts",
    path: "src/features/users/services",
    icon: Braces,
    color: "#0a7a70",
    background: "#dff7f1",
    title: "Validate the response",
    detail:
      "The service knows the Users endpoint and the expected response shape. In demo mode it combines the validated sample records with additions saved in this tab.",
    code: `const data = await request(USERS_ENDPOINT, { signal });
const users = userListSchema.parse(data);
return IS_DEMO ? [...readDemoUsers(), ...users] : users;`,
    responsibility: "Own the operation and its data contract.",
  },
  {
    label: "HTTP client",
    file: "client.ts",
    path: "src/lib/api",
    icon: Globe,
    color: "#0b75aa",
    background: "#def3ff",
    title: "Send the request",
    detail:
      "The shared fetch wrapper combines the base URL and path, sets JSON headers and converts unsuccessful responses into API errors. Every feature can use the same transport.",
    code: `const response = await fetch(API_BASE_URL + path, {
  ...init,
  headers: jsonHeaders(init.headers),
});
if (!response.ok) throw await responseError(response);
return response.json();`,
    responsibility: "Handle HTTP independently of any feature.",
  },
  {
    label: "Route handler",
    file: "route.ts",
    path: "src/app/api/users",
    icon: Server,
    color: "#9250bd",
    background: "#fae9fc",
    title: "Return the demo data",
    detail:
      "The built-in GET handler reads the server entry point and returns sample users. The JSON travels back through the client, service and cache to the directory.",
    code: `export function GET() {
  return Response.json(demoUsers);
}`,
    responsibility: "Serve the HTTP response from the server.",
  },
];
