import animals from "@/data/animals.json";

export const dynamic = "force-static";

export async function GET() {
  return Response.json({ animals });
}
