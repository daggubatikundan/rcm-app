export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html>
            <body>
                <div id="app-root">{children}</div>
            </body>
        </html>
    );
}
