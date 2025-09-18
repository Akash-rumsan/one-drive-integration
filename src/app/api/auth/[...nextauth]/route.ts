// import NextAuth from "next-auth";
// import AzureADProvider from "next-auth/providers/azure-ad";

// const handler = NextAuth({
//   providers: [
//     AzureADProvider({
//       clientId: process.env.MICROSOFT_CLIENT_ID!,
//       clientSecret: process.env.MICROSOFT_CLIENT_SECRET!,
//       tenantId: process.env.MICROSOFT_TENANT_ID!,
//       authorization: {
//         params: {
//           scope: "openid profile email Files.Read Files.Read.All Sites.Read.All",
//         },
//       },
//     }),
//   ],
//   callbacks: {
//     async jwt({ token, account }) {
//       if (account) {
//         token.accessToken = account.access_token;
//         token.refreshToken = account.refresh_token;
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       (session as any).accessToken = token.accessToken;
//       return session;
//     },
//   },
// });

// export { handler as GET, handler as POST };
 
import NextAuth from "next-auth";
import AzureADProvider from "next-auth/providers/azure-ad";

export const authOptions = {
  providers: [
    AzureADProvider({
      clientId: process.env.MICROSOFT_CLIENT_ID!,
      clientSecret: process.env.MICROSOFT_CLIENT_SECRET!,
      tenantId: process.env.MICROSOFT_TENANT_ID!,
      authorization: { params: { scope: "openid profile email offline_access Files.Read Files.Read.All Sites.Read.All" } }
    }),
  ],
  callbacks: {
    async jwt({ token, account }: { token: any; account?: any }) {
      if (account) {
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      (session as any).accessToken = token.accessToken;
      (session as any).refreshToken = token.refreshToken;
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
