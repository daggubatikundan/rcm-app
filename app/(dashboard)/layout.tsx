export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <html>
            <body>
                <div id="dashboard-root">{children}</div>
            </body>
        </html>
    );
}
