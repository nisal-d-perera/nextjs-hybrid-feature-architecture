import { demoUsers, prepareDemoUser } from "@/features/users/server";

export function GET() {
  return Response.json(demoUsers);
}

export async function POST(request: Request) {
  const input: unknown = await request.json().catch(() => null);
  const { status, body } = prepareDemoUser(input);
  return Response.json(body, { status });
}
