export function ClaimCard({ claim }: { claim?: any }) {
    return (
        <article className="claim-card">
            <h3>Claim #{claim?.id ?? '—'}</h3>
            <p>Status: {claim?.status ?? 'unknown'}</p>
        </article>
    );
}
