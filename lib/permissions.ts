export const Roles = {
    ADMIN: 'admin',
    USER: 'user',
} as const;

export function hasPermission(user: any, action: string) {
    // placeholder logic
    return !!user && user.role === Roles.ADMIN;
}
