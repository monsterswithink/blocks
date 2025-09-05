import NextAuth from "next-auth"
import type { JWT } from "next-auth/jwt"
import LinkedIn from "next-auth/providers/linkedin"

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  providers: [
    LinkedIn({
      clientId: process.env.LINKEDIN_CLIENT_ID!,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET!,
      authorization: {
        params: { scope: "openid profile email" },
      },
      userinfo: {
        url: "https://api.linkedin.com/v2/userinfo",
      },
    async profile(profile, tokens) {
  const profileResponse = await fetch(
    "https://api.linkedin.com/v2/me?projection=(vanityName)",
    {
      headers: {
        Authorization: `Bearer ${tokens.access_token}`,
      },
    }
  );
  
  const emailResponse = await fetch(
    "https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))",
    {
      headers: {
        Authorization: `Bearer ${tokens.access_token}`,
      },
    }
  );

  const profileData = await profileResponse.json();
  const emailData = await emailResponse.json();
  const email = emailData.elements?.[0]?.["handle~"]?.emailAddress;

  return {
    id: profile.sub,
    name: profile.name,
    email: email || null,           // <-- use fetched email
    avatarUrl: profile.picture,
    vanityUrl: profileData.vanityName,
  };
}
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.accessToken = account.access_token;
        token.avatarUrl = profile.avatarUrl;
        token.vanityUrl = profile.vanityUrl;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      if (session.user) {
        session.user.avatarUrl = token.avatarUrl as string;
        session.user.vanityUrl = token.vanityUrl as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt",
  },
});

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: {
      id: string;
      avatarUrl?: string;
      vanityUrl?: string;
    } & {
      name?: string | null;
      email?: string | null;
    };
  }
  interface User {
    avatarUrl?: string;
    vanityUrl?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    avatarUrl?: string;
    vanityUrl?: string;
  }
}
