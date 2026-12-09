import { type NextApiRequest, type NextApiResponse } from "next";
import NextAuth from "next-auth";
import { authOptions, getDevSession, isDevAuthBypass } from "~/server/auth";

const nextAuthHandler = NextAuth(authOptions);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Dev bypass: answer the client's useSession() with the seeded admin session
  const action = (req.query.nextauth as string[] | undefined)?.[0];
  if (isDevAuthBypass && action === "session") {
    return res.status(200).json(await getDevSession());
  }

  return nextAuthHandler(req, res) as unknown;
}
