import { db } from "../../db.js";

export async function listAuditLogs(companyId: string) {
    return db.auditLog.findMany({
        where: { companyId },
        select: {
            id: true,
            userId: true,
            action: true,
            entity: true,
            entityId: true,
            before: true,
            after: true,
            createdAt: true,
            user: {
                select: {
                    name: true,
                    email: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
        take: 100,
    });
}