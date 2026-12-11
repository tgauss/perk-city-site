import { handleInquiry } from "@/lib/inquiry";
export async function POST(request: Request) {
  return handleInquiry(request);
}
