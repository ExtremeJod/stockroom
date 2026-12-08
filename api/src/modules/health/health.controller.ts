
import type { Request, Response } from 'express';
import { prisma } from '../../lib/prisma.js';
import { redis } from '../../lib/redis.js';

export const getHealth = async (_req: Request, res: Response) => {
    let postgresStatus: 'up' | 'down' = 'down';
    let redisStatus: 'up' | 'down' = 'down';

    try {
        await prisma.$queryRaw`SELECT 1`;
        postgresStatus = 'up';
    } catch {
        postgresStatus = 'down';
    }

    try {
        if (redis.status === 'wait') {
            await redis.connect();
        }

        const pong = await redis.ping();

        if (pong === 'PONG') {
            redisStatus = 'up';
        }
    } catch {
        redisStatus = 'down';
    }

    const allUp =
        postgresStatus === 'up' && redisStatus === 'up';

    res.status(allUp ? 200 : 503).json({
        status: allUp ? 'ok' : 'degraded',
        service: 'stockroom-api',
        checks: {
            postgres: postgresStatus,
            redis: redisStatus,
        },
        timestamp: new Date().toISOString(),
    });
};
