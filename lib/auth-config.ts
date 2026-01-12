import { NextAuthOptions } from '@auth/core';
import CredentialsProvider from '@auth/core/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from './db';

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'email', placeholder: 'user@example.com' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                // Replace with real password check and Supabase integration
                if (credentials?.email === 'demo@example.com' && credentials?.password === 'demo') {
                    return {
                        id: '1',
                        name: 'Demo User',
                        email: credentials.email,
                    };
                }
                return null;
            },
        }),
    ],
    session: {
        strategy: 'jwt',
    },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: '/auth/signin',
        error: '/auth/error',
    },
};
